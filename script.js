/* ============================================================
   LSAT Formal Logic Trainer
   Question bank content is drawn from and inspired by the
   uploaded "LSAT Formal Logic Consolidated Guide" (Pope exercises,
   BARBRI cheat sheet, Miami.edu English-to-Logic guide, 7Sage/
   PowerScore/LSAT Hacks), covering conditional translation,
   contrapositives, chaining, and common formal fallacies.
   ============================================================ */

/* ----------------------------- QUESTION BANK ----------------------------- */

const QUESTION_BANK = {
  translation: [
    {
      difficulty: "easy",
      prompt: "If M is selected, then N must be selected too. (M = M selected, N = N selected)",
      choices: ["M → N", "N → M", "~M → ~N", "~N → ~M"],
      correct: 0,
      explanation: "\"If M, then N\" is the textbook sufficient→necessary pattern: M → N."
    },
    {
      difficulty: "easy",
      prompt: "M is true if D is true. (D = D true, M = M true)",
      choices: ["M → D", "D → M", "~D → ~M", "~M → D"],
      correct: 1,
      explanation: "\"M if D\" reverses the surface order: the clause after \"if\" is the sufficient condition, so D → M."
    },
    {
      difficulty: "easy",
      prompt: "A ticket is all that is required for entry. (E = entry, T = has ticket)",
      choices: ["T → E", "E → T", "~T → ~E", "E ∧ T"],
      correct: 1,
      explanation: "\"Required for\" is a necessity indicator: entry requires a ticket, so E → T (entry is sufficient to guarantee a ticket was needed/had)."
    },
    {
      difficulty: "easy",
      prompt: "No duck likes water. (D = is a duck, W = likes water)",
      choices: ["D → ~W", "W → ~D", "~D → W", "D → W"],
      correct: 0,
      explanation: "\"No A are B\" translates to A → ~B: D → ~W. (Note: W → ~D is the valid contrapositive — also true, but the direct translation asked for is D → ~W.)"
    },
    {
      difficulty: "medium",
      prompt: "H is selected only if G is not selected. (H = H selected, G = G selected)",
      choices: ["H → ~G", "~G → H", "~H → G", "G → ~H"],
      correct: 0,
      explanation: "\"X only if Y\" always means X → Y. Here Y is \"G is not selected\": H → ~G."
    },
    {
      difficulty: "medium",
      prompt: "D can't happen unless C happens. (D = D happens, C = C happens)",
      choices: ["C → D", "D → C", "~C → D", "~D → C"],
      correct: 1,
      explanation: "\"D can't happen unless C\" means C is necessary for D — D requires C: D → C."
    },
    {
      difficulty: "medium",
      prompt: "Unless I is chosen, J must be chosen. (I = I chosen, J = J chosen)",
      choices: ["I → J", "~I → J", "J → ~I", "~J → I"],
      correct: 1,
      explanation: "\"Unless X, Y\" translates to ~X → Y: ~I → J."
    },
    {
      difficulty: "medium",
      prompt: "All executives who are promoted get bonuses, except those promoted after 2020. (Ex = executive, P = promoted, Post = promoted after 2020, B = gets bonus)",
      choices: [
        "(Ex ∧ P ∧ ~Post) → B",
        "(Ex ∧ P ∧ Post) → B",
        "B → (Ex ∧ P ∧ ~Post)",
        "(Ex ∨ P) → B"
      ],
      correct: 0,
      explanation: "\"Except\" carves out an exception to the sufficient condition: only pre-2020 promoted executives are guaranteed a bonus."
    },
    {
      difficulty: "hard",
      prompt: "Y is true only if F is not true, or T is true. (Y, F, T are their own conditions)",
      choices: ["Y → (~F ∨ T)", "(~F ∨ T) → Y", "Y ↔ (~F ∨ T)", "~Y → (~F ∨ T)"],
      correct: 0,
      explanation: "\"Only if\" still governs the whole compound clause that follows it: Y → (~F ∨ T)."
    },
    {
      difficulty: "hard",
      prompt: "D is true if and only if G is not true. (D, G are their own conditions)",
      choices: ["D → ~G", "~G → D", "D ↔ ~G", "G → D"],
      correct: 2,
      explanation: "\"If and only if\" signals a biconditional, which requires both directions: D ↔ ~G."
    },
    {
      difficulty: "hard",
      prompt: "All A that are not B are C, and no C is D. (Combine into one conditional about A, B, and D.)",
      choices: [
        "(A ∧ ~B) → ~D",
        "(A ∧ ~B) → D",
        "D → (A ∧ ~B)",
        "~D → (A ∧ ~B)"
      ],
      correct: 0,
      explanation: "Chain the two rules: (A ∧ ~B) → C, and C → ~D. Linking them gives (A ∧ ~B) → ~D."
    },
    {
      difficulty: "hard",
      prompt: "If the museum is open or tickets are cheap, then people enter unless it's a holiday. (O = open, Ch = cheap, H = holiday, En = enter)",
      choices: [
        "(O ∨ Ch) → (~H → En)",
        "(O ∨ Ch) → (H → En)",
        "(O ∧ Ch) → (~H → En)",
        "~H → (O ∨ Ch → En)"
      ],
      correct: 0,
      explanation: "The outer trigger (O ∨ Ch) is sufficient for the inner \"unless\" statement, and \"enter unless holiday\" translates to ~H → En."
    }
  ],

  contrapositive: [
    {
      difficulty: "easy",
      prompt: "What is the contrapositive of: M → N",
      choices: ["~N → ~M", "N → M", "~M → ~N", "~N → M"],
      correct: 0,
      explanation: "The contrapositive negates and swaps both terms: ~N → ~M. It's the only form guaranteed logically equivalent to the original."
    },
    {
      difficulty: "easy",
      prompt: "What is the contrapositive of: D → M",
      choices: ["M → D", "~D → ~M", "~M → ~D", "~M → D"],
      correct: 2,
      explanation: "Negate and swap: ~M → ~D. (M → D is the converse — a common trap, not equivalent.)"
    },
    {
      difficulty: "easy",
      prompt: "What is the contrapositive of: Entry → Ticket",
      choices: ["Ticket → Entry", "~Ticket → ~Entry", "~Entry → ~Ticket", "~Ticket → Entry"],
      correct: 1,
      explanation: "~Ticket → ~Entry: no ticket means no entry. (Ticket → Entry is the converse trap.)"
    },
    {
      difficulty: "medium",
      prompt: "What is the contrapositive of: Duck → ~LikesWater",
      choices: [
        "LikesWater → ~Duck",
        "~Duck → LikesWater",
        "~LikesWater → Duck",
        "LikesWater → Duck"
      ],
      correct: 0,
      explanation: "Negate both sides and swap: negation of ~LikesWater is LikesWater, negation of Duck is ~Duck, giving LikesWater → ~Duck."
    },
    {
      difficulty: "medium",
      prompt: "What is the contrapositive of: H → ~G",
      choices: ["G → ~H", "~H → G", "~G → H", "G → H"],
      correct: 0,
      explanation: "Negate and swap: negation of ~G is G, negation of H is ~H, giving G → ~H."
    },
    {
      difficulty: "medium",
      prompt: "What is the contrapositive of: D → C",
      choices: ["C → D", "~D → ~C", "~C → ~D", "~C → D"],
      correct: 2,
      explanation: "~C → ~D is the valid contrapositive. C → D is the converse — true in a chain sometimes, but not logically forced by the original statement."
    },
    {
      difficulty: "medium",
      prompt: "What is the contrapositive of: (Hot ∧ Outside) → Sweaty",
      choices: [
        "~Sweaty → (~Hot ∨ ~Outside)",
        "Sweaty → (Hot ∧ Outside)",
        "~Sweaty → (~Hot ∧ ~Outside)",
        "(~Hot ∧ ~Outside) → ~Sweaty"
      ],
      correct: 0,
      explanation: "Negating a conjunction (Hot ∧ Outside) turns it into a disjunction of negations by De Morgan's law: ~Sweaty → (~Hot ∨ ~Outside)."
    },
    {
      difficulty: "hard",
      prompt: "What is the contrapositive of: AbundantRain → Hurricanes",
      choices: [
        "~Hurricanes → ~AbundantRain",
        "Hurricanes → AbundantRain",
        "~AbundantRain → ~Hurricanes",
        "~Hurricanes → AbundantRain"
      ],
      correct: 0,
      explanation: "~Hurricanes → ~AbundantRain: if hurricanes weren't frequent, rain wasn't abundant."
    },
    {
      difficulty: "hard",
      prompt: "What is the contrapositive of: Y → (~F ∨ T)",
      choices: [
        "(F ∧ ~T) → ~Y",
        "(~F ∨ T) → Y",
        "(F ∨ ~T) → ~Y",
        "~Y → (F ∧ ~T)"
      ],
      correct: 0,
      explanation: "Negate the consequent using De Morgan's (negation of ~F ∨ T is F ∧ ~T), negate the antecedent, and swap: (F ∧ ~T) → ~Y."
    },
    {
      difficulty: "hard",
      prompt: "What is the contrapositive of: (A ∧ ~B) → ~D",
      choices: [
        "D → (~A ∨ B)",
        "~D → (A ∧ ~B)",
        "D → (A ∧ ~B)",
        "(~A ∨ B) → D"
      ],
      correct: 0,
      explanation: "Negate consequent (~D becomes D), negate antecedent via De Morgan's (~(A ∧ ~B) becomes ~A ∨ B), and swap: D → (~A ∨ B)."
    }
  ],

  chaining: [
    {
      difficulty: "easy",
      prompt: "Given: D → M, and M → N. What can you validly conclude?",
      choices: ["D → N", "N → D", "M → D", "No valid conclusion"],
      correct: 0,
      explanation: "Chains link: A → B → C implies A → C. Here D → M → N gives D → N."
    },
    {
      difficulty: "easy",
      prompt: "Given: B → C, and C → ~D. What can you validly conclude?",
      choices: ["B → ~D", "~D → B", "D → B", "No valid conclusion"],
      correct: 0,
      explanation: "Linking the chain: B → C → ~D gives B → ~D directly."
    },
    {
      difficulty: "easy",
      prompt: "Given: H → ~G, and ~G → K. What can you validly conclude?",
      choices: ["H → K", "K → H", "G → K", "No valid conclusion"],
      correct: 0,
      explanation: "H → ~G → K chains into H → K."
    },
    {
      difficulty: "medium",
      prompt: "Given: Entry → Ticket, and Ticket → PaidFee. What can you validly conclude?",
      choices: [
        "Entry → PaidFee",
        "PaidFee → Entry",
        "~PaidFee → Entry",
        "No valid conclusion"
      ],
      correct: 0,
      explanation: "Entry → Ticket → PaidFee chains into Entry → PaidFee."
    },
    {
      difficulty: "medium",
      prompt: "Given: M → N, and P → Q (M, N, P, Q share no common term). What can you validly conclude?",
      choices: [
        "M → Q",
        "P → N",
        "No valid conclusion connects them",
        "N → P"
      ],
      correct: 2,
      explanation: "Chaining requires a shared term linking consequent to antecedent. With no overlap, nothing connects — a classic trap on the LSAT is assuming two unrelated conditionals combine."
    },
    {
      difficulty: "medium",
      prompt: "Given: (A ∧ ~B) → C, and C → ~D. What can you validly conclude?",
      choices: [
        "(A ∧ ~B) → ~D",
        "~D → (A ∧ ~B)",
        "D → (A ∧ ~B)",
        "No valid conclusion"
      ],
      correct: 0,
      explanation: "Chain through C: (A ∧ ~B) → C → ~D gives (A ∧ ~B) → ~D."
    },
    {
      difficulty: "medium",
      prompt: "Given: ~F → J, and J → ~K. What can you validly conclude?",
      choices: ["~F → ~K", "K → F", "~K → ~F", "No valid conclusion"],
      correct: 0,
      explanation: "~F → J → ~K chains into ~F → ~K. (K → F is also true by contrapositive, but wasn't asked.)"
    },
    {
      difficulty: "hard",
      prompt: "Given: X → Y, Y → Z, and Z → W. What can you validly conclude?",
      choices: ["X → W", "W → X", "Y → W only, nothing about X", "No valid conclusion"],
      correct: 0,
      explanation: "Chains of any length link end to end: X → Y → Z → W gives X → W."
    },
    {
      difficulty: "hard",
      prompt: "Given: (O ∨ Ch) → (~H → En), and it is not a holiday (~H is true) and the museum is open (O is true). What follows?",
      choices: ["En (people enter)", "H (it is a holiday)", "~O (museum is not open)", "No valid conclusion"],
      correct: 0,
      explanation: "O is true, so O ∨ Ch is true, triggering ~H → En. Since ~H is also true, En follows by modus ponens twice in a row."
    },
    {
      difficulty: "hard",
      prompt: "Given: P → Q, ~Q → R, and R → S. If P is false, what can you validly conclude?",
      choices: [
        "Nothing about R or S follows from P being false",
        "S",
        "R",
        "~P → S"
      ],
      correct: 0,
      explanation: "P → Q only tells you what happens if P is true. P being false doesn't trigger the chain at all — this is the classic 'denying the antecedent' trap; no valid conclusion follows about Q, R, or S."
    }
  ],

  fallacy: [
    {
      difficulty: "easy",
      prompt: "\"If it rains, the game is cancelled. It rained. Therefore, the game was cancelled.\"",
      choices: [
        "Valid — Modus Ponens",
        "Valid — Modus Tollens",
        "Invalid — Denying the Antecedent",
        "Invalid — Affirming the Consequent"
      ],
      correct: 0,
      explanation: "Affirming the true antecedent (it rained) validly proves the consequent (cancelled). This is modus ponens."
    },
    {
      difficulty: "easy",
      prompt: "\"If it rains, the game is cancelled. The game wasn't cancelled. Therefore, it didn't rain.\"",
      choices: [
        "Valid — Modus Ponens",
        "Valid — Modus Tollens",
        "Invalid — Denying the Antecedent",
        "Invalid — Affirming the Consequent"
      ],
      correct: 1,
      explanation: "Denying the consequent validly proves the antecedent is false. This is modus tollens — logically equivalent to using the contrapositive."
    },
    {
      difficulty: "medium",
      prompt: "\"If eat Chipotle, then get a tax credit. Got the credit. Therefore, ate Chipotle.\"",
      choices: [
        "Valid — Modus Ponens",
        "Valid — Modus Tollens",
        "Invalid — Denying the Antecedent",
        "Invalid — Affirming the Consequent"
      ],
      correct: 3,
      explanation: "Concluding the antecedent from the consequent being true is affirming the consequent (a mistaken reversal) — there could be other ways to get the credit."
    },
    {
      difficulty: "medium",
      prompt: "\"If it rains, the game is cancelled. It didn't rain. Therefore, the game wasn't cancelled.\"",
      choices: [
        "Valid — Modus Ponens",
        "Valid — Modus Tollens",
        "Invalid — Denying the Antecedent",
        "Invalid — Affirming the Consequent"
      ],
      correct: 2,
      explanation: "Concluding the consequent is false from the antecedent being false is denying the antecedent — the game could be cancelled for other reasons."
    },
    {
      difficulty: "medium",
      prompt: "\"All puppies are cute. This animal is cute. Therefore, it is a puppy.\"",
      choices: [
        "Valid — Modus Ponens",
        "Valid — Modus Tollens",
        "Invalid — Mistaken Reversal (affirming the consequent)",
        "Invalid — Denying the Antecedent"
      ],
      correct: 2,
      explanation: "\"All puppies are cute\" is Puppy → Cute. Concluding Puppy from Cute affirms the consequent — plenty of cute things aren't puppies."
    },
    {
      difficulty: "medium",
      prompt: "\"The plan works only if it's funded. It's funded. Therefore, the plan works.\"",
      choices: [
        "Valid — Modus Ponens",
        "Invalid — Affirming the Necessary Condition",
        "Valid — Modus Tollens",
        "Invalid — Denying the Antecedent"
      ],
      correct: 1,
      explanation: "\"Works only if funded\" is Works → Funded (funding is necessary, not sufficient). Having funding doesn't guarantee the plan works — this is affirming the necessary condition."
    },
    {
      difficulty: "hard",
      prompt: "\"The plan works only if it's funded. It's not funded. Therefore, the plan doesn't work.\"",
      choices: [
        "Valid — Modus Tollens",
        "Invalid — Denying the Antecedent",
        "Invalid — Affirming the Consequent",
        "Valid — Modus Ponens"
      ],
      correct: 0,
      explanation: "Works → Funded. Given ~Funded, we validly conclude ~Works by modus tollens (the contrapositive: ~Funded → ~Works)."
    },
    {
      difficulty: "hard",
      prompt: "\"No duck likes water. Fido likes water. Therefore, Fido is not a duck.\"",
      choices: [
        "Valid — Modus Tollens (via contrapositive)",
        "Invalid — Affirming the Consequent",
        "Invalid — Denying the Antecedent",
        "Invalid — Illicit Conversion"
      ],
      correct: 0,
      explanation: "Duck → ~LikesWater. Fido LikesWater means ~(~LikesWater), so by modus tollens, ~Duck. Valid."
    },
    {
      difficulty: "hard",
      prompt: "\"Every executive who is promoted and not promoted after 2020 gets a bonus. Priya got a bonus. Therefore, Priya was promoted before 2020.\"",
      choices: [
        "Valid — Modus Ponens",
        "Invalid — Affirming the Consequent",
        "Valid — Modus Tollens",
        "Invalid — Denying the Antecedent"
      ],
      correct: 1,
      explanation: "(Executive ∧ Promoted ∧ ~Post2020) → Bonus. Having a bonus doesn't prove the antecedent — there could be other paths to a bonus not covered by this rule. Classic affirming the consequent."
    },
    {
      difficulty: "hard",
      prompt: "\"If the museum is open or tickets are cheap, then people enter unless it's a holiday. People did not enter. It is not a holiday. Therefore, the museum was not open and tickets were not cheap.\"",
      choices: [
        "Valid — Modus Tollens",
        "Invalid — Denying the Antecedent",
        "Invalid — Affirming the Consequent",
        "Invalid — Illicit Conversion"
      ],
      correct: 0,
      explanation: "(O ∨ Ch) → (~H → En). Since ~H is true and En is false, ~H → En is false, so by modus tollens ~(O ∨ Ch), meaning neither O nor Ch is true."
    }
  ]
};

