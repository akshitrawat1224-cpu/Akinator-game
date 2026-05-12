const STORAGE_KEY = "mindreader-stats";

const ANSWER_WEIGHTS = {
  yes: 2,
  probably_yes: 1,
  dont_know: 0,
  probably_no: -1,
  no: -2,
};

const state = {
  characters: [],
  questions: [],
  currentQuestionIndex: 0,
  scores: new Map(),
  answers: {},
  askedQuestions: [],
  startTime: 0,
  stats: {
    gamesPlayed: 0,
    wins: 0,
  },
  currentGuess: null,
};

const elements = {
  screens: {
    welcome: document.getElementById("welcome-screen"),
    question: document.getElementById("question-screen"),
    guess: document.getElementById("guess-screen"),
    win: document.getElementById("win-screen"),
    learn: document.getElementById("learn-screen"),
  },
  startBtn: document.getElementById("start-btn"),
  answerButtons: [...document.querySelectorAll(".btn-answer")],
  correctBtn: document.getElementById("correct-btn"),
  wrongBtn: document.getElementById("wrong-btn"),
  playAgainWin: document.getElementById("play-again-win"),
  skipLearn: document.getElementById("skip-learn"),
  learnForm: document.getElementById("learn-form"),
  totalCharacters: document.getElementById("total-characters"),
  gamesPlayed: document.getElementById("games-played"),
  winRate: document.getElementById("win-rate"),
  questionCounter: document.getElementById("question-counter"),
  questionText: document.getElementById("question-text"),
  questionNumber: document.getElementById("q-number"),
  progressFill: document.getElementById("progress-fill"),
  topCandidates: document.getElementById("top-candidates"),
  guessImage: document.getElementById("guess-image"),
  confidenceFill: document.getElementById("confidence-fill"),
  confidenceText: document.getElementById("confidence-text"),
  guessName: document.getElementById("guess-name"),
  guessDescription: document.getElementById("guess-description"),
  winQuestions: document.getElementById("win-questions"),
  winTime: document.getElementById("win-time"),
  learningQuestions: document.getElementById("learning-questions"),
  charName: document.getElementById("char-name"),
  charDescription: document.getElementById("char-description"),
};

function init() {
  state.questions = Array.isArray(window.QUESTIONS) ? window.QUESTIONS : [];
  state.characters = loadCharacters();
  state.stats = loadStats();
  bindEvents();
  updateStatsUI();
  renderLearningQuestions();
  showScreen("welcome");
}

function bindEvents() {
  elements.startBtn?.addEventListener("click", startGame);

  elements.answerButtons.forEach((button) => {
    button.addEventListener("click", () => {
      handleAnswer(button.dataset.answer);
    });
  });

  elements.correctBtn?.addEventListener("click", handleCorrectGuess);
  elements.wrongBtn?.addEventListener("click", handleWrongGuess);
  elements.playAgainWin?.addEventListener("click", resetToWelcome);
  elements.skipLearn?.addEventListener("click", resetToWelcome);
  elements.learnForm?.addEventListener("submit", handleLearnSubmit);
}

function loadCharacters() {
  const baseCharacters = Array.isArray(window.INITIAL_CHARACTERS)
    ? window.INITIAL_CHARACTERS
    : [];

  try {
    const learned = JSON.parse(localStorage.getItem("mindreader-learned") || "[]");
    return [...baseCharacters, ...learned];
  } catch {
    return [...baseCharacters];
  }
}

function loadStats() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return {
      gamesPlayed: Number(saved.gamesPlayed) || 0,
      wins: Number(saved.wins) || 0,
    };
  } catch {
    return { gamesPlayed: 0, wins: 0 };
  }
}

function saveStats() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.stats));
}

function updateStatsUI() {
  elements.totalCharacters.textContent = String(state.characters.length);
  elements.gamesPlayed.textContent = String(state.stats.gamesPlayed);
  const winRate =
    state.stats.gamesPlayed > 0
      ? Math.round((state.stats.wins / state.stats.gamesPlayed) * 100)
      : 0;
  elements.winRate.textContent = `${winRate}%`;
}

function showScreen(screenName) {
  Object.values(elements.screens).forEach((screen) => screen?.classList.remove("active"));
  elements.screens[screenName]?.classList.add("active");
}

function startGame() {
  state.currentQuestionIndex = 0;
  state.answers = {};
  state.askedQuestions = [];
  state.currentGuess = null;
  state.startTime = Date.now();
  state.scores = new Map(state.characters.map((character) => [character.id, 0]));
  updateQuestionUI();
  showScreen("question");
}

