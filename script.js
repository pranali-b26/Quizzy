/* ==========================================================================
   Quizzy - Smart Quiz Arena | Application Logic
   Pure Vanilla JavaScript (ES6+) — No Frameworks, No Database
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Question Bank (40 Accurate Questions: 10 per Category)
     ------------------------------------------------------------------------ */
  const CATEGORY_META = {
    mixed: { label: "Mixed Arena (All Topics)", short: "Mixed Arena", timeLimit: 16 },
    html: { label: "HTML", short: "HTML", timeLimit: 15 },
    css: { label: "CSS", short: "CSS", timeLimit: 15 },
    javascript: { label: "JavaScript", short: "JavaScript", timeLimit: 18 },
    python: { label: "Python", short: "Python", timeLimit: 18 }
  };

  const QUESTION_BANK = [
    // ===================== HTML (10) =====================
    {
      category: "html",
      topic: "HTML Fundamentals",
      question: "What does HTML stand for?",
      options: [
        "HyperText Markup Language",
        "HighText Machine Language",
        "Hyperlinks and Text Management Language",
        "Home Tool Markup Language"
      ],
      answer: 0,
      explanation: "HTML stands for HyperText Markup Language, the standard language used to structure web pages."
    },
    {
      category: "html",
      topic: "Semantic HTML",
      question: "Which HTML5 element is best suited for the main navigation links of a site?",
      options: ["<section>", "<nav>", "<aside>", "<header>"],
      answer: 1,
      explanation: "The <nav> element semantically wraps a section of major navigation links."
    },
    {
      category: "html",
      topic: "Accessibility",
      question: "Which attribute provides alternative text for an image if it fails to load or for screen readers?",
      options: ["title", "src", "alt", "caption"],
      answer: 2,
      explanation: "The alt attribute describes the image content for screen readers and displays when the image cannot load."
    },
    {
      category: "html",
      topic: "Links",
      question: "Which attribute specifies where a hyperlink opens when clicked?",
      options: ["href", "target", "rel", "action"],
      answer: 1,
      explanation: "The target attribute (such as target=\"_blank\") controls where the linked document opens."
    },
    {
      category: "html",
      topic: "Forms",
      question: "Which input type checks that the user enters a valid email format before submitting?",
      options: ["text", "mail", "email", "address"],
      answer: 2,
      explanation: "Using <input type=\"email\"> enables built-in browser validation and email-friendly mobile keyboards."
    },
    {
      category: "html",
      topic: "Lists",
      question: "Which tag creates a numbered (ordered) list in HTML?",
      options: ["<ul>", "<ol>", "<dl>", "<li>"],
      answer: 1,
      explanation: "The <ol> element represents an ordered list, whereas <ul> creates a bulleted (unordered) list."
    },
    {
      category: "html",
      topic: "Document Structure",
      question: "Where should the <title> element be placed in an HTML document?",
      options: ["Inside <body>", "Inside <head>", "Inside <footer>", "Before <!DOCTYPE html>"],
      answer: 1,
      explanation: "The <title> element lives inside <head> and sets the text shown on the browser tab."
    },
    {
      category: "html",
      topic: "Tables",
      question: "Which HTML element defines a table row?",
      options: ["<td>", "<th>", "<tr>", "<row>"],
      answer: 2,
      explanation: "<tr> stands for table row, and contains header (<th>) or data (<td>) cells."
    },
    {
      category: "html",
      topic: "Semantic HTML",
      question: "Which element represents a self-contained piece of content such as a blog post or news card?",
      options: ["<article>", "<span>", "<div>", "<br>"],
      answer: 0,
      explanation: "<article> marks independent, self-contained content that could be distributed on its own."
    },
    {
      category: "html",
      topic: "Forms",
      question: "Which attribute connects a <label> directly to a specific form control?",
      options: ["name", "value", "for", "link"],
      answer: 2,
      explanation: "The <label for=\"input-id\"> attribute associates the label with the input sharing the same id."
    },

    // ===================== CSS (10) =====================
    {
      category: "css",
      topic: "CSS Basics",
      question: "What does CSS stand for?",
      options: [
        "Creative Style Sheets",
        "Cascading Style Sheets",
        "Computer Styling Syntax",
        "Colorful Screen Sheets"
      ],
      answer: 1,
      explanation: "CSS stands for Cascading Style Sheets, which controls the visual layout and styling of HTML."
    },
    {
      category: "css",
      topic: "Flexbox",
      question: "Which property aligns flex items horizontally along the main axis (in default row direction)?",
      options: ["align-items", "justify-content", "flex-wrap", "place-self"],
      answer: 1,
      explanation: "justify-content distributes flex items along the main axis, while align-items handles the cross axis."
    },
    {
      category: "css",
      topic: "Selectors",
      question: "Which CSS selector targets an element with the id of \"hero\"?",
      options: [".hero", "#hero", "hero", "*hero"],
      answer: 1,
      explanation: "A hash symbol (#) selects by id, while a dot (.) selects by class."
    },
    {
      category: "css",
      topic: "Box Model",
      question: "Which value of box-sizing includes padding and border inside the element's set width and height?",
      options: ["content-box", "border-box", "padding-box", "auto-box"],
      answer: 1,
      explanation: "box-sizing: border-box makes width and height include both padding and border, simplifying layouts."
    },
    {
      category: "css",
      topic: "Units",
      question: "What is 1rem relative to in CSS?",
      options: [
        "The parent element's font size",
        "The root (<html>) element's font size",
        "1% of the viewport width",
        "Always 10 pixels"
      ],
      answer: 1,
      explanation: "rem stands for 'root em' and scales relative to the font-size of the root <html> element."
    },
    {
      category: "css",
      topic: "CSS Grid",
      question: "Which declaration creates three equal-width columns in CSS Grid?",
      options: [
        "grid-template-columns: repeat(3, 1fr);",
        "grid-columns: 3 equal;",
        "display: columns-3;",
        "flex-direction: grid-3;"
      ],
      answer: 0,
      explanation: "repeat(3, 1fr) divides the available grid space into three equal fractional tracks."
    },
    {
      category: "css",
      topic: "Positioning",
      question: "Which property controls the stacking order of overlapping positioned elements?",
      options: ["order-index", "layer", "z-index", "depth"],
      answer: 2,
      explanation: "z-index sets the vertical stacking order along the z-axis for positioned or flex/grid items."
    },
    {
      category: "css",
      topic: "Responsive Design",
      question: "Which rule applies styles only when the browser width is 768px or smaller?",
      options: [
        "@screen (max: 768px)",
        "@media (max-width: 768px)",
        "@responsive (width <= 768px)",
        "@viewport (768px)"
      ],
      answer: 1,
      explanation: "@media (max-width: 768px) is the standard media query for targeting tablets and smaller screens."
    },
    {
      category: "css",
      topic: "Custom Properties",
      question: "How do you apply a CSS variable named --accent as a text color?",
      options: [
        "color: $accent;",
        "color: var(--accent);",
        "color: use(--accent);",
        "color: attr(--accent);"
      ],
      answer: 1,
      explanation: "CSS custom properties are referenced with the var() function, like var(--accent)."
    },
    {
      category: "css",
      topic: "Specificity",
      question: "Which selector has the highest CSS specificity?",
      options: ["div p", ".card .title", "#main-title", "*"],
      answer: 2,
      explanation: "An ID selector (#main-title) has higher specificity than class selectors or element selectors."
    },

    // ===================== JavaScript (10) =====================
    {
      category: "javascript",
      topic: "Variables",
      question: "Which keyword declares a block-scoped variable that cannot be reassigned?",
      options: ["var", "let", "const", "static"],
      answer: 2,
      explanation: "const creates a block-scoped binding that cannot be reassigned after initialization."
    },
    {
      category: "javascript",
      topic: "Operators",
      question: "What does strict equality (===) return for 5 === \"5\"?",
      options: ["true", "false", "undefined", "TypeError"],
      answer: 1,
      explanation: "=== checks both value and data type; a number (5) is not strictly equal to a string (\"5\")."
    },
    {
      category: "javascript",
      topic: "Arrays",
      question: "Which method creates a new array by transforming every element in an existing array?",
      options: ["forEach()", "map()", "push()", "splice()"],
      answer: 1,
      explanation: "map() returns a brand-new array containing the results of calling a function on each item."
    },
    {
      category: "javascript",
      topic: "DOM Events",
      question: "Which method attaches a click listener to a button element?",
      options: [
        "button.listen('click', fn)",
        "button.onClickEvent(fn)",
        "button.addEventListener('click', fn)",
        "button.attach('click', fn)"
      ],
      answer: 2,
      explanation: "addEventListener('click', fn) is the standard, flexible way to handle events in JavaScript."
    },
    {
      category: "javascript",
      topic: "Types",
      question: "What is the output of the code below?",
      code: "console.log(typeof null);",
      options: ["\"null\"", "\"undefined\"", "\"object\"", "\"boolean\""],
      answer: 2,
      explanation: "Due to a well-known historical quirk in JavaScript, typeof null evaluates to \"object\"."
    },
    {
      category: "javascript",
      topic: "JSON",
      question: "Which method converts a JSON string into a JavaScript object?",
      options: ["JSON.stringify()", "JSON.parse()", "JSON.toObject()", "Object.fromJSON()"],
      answer: 1,
      explanation: "JSON.parse() parses a JSON string into an object, while JSON.stringify() does the reverse."
    },
    {
      category: "javascript",
      topic: "Functions",
      question: "Which syntax correctly defines an ES6 arrow function that returns the square of x?",
      options: [
        "const sq = (x) => x * x;",
        "const sq = function => x * x;",
        "arrow sq(x) = x * x;",
        "const sq = (x) -> x * x;"
      ],
      answer: 0,
      explanation: "Arrow functions use => and implicitly return a single expression when curly braces are omitted."
    },
    {
      category: "javascript",
      topic: "Arrays",
      question: "Which method removes the last element from an array and returns it?",
      options: ["shift()", "pop()", "slice()", "removeLast()"],
      answer: 1,
      explanation: "pop() removes and returns the final element, whereas shift() removes the first element."
    },
    {
      category: "javascript",
      topic: "DOM",
      question: "Which method returns the first element matching a given CSS selector?",
      options: [
        "document.querySelector()",
        "document.querySelectorAll()",
        "document.findElements()",
        "document.selectFirst()"
      ],
      answer: 0,
      explanation: "querySelector() returns only the first matching Element (or null if no match is found)."
    },
    {
      category: "javascript",
      topic: "Async JS",
      question: "Which keyword pauses an async function until a Promise resolves?",
      options: ["defer", "wait", "await", "yield"],
      answer: 2,
      explanation: "await can be used inside async functions to pause execution until the Promise settles."
    },

    // ===================== Python (10) =====================
    {
      category: "python",
      topic: "Functions",
      question: "Which keyword is used to define a function in Python?",
      options: ["func", "function", "def", "fn"],
      answer: 2,
      explanation: "Python functions are declared using the def keyword followed by the function name and parentheses."
    },
    {
      category: "python",
      topic: "Data Types",
      question: "Which of these Python collections is immutable (cannot be changed after creation)?",
      options: ["list", "dict", "set", "tuple"],
      answer: 3,
      explanation: "Tuples are ordered and immutable, unlike lists, dictionaries, and sets."
    },
    {
      category: "python",
      topic: "Built-ins",
      question: "What does len(\"Quizzy\") return?",
      options: ["5", "6", "7", "Error"],
      answer: 1,
      explanation: "The string \"Quizzy\" contains 6 characters: Q, u, i, z, z, y."
    },
    {
      category: "python",
      topic: "Slicing",
      question: "What is the output of this Python snippet?",
      code: "nums = [10, 20, 30, 40, 50]\nprint(nums[1:4])",
      options: [
        "[10, 20, 30]",
        "[20, 30, 40]",
        "[20, 30, 40, 50]",
        "[10, 20, 30, 40]"
      ],
      answer: 1,
      explanation: "Python slicing is start-inclusive and stop-exclusive, so indices 1, 2, and 3 give [20, 30, 40]."
    },
    {
      category: "python",
      topic: "Operators",
      question: "What does the // operator perform in Python?",
      options: ["Comment", "Floor division", "Exponentiation", "Modulo"],
      answer: 1,
      explanation: "// performs floor (integer) division, rounding the result down to the nearest whole number."
    },
    {
      category: "python",
      topic: "Dictionaries",
      question: "How do you safely retrieve key \"score\" from dict d with a default of 0 if missing?",
      options: [
        "d.find(\"score\", 0)",
        "d.get(\"score\", 0)",
        "d[\"score\" ?? 0]",
        "d.fetch(\"score\", 0)"
      ],
      answer: 1,
      explanation: "dict.get(key, default) returns the default value instead of raising a KeyError when missing."
    },
    {
      category: "python",
      topic: "Strings",
      question: "Which prefix enables formatted string literals (f-strings) in Python 3.6+?",
      options: ["s\"...\"", "f\"...\"", "fmt\"...\"", "r\"...\""],
      answer: 1,
      explanation: "f-strings start with f before the quote, allowing expressions directly inside curly braces."
    },
    {
      category: "python",
      topic: "Lists",
      question: "Which method adds a single item to the end of a Python list?",
      options: ["add()", "push()", "append()", "insertEnd()"],
      answer: 2,
      explanation: "list.append(item) adds an item to the end of the list in place."
    },
    {
      category: "python",
      topic: "Exceptions",
      question: "Which keyword pairs with try to handle runtime errors in Python?",
      options: ["catch", "except", "rescue", "handle"],
      answer: 1,
      explanation: "Python uses try ... except blocks to catch and handle exceptions cleanly."
    },
    {
      category: "python",
      topic: "Loops",
      question: "Which statement immediately exits the current loop in Python?",
      options: ["stop", "exit", "break", "continue"],
      answer: 2,
      explanation: "break terminates the loop completely, whereas continue skips only the current iteration."
    }
  ];

  const OPTION_LETTERS = ["A", "B", "C", "D"];
  const RING_CIRCUMFERENCE = 2 * Math.PI * 27; // timer ring r=27
  const SCORE_RING_CIRCUMFERENCE = 2 * Math.PI * 76; // result ring r=76
  const BEST_SCORE_KEY = "quizzy_best_percentage_v1";
  const THEME_STORAGE_KEY = "quizzy_theme_v1";
  const BADGES_STORAGE_KEY = "quizzy_badges_v1";

  const DIFFICULTY_META = {
    easy: { label: "Easy", timeDelta: 5, order: ["easy", "medium", "hard"] },
    medium: { label: "Medium", timeDelta: 0, order: ["medium", "easy", "hard"] },
    hard: { label: "Hard", timeDelta: -5, order: ["hard", "medium", "easy"] }
  };

  // Difficulty mapping per question index inside QUESTION_BANK (keeps all 40 questions intact)
  const QUESTION_DIFFICULTIES = [
    // HTML (0–9)
    "easy", "easy", "easy", "medium", "easy",
    "easy", "medium", "medium", "hard", "hard",
    // CSS (10–19)
    "easy", "medium", "easy", "medium", "medium",
    "hard", "medium", "easy", "hard", "hard",
    // JavaScript (20–29)
    "easy", "easy", "medium", "easy", "hard",
    "medium", "medium", "easy", "medium", "hard",
    // Python (30–39)
    "easy", "medium", "easy", "hard", "medium",
    "hard", "medium", "easy", "medium", "easy"
  ];

  // Assign difficulty to every question
  QUESTION_BANK.forEach((q, idx) => {
    q.difficulty = QUESTION_DIFFICULTIES[idx] || "medium";
  });

  // Achievement Badge Definitions
  const ACHIEVEMENTS = [
    {
      id: "first_spark",
      name: "First Spark",
      icon: "⚡",
      gradient: "linear-gradient(135deg, #a855f7, #ec4899)",
      desc: "Complete your very first quiz.",
      check: () => true
    },
    {
      id: "sharp_mind",
      name: "Sharp Mind",
      icon: "🧠",
      gradient: "linear-gradient(135deg, #2563eb, #38bdf8)",
      desc: "Score 80% or higher on a quiz.",
      check: (stats) => stats.percent >= 80
    },
    {
      id: "streak_master",
      name: "Streak Master",
      icon: "🔥",
      gradient: "linear-gradient(135deg, #f59e0b, #ef4444)",
      desc: "Reach a streak of 5+ right answers.",
      check: (stats) => stats.bestStreak >= 5
    },
    {
      id: "speed_demon",
      name: "Speed Demon",
      icon: "🚀",
      gradient: "linear-gradient(135deg, #0d9488, #10b981)",
      desc: "Score ≥ 80% with avg time ≤ 7s.",
      check: (stats) => stats.percent >= 80 && stats.avgTime <= 7
    },
    {
      id: "hardcore_hero",
      name: "Hardcore Hero",
      icon: "🛡️",
      gradient: "linear-gradient(135deg, #be185d, #7c3aed)",
      desc: "Score ≥ 70% on Hard difficulty.",
      check: (stats) => stats.difficulty === "hard" && stats.percent >= 70
    },
    {
      id: "flawless_champ",
      name: "Flawless Champion",
      icon: "🏆",
      gradient: "linear-gradient(135deg, #eab308, #f97316)",
      desc: "Achieve a 100% perfect score.",
      check: (stats) => stats.percent === 100
    }
  ];

  /* ------------------------------------------------------------------------
     2. Application State
     ------------------------------------------------------------------------ */
  const state = {
    theme: "dark",
    selectedCategory: "mixed",
    selectedDifficulty: "medium",
    questionCount: 10,
    soundEnabled: true,
    activeCategory: "mixed",
    activeDifficulty: "medium",
    questions: [],
    currentIndex: 0,
    score: 0,
    wrongCount: 0,
    timeoutCount: 0,
    streak: 0,
    bestStreak: 0,
    answered: false,
    timeLeft: 15,
    timeLimit: 15,
    timerId: null,
    timerDeadlineMs: 0,
    remainingMs: 0,
    pausedAtMs: 0,
    questionStartMs: 0,
    totalTimeSpentSec: 0,
    history: [],
    lastResultSummary: null
  };

  /* ------------------------------------------------------------------------
     3. DOM References
     ------------------------------------------------------------------------ */
  const dom = {
    navbar: document.getElementById("navbar"),
    brandLink: document.getElementById("brand-link"),
    navLinksWrap: document.getElementById("nav-links"),
    navLinks: document.querySelectorAll(".nav-link"),
    hamburgerBtn: document.getElementById("hamburger-btn"),
    themeToggle: document.getElementById("theme-toggle"),
    soundToggle: document.getElementById("sound-toggle"),
    navStartBtn: document.getElementById("nav-start-btn"),

    landingView: document.getElementById("landing-view"),
    quizView: document.getElementById("quiz-view"),
    resultView: document.getElementById("result-view"),
    footer: document.getElementById("footer"),

    startQuizBtn: document.getElementById("start-quiz-btn"),
    liveQuizBtn: document.getElementById("live-quiz-btn"),
    bestScoreStat: document.getElementById("best-score-stat"),
    selectedCategoryLabel: document.getElementById("selected-category-label"),
    categoryCards: document.querySelectorAll(".category-card"),
    catTimeLabels: document.querySelectorAll(".cat-time"),
    launchBtns: document.querySelectorAll("[data-launch]"),
    segBtns: document.querySelectorAll(".seg-btn"),
    diffBtns: document.querySelectorAll(".diff-btn"),
    badgesProgressPill: document.getElementById("badges-progress-pill"),
    landingBadgesGrid: document.getElementById("landing-badges-grid"),

    quitQuizBtn: document.getElementById("quit-quiz-btn"),
    quizCategoryBadge: document.getElementById("quiz-category-badge"),
    quizDifficultyBadge: document.getElementById("quiz-difficulty-badge"),
    liveScore: document.getElementById("live-score"),
    streakPill: document.getElementById("streak-pill"),
    liveStreak: document.getElementById("live-streak"),
    questionCounter: document.getElementById("question-counter"),
    progressPercent: document.getElementById("progress-percent"),
    progressBarRole: document.getElementById("progress-bar-role"),
    progressFill: document.getElementById("progress-fill"),
    questionDots: document.getElementById("question-dots"),
    timerWidget: document.getElementById("timer-widget"),
    timerRingFg: document.getElementById("timer-ring-fg"),
    timerValue: document.getElementById("timer-value"),
    timerBarFill: document.getElementById("timer-bar-fill"),
    questionStage: document.getElementById("question-stage"),
    questionTopicTag: document.getElementById("question-topic-tag"),
    questionText: document.getElementById("question-text"),
    questionCode: document.getElementById("question-code"),
    optionsGrid: document.getElementById("options-grid"),
    feedbackBox: document.getElementById("feedback-box"),
    feedbackStatus: document.getElementById("feedback-status"),
    feedbackExplanation: document.getElementById("feedback-explanation"),
    nextQuestionBtn: document.getElementById("next-question-btn"),

    resultBadge: document.getElementById("result-badge"),
    resultTitle: document.getElementById("result-title"),
    resultSubtitle: document.getElementById("result-subtitle"),
    scoreRingFg: document.getElementById("score-ring-fg"),
    resultPercent: document.getElementById("result-percent"),
    resultScoreFraction: document.getElementById("result-score-fraction"),
    resCorrect: document.getElementById("res-correct"),
    resWrong: document.getElementById("res-wrong"),
    resTimeout: document.getElementById("res-timeout"),
    resBestStreak: document.getElementById("res-best-streak"),
    resultCategoryName: document.getElementById("result-category-name"),
    resultDifficultyName: document.getElementById("result-difficulty-name"),
    resultAvgTime: document.getElementById("result-avg-time"),
    resultBadgesCount: document.getElementById("result-badges-count"),
    resultBadgesList: document.getElementById("result-badges-list"),
    playAgainBtn: document.getElementById("play-again-btn"),
    shareResultBtn: document.getElementById("share-result-btn"),
    shareStatusMsg: document.getElementById("share-status-msg"),
    toggleReviewBtn: document.getElementById("toggle-review-btn"),
    resultHomeBtn: document.getElementById("result-home-btn"),
    reviewSection: document.getElementById("review-section"),
    reviewList: document.getElementById("review-list"),

    quitModal: document.getElementById("quit-modal"),
    cancelQuitBtn: document.getElementById("cancel-quit-btn"),
    confirmQuitBtn: document.getElementById("confirm-quit-btn"),
    confettiCanvas: document.getElementById("confetti-canvas")
  };

  /* ------------------------------------------------------------------------
     4. Subtle Web Audio Feedback (Zero External Files)
     ------------------------------------------------------------------------ */
  let audioCtx = null;

  function playTone(type) {
    if (!state.soundEnabled) return;
    try {
      const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextCtor) return;
      if (!audioCtx) audioCtx = new AudioContextCtor();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const now = audioCtx.currentTime;
      const notes =
        type === "correct"
          ? [523.25, 659.25, 783.99]
          : type === "wrong"
            ? [220, 174.61]
            : type === "timeout"
              ? [293.66, 220]
              : type === "finish"
                ? [523.25, 659.25, 783.99, 1046.5]
                : [440];

      notes.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type === "wrong" ? "sawtooth" : "sine";
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);
        gain.gain.setValueAtTime(0.0001, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.075, now + idx * 0.08 + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 0.22);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.24);
      });
    } catch (_) {
      // Ignore audio errors on restricted devices
    }
  }

  /* ------------------------------------------------------------------------
     5. Helpers (Shuffle, Best Score Storage, View Switching)
     ------------------------------------------------------------------------ */
  function shuffle(array) {
    const copy = array.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function loadBestScore() {
    try {
      const saved = parseInt(localStorage.getItem(BEST_SCORE_KEY), 10);
      return Number.isFinite(saved) && saved >= 0 ? Math.min(saved, 100) : 0;
    } catch (_) {
      return 0;
    }
  }

  function saveBestScore(percent) {
    try {
      const current = loadBestScore();
      if (percent > current) {
        localStorage.setItem(BEST_SCORE_KEY, String(percent));
      }
      dom.bestScoreStat.textContent = `${Math.max(current, percent)}%`;
    } catch (_) {
      dom.bestScoreStat.textContent = `${percent}%`;
    }
  }

  /* Theme Persistence (Dark / Light Mode) */
  function loadTheme() {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) === "light" ? "light" : "dark";
    } catch (_) {
      return "dark";
    }
  }

  function applyTheme(theme) {
    state.theme = theme === "light" ? "light" : "dark";
    const isLight = state.theme === "light";

    if (document.documentElement) {
      if (isLight) {
        document.documentElement.setAttribute("data-theme", "light");
      } else {
        document.documentElement.removeAttribute("data-theme");
      }
    }

    if (dom.themeToggle) {
      dom.themeToggle.setAttribute("aria-pressed", String(isLight));
      const label = isLight ? "Switch to dark mode" : "Switch to light mode";
      dom.themeToggle.setAttribute("aria-label", label);
      dom.themeToggle.title = label;
    }

    try {
      localStorage.setItem(THEME_STORAGE_KEY, state.theme);
    } catch (_) {
      // Ignore storage errors
    }
  }

  /* Difficulty Helpers */
  function getTimeLimitFor(category, difficulty) {
    const base = (CATEGORY_META[category] || CATEGORY_META.mixed).timeLimit;
    const delta = (DIFFICULTY_META[difficulty] || DIFFICULTY_META.medium).timeDelta;
    return Math.max(8, base + delta);
  }

  function updateCategoryCardTimes() {
    dom.catTimeLabels.forEach((el) => {
      const cat = el.dataset.timeFor;
      if (cat && CATEGORY_META[cat]) {
        el.textContent = `${getTimeLimitFor(cat, state.selectedDifficulty)}s / question`;
      }
    });
  }

  function selectDifficulty(difficulty) {
    if (!DIFFICULTY_META[difficulty]) return;
    state.selectedDifficulty = difficulty;
    dom.diffBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.difficulty === difficulty);
    });
    updateCategoryCardTimes();
  }

  /* Achievement Badge Persistence & Rendering */
  function loadUnlockedBadges() {
    try {
      const raw = localStorage.getItem(BADGES_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveUnlockedBadges(ids) {
    try {
      localStorage.setItem(BADGES_STORAGE_KEY, JSON.stringify(ids));
    } catch (_) {
      // Ignore storage errors
    }
  }

  function evaluateAchievements(stats) {
    const existing = new Set(loadUnlockedBadges());
    const newlyUnlocked = [];

    ACHIEVEMENTS.forEach((badge) => {
      if (badge.check(stats) && !existing.has(badge.id)) {
        existing.add(badge.id);
        newlyUnlocked.push(badge.id);
      }
    });

    const allUnlocked = Array.from(existing);
    if (newlyUnlocked.length > 0) {
      saveUnlockedBadges(allUnlocked);
    }

    return { allUnlocked, newlyUnlocked };
  }

  function createBadgeCardElement(badge, isUnlocked, isNew) {
    const card = document.createElement("div");
    card.className = `badge-card ${isUnlocked ? "unlocked" : "locked"}`;

    const icon = document.createElement("div");
    icon.className = "badge-icon";
    icon.style.background = isUnlocked ? badge.gradient : "";
    icon.textContent = badge.icon;
    icon.setAttribute("aria-hidden", "true");

    const info = document.createElement("div");
    info.className = "badge-info";

    const row = document.createElement("div");
    row.className = "badge-name-row";

    const name = document.createElement("span");
    name.className = "badge-name";
    name.textContent = badge.name;

    const tag = document.createElement("span");
    tag.className = `badge-tag ${isNew ? "is-new" : isUnlocked ? "" : "is-locked"}`.trim();
    tag.textContent = isNew ? "NEW!" : isUnlocked ? "Unlocked" : "Locked";

    row.appendChild(name);
    row.appendChild(tag);

    const desc = document.createElement("p");
    desc.className = "badge-desc";
    desc.textContent = badge.desc;

    info.appendChild(row);
    info.appendChild(desc);

    card.appendChild(icon);
    card.appendChild(info);
    return card;
  }

  function renderLandingBadges() {
    if (!dom.landingBadgesGrid || !dom.badgesProgressPill) return;
    const unlockedSet = new Set(loadUnlockedBadges());
    dom.badgesProgressPill.textContent = `${unlockedSet.size} / ${ACHIEVEMENTS.length} Unlocked`;
    dom.landingBadgesGrid.innerHTML = "";
    ACHIEVEMENTS.forEach((badge) => {
      dom.landingBadgesGrid.appendChild(
        createBadgeCardElement(badge, unlockedSet.has(badge.id), false)
      );
    });
  }

  function renderResultBadges(allUnlocked, newlyUnlocked) {
    if (!dom.resultBadgesList || !dom.resultBadgesCount) return;
    const unlockedSet = new Set(allUnlocked);
    const newSet = new Set(newlyUnlocked);
    dom.resultBadgesCount.textContent = `${unlockedSet.size} / ${ACHIEVEMENTS.length} Unlocked`;
    dom.resultBadgesList.innerHTML = "";

    // Show newly unlocked badges first, then previously unlocked, then remaining locked
    const ordered = ACHIEVEMENTS.slice().sort((a, b) => {
      const scoreA = newSet.has(a.id) ? 0 : unlockedSet.has(a.id) ? 1 : 2;
      const scoreB = newSet.has(b.id) ? 0 : unlockedSet.has(b.id) ? 1 : 2;
      return scoreA - scoreB;
    });

    ordered.forEach((badge) => {
      dom.resultBadgesList.appendChild(
        createBadgeCardElement(badge, unlockedSet.has(badge.id), newSet.has(badge.id))
      );
    });
  }

  /* Share Results (Web Share API with WhatsApp Fallback) */
  let shareMsgTimerId = null;

  function showShareStatus(message) {
    if (!dom.shareStatusMsg) return;
    dom.shareStatusMsg.textContent = message;
    dom.shareStatusMsg.hidden = false;
    if (shareMsgTimerId !== null) clearTimeout(shareMsgTimerId);
    shareMsgTimerId = setTimeout(() => {
      dom.shareStatusMsg.hidden = true;
      shareMsgTimerId = null;
    }, 5000);
  }

  function buildShareText(summary) {
    const badgePart =
      summary.earnedNames.length > 0
        ? `\n🏅 Badges unlocked: ${summary.earnedNames.join(", ")}`
        : "";
    return (
      `I scored ${summary.score}/${summary.total} (${summary.percent}%) on Quizzy - Smart Quiz Arena!\n` +
      `📚 Track: ${summary.categoryLabel} | 🎯 Difficulty: ${summary.difficultyLabel} | 🔥 Best Streak: ${summary.bestStreak}` +
      badgePart +
      `\nCan you beat my score?`
    );
  }

  function shareQuizResults() {
    if (!state.lastResultSummary) return;
    const text = buildShareText(state.lastResultSummary);
    const title = "Quizzy - Smart Quiz Arena Score";
    const url =
      typeof window !== "undefined" && window.location && /^https?:/i.test(window.location.href)
        ? window.location.href
        : undefined;

    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      const payload = url ? { title, text, url } : { title, text };
      navigator
        .share(payload)
        .then(() => {
          showShareStatus("Results shared successfully!");
        })
        .catch((err) => {
          if (err && err.name === "AbortError") return;
          openWhatsAppShare(text);
        });
      return;
    }

    openWhatsAppShare(text);
  }

  function openWhatsAppShare(text) {
    const waUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
    if (typeof window !== "undefined" && typeof window.open === "function") {
      window.open(waUrl, "_blank", "noopener,noreferrer");
    }
    showShareStatus("Opening WhatsApp to share your score!");
  }

  function showView(viewName) {
    dom.landingView.hidden = viewName !== "landing";
    dom.quizView.hidden = viewName !== "quiz";
    dom.resultView.hidden = viewName !== "result";
    dom.footer.hidden = viewName === "quiz";

    if (viewName === "quiz") {
      setActiveNav("live");
    } else if (viewName === "landing") {
      updateScrollSpy();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function setActiveNav(key) {
    dom.navLinks.forEach((link) => {
      link.classList.toggle("active", link.dataset.nav === key);
    });
  }

  function closeMobileMenu() {
    dom.navLinksWrap.classList.remove("open");
    dom.hamburgerBtn.classList.remove("open");
    dom.hamburgerBtn.setAttribute("aria-expanded", "false");
  }

  function selectCategory(category) {
    if (!CATEGORY_META[category]) return;
    state.selectedCategory = category;
    dom.selectedCategoryLabel.textContent = CATEGORY_META[category].label;

    dom.categoryCards.forEach((card) => {
      const isSelected = card.dataset.category === category;
      card.classList.toggle("selected", isSelected);
      card.setAttribute("aria-pressed", String(isSelected));
    });
  }

  /* ------------------------------------------------------------------------
     6. Quiz Engine
     ------------------------------------------------------------------------ */
    function buildQuestionSet(category, count, difficulty) {
      const pool =
        category === "mixed"
          ? QUESTION_BANK
          : QUESTION_BANK.filter((q) => q.category === category);

      const targetCount = Math.min(count, pool.length);
      const priorityOrder = (DIFFICULTY_META[difficulty] || DIFFICULTY_META.medium).order;

      // Prioritize questions matching chosen difficulty, then fill cleanly to targetCount
      const ordered = [];
      priorityOrder.forEach((level) => {
        const bucket = shuffle(pool.filter((q) => q.difficulty === level));
        ordered.push(...bucket);
      });

      // Shuffle options while preserving the accurate correct answer index
      return ordered.slice(0, targetCount).map((q) => {
        const tagged = q.options.map((text, idx) => ({ text, isCorrect: idx === q.answer }));
        const shuffledOptions = shuffle(tagged);
        return {
          ...q,
          options: shuffledOptions.map((o) => o.text),
          answer: shuffledOptions.findIndex((o) => o.isCorrect)
        };
      });
    }

    function startQuiz(categoryOverride) {
      const targetCategory = categoryOverride || state.selectedCategory || "mixed";
      const targetDifficulty = state.selectedDifficulty || "medium";
      state.activeCategory = targetCategory;
      state.activeDifficulty = targetDifficulty;
      state.timeLimit = getTimeLimitFor(targetCategory, targetDifficulty);
      state.questions = buildQuestionSet(targetCategory, state.questionCount, targetDifficulty);
      state.currentIndex = 0;
      state.score = 0;
      state.wrongCount = 0;
      state.timeoutCount = 0;
      state.streak = 0;
      state.bestStreak = 0;
      state.totalTimeSpentSec = 0;
      state.history = [];
      state.answered = false;

      clearTimer();
      closeMobileMenu();

      dom.quizCategoryBadge.textContent = CATEGORY_META[targetCategory].short;
      dom.quizDifficultyBadge.textContent = DIFFICULTY_META[targetDifficulty].label;
      dom.quizDifficultyBadge.classList.remove("diff-easy", "diff-medium", "diff-hard");
      dom.quizDifficultyBadge.classList.add(`diff-${targetDifficulty}`);
      dom.liveScore.textContent = "0";
      dom.streakPill.hidden = true;
      dom.reviewSection.hidden = true;
      dom.toggleReviewBtn.setAttribute("aria-expanded", "false");
      dom.toggleReviewBtn.textContent = "Review Answers";
      if (dom.shareStatusMsg) dom.shareStatusMsg.hidden = true;

      renderProgressDots();
      showView("quiz");
      renderQuestion();
    }

    function renderProgressDots() {
      dom.questionDots.innerHTML = "";
      state.questions.forEach((_, idx) => {
        const dot = document.createElement("span");
        dot.className = "q-dot";
        dot.dataset.dotIndex = String(idx);
        dom.questionDots.appendChild(dot);
      });
    }

    function updateProgressDots() {
      const dots = dom.questionDots.querySelectorAll(".q-dot");
      dots.forEach((dot, idx) => {
        dot.classList.remove("current", "correct", "wrong", "timeout");
        if (state.history[idx]) {
          dot.classList.add(state.history[idx].status);
        } else if (idx === state.currentIndex) {
          dot.classList.add("current");
        }
      });
    }

    function renderQuestion() {
      const total = state.questions.length;
      const current = state.questions[state.currentIndex];
      state.answered = false;
      state.questionStartMs = Date.now();

      // Update HUD & Progress
      const num = state.currentIndex + 1;
      const pct = Math.round((num / total) * 100);
      dom.questionCounter.textContent = `Question ${num} of ${total}`;
      dom.progressPercent.textContent = `${pct}%`;
      dom.progressFill.style.width = `${pct}%`;
      dom.progressBarRole.setAttribute("aria-valuenow", String(pct));
      updateProgressDots();

      // Animate stage swap
      dom.questionStage.classList.remove("swap-in");
      void dom.questionStage.offsetWidth;
      dom.questionStage.classList.add("swap-in");

      // Populate question content
      dom.questionTopicTag.textContent = `${CATEGORY_META[current.category].short} · ${current.topic}`;
      dom.questionText.textContent = current.question;

      if (current.code) {
        dom.questionCode.hidden = false;
        dom.questionCode.querySelector("code").textContent = current.code;
      } else {
        dom.questionCode.hidden = true;
        dom.questionCode.querySelector("code").textContent = "";
      }

      // Build four colourful answer cards
      dom.optionsGrid.innerHTML = "";
      current.options.forEach((optText, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-card";
        btn.dataset.index = String(idx);
        btn.dataset.color = String(idx % 4);
        btn.setAttribute("aria-label", `Option ${OPTION_LETTERS[idx]}: ${optText}`);

        const letter = document.createElement("span");
        letter.className = "option-letter";
        letter.textContent = OPTION_LETTERS[idx];

        const label = document.createElement("span");
        label.className = "option-text";
        label.textContent = optText;

        const icon = document.createElement("span");
        icon.className = "option-status-icon";
        icon.setAttribute("aria-hidden", "true");

        btn.appendChild(letter);
        btn.appendChild(label);
        btn.appendChild(icon);

        btn.addEventListener("click", () => handleAnswer(idx));
        dom.optionsGrid.appendChild(btn);
      });

      // Reset feedback & next button
      dom.feedbackBox.hidden = true;
      dom.feedbackBox.classList.remove("is-correct", "is-wrong", "is-timeout");
      dom.nextQuestionBtn.disabled = true;
      dom.nextQuestionBtn.querySelector("span").textContent =
        state.currentIndex === total - 1 ? "View Results" : "Next Question";

      startTimer();
    }

    /* ------------------------------------------------------------------------
       7. Countdown Timer
       ------------------------------------------------------------------------ */
    function clearTimer() {
      if (state.timerId !== null) {
        clearInterval(state.timerId);
        state.timerId = null;
      }
    }

    function updateTimerUI() {
      const ratio = Math.max(0, state.timeLeft / state.timeLimit);
      dom.timerValue.textContent = String(state.timeLeft);
      dom.timerRingFg.style.strokeDasharray = String(RING_CIRCUMFERENCE);
      dom.timerRingFg.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - ratio));
      dom.timerBarFill.style.width = `${ratio * 100}%`;

      const isDanger = state.timeLeft <= 5;
      const isWarning = state.timeLeft > 5 && state.timeLeft <= 9;

      dom.timerWidget.classList.toggle("danger", isDanger);
      dom.timerWidget.classList.toggle("warning", isWarning);
      dom.timerBarFill.classList.toggle("danger", isDanger);
      dom.timerBarFill.classList.toggle("warning", isWarning);
    }

    function startTimer(resume = false) {
      clearTimer();
      if (!resume) {
        state.remainingMs = state.timeLimit * 1000;
        state.pausedAtMs = 0;
      }
      state.timerDeadlineMs = Date.now() + state.remainingMs;
      state.timeLeft = Math.ceil(state.remainingMs / 1000);
      updateTimerUI();

      state.timerId = setInterval(() => {
        if (state.answered) {
          clearTimer();
          return;
        }
        state.remainingMs = Math.max(0, state.timerDeadlineMs - Date.now());
        state.timeLeft = Math.ceil(state.remainingMs / 1000);
        updateTimerUI();

        if (state.remainingMs <= 0) {
          clearTimer();
          handleTimeout();
        }
      }, 100);
    }

    function pauseQuizTimer() {
      if (state.answered || state.timerId === null) return;
      state.pausedAtMs = Date.now();
      state.remainingMs = Math.max(0, state.timerDeadlineMs - state.pausedAtMs);
      clearTimer();
    }

    function resumeQuizTimer() {
      if (!state.pausedAtMs) return;
      state.questionStartMs += Date.now() - state.pausedAtMs;
      state.pausedAtMs = 0;
      if (!state.answered) startTimer(true);
    }

    /* ------------------------------------------------------------------------
       8. Answer Checking & Feedback
       ------------------------------------------------------------------------ */
    function recordTimeSpent() {
      const elapsed = Math.min(
        state.timeLimit,
        Math.max(1, Math.round((Date.now() - state.questionStartMs) / 1000))
      );
      state.totalTimeSpentSec += elapsed;
    }

    function lockOptionsAndReveal(correctIndex, selectedIndex) {
      const buttons = dom.optionsGrid.querySelectorAll(".option-card");
      buttons.forEach((btn, idx) => {
        btn.disabled = true;
        const icon = btn.querySelector(".option-status-icon");

        if (idx === correctIndex) {
          btn.classList.add("correct");
          icon.textContent = "✓";
        } else if (idx === selectedIndex) {
          btn.classList.add("wrong");
          icon.textContent = "✕";
        } else {
          btn.classList.add("dimmed");
        }
      });
    }

    function showFeedback(status, headline, explanation) {
      dom.feedbackBox.hidden = false;
      dom.feedbackBox.classList.remove("is-correct", "is-wrong", "is-timeout");
      dom.feedbackBox.classList.add(`is-${status}`);
      dom.feedbackStatus.textContent = headline;
      dom.feedbackExplanation.textContent = explanation;
    }

    function handleAnswer(selectedIndex) {
      if (state.answered) return;
      state.answered = true;
      clearTimer();
      recordTimeSpent();

      const current = state.questions[state.currentIndex];
      const isCorrect = selectedIndex === current.answer;

      lockOptionsAndReveal(current.answer, selectedIndex);

      if (isCorrect) {
        state.score += 1;
        state.streak += 1;
        if (state.streak > state.bestStreak) state.bestStreak = state.streak;

        dom.liveScore.textContent = String(state.score);
        if (state.streak >= 2) {
          dom.streakPill.hidden = false;
          dom.liveStreak.textContent = `${state.streak} Streak`;
        }

        playTone("correct");
        showFeedback("correct", "Awesome! That's Correct! 🎉", current.explanation);
        state.history.push({
          question: current.question,
          category: current.category,
          selectedText: current.options[selectedIndex],
          correctText: current.options[current.answer],
          explanation: current.explanation,
          status: "correct"
        });
      } else {
        state.wrongCount += 1;
        state.streak = 0;
        dom.streakPill.hidden = true;

        playTone("wrong");
        showFeedback(
          "wrong",
          `Not quite! Correct answer: ${OPTION_LETTERS[current.answer]}`,
          current.explanation
        );
        state.history.push({
          question: current.question,
          category: current.category,
          selectedText: current.options[selectedIndex],
          correctText: current.options[current.answer],
          explanation: current.explanation,
          status: "wrong"
        });
      }

      updateProgressDots();
      dom.nextQuestionBtn.disabled = false;
    }

    function handleTimeout() {
      if (state.answered) return;
      state.answered = true;
      state.totalTimeSpentSec += state.timeLimit;
      state.timeoutCount += 1;
      state.streak = 0;
      dom.streakPill.hidden = true;

      const current = state.questions[state.currentIndex];
      lockOptionsAndReveal(current.answer, -1);

      playTone("timeout");
      showFeedback(
        "timeout",
        `Time's up! Correct answer: ${OPTION_LETTERS[current.answer]}`,
        current.explanation
      );
      state.history.push({
        question: current.question,
        category: current.category,
        selectedText: "No answer (timed out)",
        correctText: current.options[current.answer],
        explanation: current.explanation,
        status: "timeout"
      });

      updateProgressDots();
      dom.nextQuestionBtn.disabled = false;
    }

    function goToNextStep() {
      if (!state.answered) return;
      if (state.currentIndex < state.questions.length - 1) {
        state.currentIndex += 1;
        renderQuestion();
      } else {
        finishQuiz();
      }
    }

    /* ------------------------------------------------------------------------
       9. Result Screen & Confetti Celebration
       ------------------------------------------------------------------------ */
    function finishQuiz() {
      clearTimer();
      const total = state.questions.length;
      const percent = Math.round((state.score / total) * 100);
      const avgTime = total > 0 ? Math.round(state.totalTimeSpentSec / total) : 0;

      saveBestScore(percent);

      // Performance tier messaging
      let badge = "Quiz Complete";
      let title = "Great Effort!";
      let subtitle = "Keep practicing and you will be crushing every track in no time.";

      if (percent === 100) {
        badge = "Flawless Victory";
        title = "Unstoppable! Perfect Score! 🏆";
        subtitle = "You answered every single question right. True Quizzy Arena champion!";
      } else if (percent >= 80) {
        badge = "Arena Champion";
        title = "Outstanding Performance! 🚀";
        subtitle = "Sharp instincts and impressive speed. You mastered this round!";
      } else if (percent >= 60) {
        badge = "Solid Run";
        title = "Well Done, Coder! ✨";
        subtitle = "You've got a strong grasp — review a couple of misses and go for 100%.";
      } else if (percent >= 40) {
        badge = "Warming Up";
        title = "Nice Try! Keep Climbing 💪";
        subtitle = "Check the answer review below to lock in those key concepts.";
      } else {
        badge = "Practice Mode";
        title = "Good Start — Try Again! 🌟";
        subtitle = "Every master started with practice. Take another shot and beat this score!";
      }

      dom.resultBadge.textContent = badge;
      dom.resultTitle.textContent = title;
      dom.resultSubtitle.textContent = subtitle;
      dom.resultScoreFraction.textContent = `${state.score} / ${total}`;
      dom.resCorrect.textContent = String(state.score);
      dom.resWrong.textContent = String(state.wrongCount);
      dom.resTimeout.textContent = String(state.timeoutCount);
      dom.resBestStreak.textContent = String(state.bestStreak);
      dom.resultCategoryName.textContent = CATEGORY_META[state.activeCategory].short;
      dom.resultDifficultyName.textContent = DIFFICULTY_META[state.activeDifficulty].label;
      dom.resultAvgTime.textContent = `${avgTime}s`;

      // Evaluate & render achievement badges
      const { allUnlocked, newlyUnlocked } = evaluateAchievements({
        score: state.score,
        total,
        percent,
        bestStreak: state.bestStreak,
        avgTime,
        difficulty: state.activeDifficulty,
        category: state.activeCategory
      });
      renderResultBadges(allUnlocked, newlyUnlocked);
      renderLandingBadges();

      // Save summary for Share Score button
      state.lastResultSummary = {
        score: state.score,
        total,
        percent,
        bestStreak: state.bestStreak,
        categoryLabel: CATEGORY_META[state.activeCategory].short,
        difficultyLabel: DIFFICULTY_META[state.activeDifficulty].label,
        earnedNames: newlyUnlocked
          .map((id) => {
            const found = ACHIEVEMENTS.find((b) => b.id === id);
            return found ? found.name : "";
          })
          .filter(Boolean)
      };
      if (dom.shareStatusMsg) dom.shareStatusMsg.hidden = true;

      // Build review list
      renderReviewList();

      // Reset ring before animating
      dom.scoreRingFg.style.strokeDasharray = String(SCORE_RING_CIRCUMFERENCE);
      dom.scoreRingFg.style.strokeDashoffset = String(SCORE_RING_CIRCUMFERENCE);
      dom.resultPercent.textContent = "0%";

      showView("result");
      playTone("finish");

      // Animate percentage counter & ring
      requestAnimationFrame(() => {
        const targetOffset = SCORE_RING_CIRCUMFERENCE * (1 - percent / 100);
        dom.scoreRingFg.style.strokeDashoffset = String(targetOffset);
      });

      animateCounter(dom.resultPercent, percent, 1000, "%");

      if (percent >= 70) {
        launchConfetti();
      }
    }

    function animateCounter(el, target, duration, suffix) {
      const start = performance.now();
      function frame(now) {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = `${Math.round(target * eased)}${suffix}`;
        if (progress < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }

    function renderReviewList() {
      dom.reviewList.innerHTML = "";
      state.history.forEach((item, idx) => {
        const card = document.createElement("div");
        card.className = `review-item ${item.status}`;

        const statusLabel =
          item.status === "correct"
            ? "Correct"
            : item.status === "timeout"
              ? "Timed Out"
              : "Wrong";

        const head = document.createElement("div");
        head.className = "review-item-head";

        const numSpan = document.createElement("span");
        numSpan.textContent = `Q${idx + 1} · ${CATEGORY_META[item.category].short}`;

        const pill = document.createElement("span");
        pill.className = "review-status-pill";
        pill.textContent = statusLabel;

        head.appendChild(numSpan);
        head.appendChild(pill);

        const qText = document.createElement("p");
        qText.className = "review-q";
        qText.textContent = item.question;

        const answers = document.createElement("div");
        answers.className = "review-answers";

        const yourLine = document.createElement("span");
        yourLine.innerHTML = `<strong>Your answer:</strong> `;
        yourLine.appendChild(document.createTextNode(item.selectedText));
        answers.appendChild(yourLine);

        if (item.status !== "correct") {
          const rightLine = document.createElement("span");
          rightLine.innerHTML = `<strong>Correct answer:</strong> `;
          rightLine.appendChild(document.createTextNode(item.correctText));
          answers.appendChild(rightLine);
        }

        const expLine = document.createElement("span");
        expLine.style.opacity = "0.82";
        expLine.textContent = item.explanation;
        answers.appendChild(expLine);

        card.appendChild(head);
        card.appendChild(qText);
        card.appendChild(answers);
        dom.reviewList.appendChild(card);
      });
    }

    /* Confetti Particle Effect */
    let confettiAnimId = null;

    function launchConfetti() {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const canvas = dom.confettiCanvas;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      const colors = ["#f472b6", "#c084fc", "#38bdf8", "#4ade80", "#fde047", "#fb7185"];
      const particles = Array.from({ length: 110 }, () => ({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * canvas.height * 0.35,
        w: 7 + Math.random() * 6,
        h: 5 + Math.random() * 5,
        vx: -2.2 + Math.random() * 4.4,
        vy: 3.2 + Math.random() * 4.2,
        rot: Math.random() * Math.PI * 2,
        vRot: -0.12 + Math.random() * 0.24,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1
      }));

      if (confettiAnimId) cancelAnimationFrame(confettiAnimId);

      const startTime = performance.now();
      function tick(now) {
        const elapsed = now - startTime;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        let alive = 0;
        particles.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.04;
          p.rot += p.vRot;
          if (elapsed > 2200) p.alpha -= 0.018;

          if (p.alpha > 0 && p.y < canvas.height + 40) {
            alive += 1;
            ctx.save();
            ctx.globalAlpha = Math.max(0, p.alpha);
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
            ctx.restore();
          }
        });

        if (alive > 0 && elapsed < 4200) {
          confettiAnimId = requestAnimationFrame(tick);
        } else {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          confettiAnimId = null;
        }
      }
      confettiAnimId = requestAnimationFrame(tick);
    }

    /* ------------------------------------------------------------------------
       10. Navigation, Modal & Event Listeners
       ------------------------------------------------------------------------ */
    function navigateToLandingSection(sectionKey) {
      closeMobileMenu();
      const targetId = sectionKey === "live" ? "live-quiz" : sectionKey;

      if (!dom.landingView.hidden) {
        const target = document.getElementById(targetId);
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
          setActiveNav(sectionKey);
        }
        return;
      }

      // If inside an active quiz, prompt confirmation first
      if (!dom.quizView.hidden) {
        dom.quitModal.dataset.pendingSection = sectionKey;
        pauseQuizTimer();
        dom.quitModal.hidden = false;
        return;
      }

      showView("landing");
      setTimeout(() => {
        const target = document.getElementById(targetId);
        if (target) target.scrollIntoView({ behavior: "smooth" });
        setActiveNav(sectionKey);
      }, 60);
    }

    function updateScrollSpy() {
      if (dom.landingView.hidden) return;
      const scrollY = window.scrollY + 140;
      const sections = [
        { key: "home", el: document.getElementById("home") },
        { key: "categories", el: document.getElementById("categories") },
        { key: "live", el: document.getElementById("live-quiz") },
        { key: "about", el: document.getElementById("about") }
      ];

      let currentKey = "home";
      sections.forEach((s) => {
        if (s.el && scrollY >= s.el.offsetTop) currentKey = s.key;
      });
      setActiveNav(currentKey);
    }

    function initEvents() {
      // Scroll effects
      window.addEventListener("scroll", () => {
        dom.navbar.classList.toggle("scrolled", window.scrollY > 18);
        updateScrollSpy();
      });

      // Mobile menu toggle
      dom.hamburgerBtn.addEventListener("click", () => {
        const isOpen = dom.navLinksWrap.classList.toggle("open");
        dom.hamburgerBtn.classList.toggle("open", isOpen);
        dom.hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
      });

      // Brand link
      dom.brandLink.addEventListener("click", (e) => {
        e.preventDefault();
        navigateToLandingSection("home");
      });

      // All nav & footer anchor links
      document.querySelectorAll("[data-nav]").forEach((link) => {
        link.addEventListener("click", (e) => {
          e.preventDefault();
          navigateToLandingSection(link.dataset.nav);
        });
      });

      // Explore Categories button
      const exploreBtn = document.getElementById("explore-categories-btn");
      if (exploreBtn) {
        exploreBtn.addEventListener("click", (e) => {
          e.preventDefault();
          navigateToLandingSection("categories");
        });
      }

      // Theme toggle (Dark / Light)
      if (dom.themeToggle) {
        dom.themeToggle.addEventListener("click", () => {
          applyTheme(state.theme === "light" ? "dark" : "light");
        });
      }

      // Sound toggle
      dom.soundToggle.addEventListener("click", () => {
        state.soundEnabled = !state.soundEnabled;
        dom.soundToggle.setAttribute("aria-pressed", String(state.soundEnabled));
        dom.soundToggle.title = state.soundEnabled ? "Sound effects on" : "Sound effects off";
      });

      // Start buttons
      dom.startQuizBtn.addEventListener("click", () => startQuiz(state.selectedCategory));
      dom.navStartBtn.addEventListener("click", () => startQuiz(state.selectedCategory));
      dom.liveQuizBtn.addEventListener("click", () => startQuiz("mixed"));

      // Difficulty toggle (Easy / Medium / Hard)
      dom.diffBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          selectDifficulty(btn.dataset.difficulty);
        });
      });

      // Question length toggle (5 / 10)
      dom.segBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          state.questionCount = parseInt(btn.dataset.count, 10) || 10;
          dom.segBtns.forEach((b) => b.classList.toggle("active", b === btn));
        });
      });

      // Category card selection (click & keyboard)
      dom.categoryCards.forEach((card) => {
        card.addEventListener("click", (e) => {
          if (e.target.closest("[data-launch]")) return;
          const cat = card.dataset.category;
          selectCategory(state.selectedCategory === cat ? "mixed" : cat);
        });

        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            if (e.target.closest("[data-launch]")) return;
            e.preventDefault();
            const cat = card.dataset.category;
            selectCategory(state.selectedCategory === cat ? "mixed" : cat);
          }
        });
      });

      // Direct launch buttons inside each category card
      dom.launchBtns.forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const cat = btn.dataset.launch;
          selectCategory(cat);
          startQuiz(cat);
        });
      });

      // Quiz next & exit controls
      dom.nextQuestionBtn.addEventListener("click", goToNextStep);

      dom.quitQuizBtn.addEventListener("click", () => {
        dom.quitModal.dataset.pendingSection = "categories";
        pauseQuizTimer();
        dom.quitModal.hidden = false;
      });

      dom.cancelQuitBtn.addEventListener("click", () => {
        dom.quitModal.hidden = true;
        resumeQuizTimer();
      });

      dom.confirmQuitBtn.addEventListener("click", () => {
        clearTimer();
        dom.quitModal.hidden = true;
        const targetKey = dom.quitModal.dataset.pendingSection || "home";
        showView("landing");
        setTimeout(() => {
          const el = document.getElementById(targetKey === "live" ? "live-quiz" : targetKey);
          if (el) el.scrollIntoView({ behavior: "smooth" });
          setActiveNav(targetKey);
        }, 60);
      });

      // Close modal on backdrop click or Escape
      dom.quitModal.addEventListener("click", (e) => {
        if (e.target === dom.quitModal) {
          dom.quitModal.hidden = true;
          resumeQuizTimer();
        }
      });

      // Result actions
      dom.playAgainBtn.addEventListener("click", () => startQuiz(state.activeCategory));

      if (dom.shareResultBtn) {
        dom.shareResultBtn.addEventListener("click", shareQuizResults);
      }

      dom.resultHomeBtn.addEventListener("click", () => {
        showView("landing");
        setTimeout(() => {
          const el = document.getElementById("categories");
          if (el) el.scrollIntoView({ behavior: "smooth" });
          setActiveNav("categories");
        }, 60);
      });

      dom.toggleReviewBtn.addEventListener("click", () => {
        const willShow = dom.reviewSection.hidden;
        dom.reviewSection.hidden = !willShow;
        dom.toggleReviewBtn.setAttribute("aria-expanded", String(willShow));
        dom.toggleReviewBtn.textContent = willShow ? "Hide Review" : "Review Answers";
      });

      // Keyboard shortcuts during active quiz
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          if (!dom.quitModal.hidden) {
            dom.quitModal.hidden = true;
            resumeQuizTimer();
          }
          closeMobileMenu();
          return;
        }

        if (dom.quizView.hidden || !dom.quitModal.hidden) return;

        const key = e.key.toLowerCase();
        const idxMap = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };

        if (!state.answered && Object.prototype.hasOwnProperty.call(idxMap, key)) {
          const idx = idxMap[key];
          const buttons = dom.optionsGrid.querySelectorAll(".option-card");
          if (buttons[idx]) {
            e.preventDefault();
            handleAnswer(idx);
          }
        } else if (state.answered && key === "enter") {
          e.preventDefault();
          goToNextStep();
        }
      });
    }

    /* ------------------------------------------------------------------------
       11. Initialize App
       ------------------------------------------------------------------------ */
    function init() {
      applyTheme(loadTheme());
      updateCategoryCardTimes();
      renderLandingBadges();
      dom.bestScoreStat.textContent = `${loadBestScore()}%`;
      dom.timerRingFg.style.strokeDasharray = String(RING_CIRCUMFERENCE);
      dom.scoreRingFg.style.strokeDasharray = String(SCORE_RING_CIRCUMFERENCE);
      initEvents();
    }

    init();
  }) ();