const MODULE_META = {
  translation: { title: "Translation", icon: "🔤", tagline: "English → formal notation" },
  contrapositive: { title: "Contrapositive Gym", icon: "🔄", tagline: "Flip it correctly, avoid the traps" },
  chaining: { title: "Chain Reactions", icon: "⛓️", tagline: "Link conditionals into valid inferences" },
  fallacy: { title: "Fallacy Spotting", icon: "🚩", tagline: "Valid inference or classic trap?" }
};

const XP_PER_CORRECT = 10;
const XP_PER_COMBO_STEP = 4;
const XP_PER_LEVEL = 100;

const BADGES = [
  {
    id: "first_steps",
    name: "First Steps",
    icon: "🐣",
    desc: "Answer your first question.",
    check: (s) => s.totalAnswered >= 1
  },
  {
    id: "contrapositive_master",
    name: "Contrapositive Master",
    icon: "🔁",
    desc: "90%+ accuracy in Contrapositive Gym (8+ answered).",
    check: (s) => {
      const m = s.moduleStats.contrapositive;
      return m.attempted >= 8 && m.correct / m.attempted >= 0.9;
    }
  },
  {
    id: "chain_reaction",
    name: "Chain Reaction",
    icon: "⛓️",
    desc: "Get 5 Chaining questions correct in a row.",
    check: (s) => s.moduleStats.chaining.bestStreak >= 5
  },
  {
    id: "fallacy_finder",
    name: "Fallacy Finder",
    icon: "🚩",
    desc: "100% accuracy in Fallacy Spotting (8+ answered).",
    check: (s) => {
      const m = s.moduleStats.fallacy;
      return m.attempted >= 8 && m.correct === m.attempted;
    }
  },
  {
    id: "dedicated",
    name: "Dedicated",
    icon: "🔥",
    desc: "Practice 3 days in a row.",
    check: (s) => s.streak >= 3
  },
  {
    id: "century_club",
    name: "Century Club",
    icon: "💯",
    desc: "Reach 300 total XP.",
    check: (s) => s.xp >= 300
  },
  {
    id: "sharp_shooter",
    name: "Sharpshooter",
    icon: "🎯",
    desc: "Hit a 10-question combo streak.",
    check: (s) => s.bestComboEver >= 10
  }
];