function handleAnswer(answer) {
  const question = state.questions[state.currentQuestionIndex];
  if (!question) return;

  state.answers[question.id] = answer;
  state.askedQuestions.push(question.id);

  const weight = ANSWER_WEIGHTS[answer] ?? 0;

  state.characters.forEach((character) => {
    const currentScore = state.scores.get(character.id) ?? 0;
    const attribute = character.attributes?.[question.id] ?? 0;
    const nextScore = currentScore + 2 - Math.abs(attribute - weight);
    state.scores.set(character.id, nextScore);
  });

  state.currentQuestionIndex += 1;

  if (shouldMakeGuess()) {
    makeGuess();
    return;
  }

  updateQuestionUI();
}

function shouldMakeGuess() {
  if (state.currentQuestionIndex >= Math.min(state.questions.length, 12)) return true;
  if (state.currentQuestionIndex < 5) return false;

  const ranked = getRankedCandidates();
  if (ranked.length < 2) return true;

  return ranked[0].score - ranked[1].score >= 4;
}

function getRankedCandidates() {
  return state.characters
    .map((character) => ({
      ...character,
      score: state.scores.get(character.id) ?? 0,
    }))
    .sort((a, b) => b.score - a.score);
}

function updateQuestionUI() {
  const question = state.questions[state.currentQuestionIndex];
  if (!question) {
    makeGuess();
    return;
  }

  const totalQuestions = Math.min(state.questions.length, 12);
  const currentNumber = Math.min(state.currentQuestionIndex + 1, totalQuestions);
  const progress = (state.currentQuestionIndex / totalQuestions) * 100;

  elements.questionNumber.textContent = `Q${currentNumber}`;
  elements.questionText.textContent = question.text;
  elements.questionCounter.textContent = `Question ${currentNumber}/${totalQuestions}`;
  elements.progressFill.style.width = `${Math.max(progress, 5)}%`;

  const topNames = getRankedCandidates()
    .slice(0, 3)
    .map((candidate) => candidate.name)
    .join(", ");

  elements.topCandidates.textContent = topNames || "Thinking...";
}

function makeGuess() {
  const bestCandidate = getRankedCandidates()[0];
  if (!bestCandidate) {
    showScreen("learn");
    return;
  }

  state.currentGuess = bestCandidate;
  const confidence = calculateConfidence();

  elements.guessImage.innerHTML = `<span>${bestCandidate.emoji || "🎭"}</span>`;
  elements.guessName.textContent = bestCandidate.name;
  elements.guessDescription.textContent =
    bestCandidate.description || "I know a little about this character.";
  elements.confidenceFill.style.width = `${confidence}%`;
  elements.confidenceText.textContent = `${confidence}% Confident`;

  showScreen("guess");
}

function calculateConfidence() {
  const ranked = getRankedCandidates();
  if (ranked.length < 2) return 95;

  const top = ranked[0].score;
  const second = ranked[1].score;
  const diff = Math.max(top - second, 1);
  return Math.min(95, 55 + diff * 7);
}

function handleCorrectGuess() {
  state.stats.gamesPlayed += 1;
  state.stats.wins += 1;
  saveStats();
  updateStatsUI();

  const elapsedSeconds = Math.round((Date.now() - state.startTime) / 1000);
  elements.winQuestions.textContent = String(state.currentQuestionIndex);
  elements.winTime.textContent = `${elapsedSeconds}s`;

  showScreen("win");
}

function handleWrongGuess() {
  state.stats.gamesPlayed += 1;
  saveStats();
  updateStatsUI();
  renderLearningQuestions();
  showScreen("learn");
}

function renderLearningQuestions() {
  elements.learningQuestions.innerHTML = "";

  state.questions.slice(0, 6).forEach((question) => {
    const row = document.createElement("div");
    row.className = "learning-question";
    row.innerHTML = `
      <span>${question.text}</span>
      <select name="${question.id}">
        <option value="0">Unknown</option>
        <option value="2">Yes</option>
        <option value="1">Probably Yes</option>
        <option value="-1">Probably No</option>
        <option value="-2">No</option>
      </select>
    `;
    elements.learningQuestions.appendChild(row);
  });
}

function handleLearnSubmit(event) {
  event.preventDefault();

  const name = elements.charName.value.trim();
  if (!name) return;

  const description = elements.charDescription.value.trim();
  const formData = new FormData(elements.learnForm);

  const attributes = {};
  state.questions.forEach((question) => {
    attributes[question.id] = 0;
  });

  for (const [key, value] of formData.entries()) {
    attributes[key] = Number(value) || 0;
  }

  const learnedCharacter = {
    id: Date.now(),
    name,
    description: description || "Learned from player input",
    emoji: "✨",
    attributes,
  };

  const learned = JSON.parse(localStorage.getItem("mindreader-learned") || "[]");
  learned.push(learnedCharacter);
  localStorage.setItem("mindreader-learned", JSON.stringify(learned));

  state.characters.push(learnedCharacter);
  elements.learnForm.reset();
  updateStatsUI();
  resetToWelcome();
}

function resetToWelcome() {
  renderLearningQuestions();
  showScreen("welcome");
}

document.addEventListener("DOMContentLoaded", init);