/* ----------------------------- STATE ----------------------------- */

const STORAGE_KEY = "lsatFormalLogicState_v1";

function defaultState() {
  const moduleStats = {};
  Object.keys(QUESTION_BANK).forEach((k) => {
    moduleStats[k] = { attempted: 0, correct: 0, streak: 0, bestStreak: 0 };
  });
  return {
    xp: 0,
    totalAnswered: 0,
    totalCorrect: 0,
    combo: 0,
    bestComboEver: 0,
    streak: 0,
    lastPracticeDate: null,
    badges: [],
    moduleStats
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    const fresh = defaultState();
    return Object.assign(fresh, parsed, {
      moduleStats: Object.assign(fresh.moduleStats, parsed.moduleStats || {})
    });
  } catch (e) {
    return defaultState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

let state = loadState();

/* ----------------------------- DAILY STREAK ----------------------------- */

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function registerDailyPractice() {
  const today = todayStr();
  if (state.lastPracticeDate === today) return;
  if (state.lastPracticeDate) {
    const last = new Date(state.lastPracticeDate);
    const diffDays = Math.round((new Date(today) - last) / 86400000);
    state.streak = diffDays === 1 ? state.streak + 1 : 1;
  } else {
    state.streak = 1;
  }
  state.lastPracticeDate = today;
}

/* ----------------------------- APP / DOM ----------------------------- */

const els = {};
let currentModule = null;
let currentQueue = [];
let currentIndex = 0;
let answered = false;

function qs(sel) { return document.querySelector(sel); }
function qsa(sel) { return Array.from(document.querySelectorAll(sel)); }

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function init() {
  els.app = qs("#app");
  renderHome();
  updateHeaderStats();
}

/* ---- Header / stats ---- */

function updateHeaderStats() {
  const level = Math.floor(state.xp / XP_PER_LEVEL) + 1;
  const xpIntoLevel = state.xp % XP_PER_LEVEL;
  const pct = Math.min(100, Math.round((xpIntoLevel / XP_PER_LEVEL) * 100));

  qs("#level-badge").textContent = "Lv " + level;
  qs("#xp-fill").style.width = pct + "%";
  qs("#xp-label").textContent = xpIntoLevel + " / " + XP_PER_LEVEL + " XP";
  qs("#streak-count").textContent = state.streak;
  qs("#combo-count").textContent = state.combo;

  const overallAcc = state.totalAnswered
    ? Math.round((state.totalCorrect / state.totalAnswered) * 100)
    : 0;
  qs("#accuracy-count").textContent = overallAcc + "%";
}

/* ---- Home screen ---- */

function renderHome() {
  currentModule = null;
  const moduleCards = Object.keys(QUESTION_BANK).map((key) => {
    const meta = MODULE_META[key];
    const stats = state.moduleStats[key];
    const acc = stats.attempted ? Math.round((stats.correct / stats.attempted) * 100) : null;
    return `
      <button class="module-card" data-module="${key}">
        <div class="module-icon">${meta.icon}</div>
        <div class="module-info">
          <div class="module-title">${meta.title}</div>
          <div class="module-tagline">${meta.tagline}</div>
          <div class="module-progress-row">
            <span>${stats.attempted} answered</span>
            ${acc !== null ? `<span class="module-acc">${acc}% acc</span>` : `<span class="module-acc muted">no data yet</span>`}
          </div>
        </div>
        <div class="module-arrow">›</div>
      </button>
    `;
  }).join("");

  const badgeRow = BADGES.map((b) => {
    const earned = state.badges.includes(b.id);
    return `<div class="badge ${earned ? "earned" : "locked"}" title="${b.desc}">
      <span class="badge-icon">${b.icon}</span>
      <span class="badge-name">${b.name}</span>
    </div>`;
  }).join("");

  els.app.innerHTML = `
    <section class="home">
      <h1>Formal Logic Trainer</h1>
      <p class="subtitle">Master LSAT conditional reasoning: translation, contrapositives, chaining, and fallacy-spotting.</p>
      <div class="module-grid">${moduleCards}</div>
      <h2 class="badges-heading">Badges</h2>
      <div class="badge-row">${badgeRow}</div>
    </section>
  `;

  qsa(".module-card").forEach((btn) => {
    btn.addEventListener("click", () => startModule(btn.dataset.module));
  });
}

/* ---- Module / question flow ---- */

function startModule(key) {
  currentModule = key;
  currentQueue = shuffle(QUESTION_BANK[key]);
  currentIndex = 0;
  renderQuestion();
}

function renderQuestion() {
  answered = false;
  const meta = MODULE_META[currentModule];
  const total = currentQueue.length;
  const q = currentQueue[currentIndex];

  const choiceButtons = q.choices.map((choice, i) => `
    <button class="choice-btn" data-index="${i}">${choice}</button>
  `).join("");

  els.app.innerHTML = `
    <section class="question-screen">
      <div class="question-top">
        <button class="back-btn" id="back-home">‹ Modules</button>
        <div class="question-progress">${meta.icon} ${meta.title} — Q${currentIndex + 1}/${total}</div>
        <div class="difficulty-tag diff-${q.difficulty}">${q.difficulty}</div>
      </div>
      <div class="question-card">
        <p class="question-prompt">${q.prompt}</p>
        <div class="choices">${choiceButtons}</div>
        <div class="feedback" id="feedback"></div>
        <button class="next-btn" id="next-btn" style="display:none;">Next ›</button>
      </div>
    </section>
  `;

  qs("#back-home").addEventListener("click", renderHome);
  qsa(".choice-btn").forEach((btn) => {
    btn.addEventListener("click", () => handleAnswer(Number(btn.dataset.index)));
  });
  qs("#next-btn").addEventListener("click", nextQuestion);
}

function handleAnswer(choiceIndex) {
  if (answered) return;
  answered = true;
  registerDailyPractice();

  const q = currentQueue[currentIndex];
  const isCorrect = choiceIndex === q.correct;
  const stats = state.moduleStats[currentModule];

  stats.attempted++;
  state.totalAnswered++;

  qsa(".choice-btn").forEach((btn, i) => {
    btn.classList.add("disabled");
    if (i === q.correct) btn.classList.add("correct");
    if (i === choiceIndex && !isCorrect) btn.classList.add("incorrect");
  });

  const feedback = qs("#feedback");

  if (isCorrect) {
    stats.correct++;
    stats.streak++;
    stats.bestStreak = Math.max(stats.bestStreak, stats.streak);
    state.totalCorrect++;
    state.combo++;
    state.bestComboEver = Math.max(state.bestComboEver, state.combo);

    const gained = XP_PER_CORRECT + Math.max(0, state.combo - 1) * XP_PER_COMBO_STEP;
    const prevLevel = Math.floor(state.xp / XP_PER_LEVEL);
    state.xp += gained;
    const newLevel = Math.floor(state.xp / XP_PER_LEVEL);

    feedback.className = "feedback feedback-correct";
    feedback.innerHTML = `<strong>Correct!</strong> +${gained} XP (combo x${state.combo}) — ${q.explanation}`;

    if (newLevel > prevLevel) {
      feedback.innerHTML += `<div class="level-up">🎉 Level up! You're now Lv ${newLevel + 1}.</div>`;
    }
  } else {
    stats.streak = 0;
    state.combo = 0;
    feedback.className = "feedback feedback-incorrect";
    feedback.innerHTML = `<strong>Not quite.</strong> ${q.explanation}`;
  }

  checkBadges();
  saveState();
  updateHeaderStats();
  qs("#next-btn").style.display = "inline-block";
}

function nextQuestion() {
  currentIndex++;
  if (currentIndex >= currentQueue.length) {
    renderModuleComplete();
  } else {
    renderQuestion();
  }
}

function renderModuleComplete() {
  const stats = state.moduleStats[currentModule];
  const meta = MODULE_META[currentModule];
  const acc = stats.attempted ? Math.round((stats.correct / stats.attempted) * 100) : 0;

  els.app.innerHTML = `
    <section class="complete-screen">
      <h2>${meta.icon} ${meta.title} complete!</h2>
      <p class="complete-stat">Lifetime accuracy in this module: <strong>${acc}%</strong> (${stats.correct}/${stats.attempted})</p>
      <div class="complete-actions">
        <button class="primary-btn" id="retry-btn">Practice again</button>
        <button class="secondary-btn" id="home-btn">Back to modules</button>
      </div>
    </section>
  `;

  qs("#retry-btn").addEventListener("click", () => startModule(currentModule));
  qs("#home-btn").addEventListener("click", renderHome);
}

function checkBadges() {
  BADGES.forEach((b) => {
    if (!state.badges.includes(b.id) && b.check(state)) {
      state.badges.push(b.id);
    }
  });
}

document.addEventListener("DOMContentLoaded", init);
