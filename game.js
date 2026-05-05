// ===== PRE-ALGEBRA QUEST - GAME ENGINE (Website Edition) =====
// Save/load now uses Auth module (per-user, not per-slot)

// ---- CURRENT USER (set on init) ----
let currentUser = null;

// ---- TIMED CHALLENGE STATE ----
let timerInterval = null;
let timerSeconds = 0;

// ---- QUESTION TYPES ----
// 'mc'   = multiple choice (default)
// 'fitb' = fill-in-the-blank
// 'timed'= timed multiple choice (30s per question)

// ---- STATE ----
let state = {
  slot: 1,
  hero: {
    name: 'Hero', class: 'warrior', level: 1,
    xp: 0, xpToNext: 100,
    hp: 100, maxHp: 100,
    mp: 50, maxMp: 50,
    attack: 25,
    battlesWon: 0,
    streak: 0,        // current correct-answer streak
    bestStreak: 0
  },
  progress: {},       // { "chapterId-sectionId": "completed" | "1star" | "2star" | "3star" }
  stars: {},          // { "chapterId-sectionId": 1|2|3 }
  scores: {},         // { "chapterId-sectionId": number (0-110) }
  currentChapter: null,
  currentSection: null,
  battle: null
};

let selectedClass = 'warrior'; // kept for compatibility — not used in website mode

const CLASS_STATS = {
  warrior: {
    maxHp: 120, maxMp: 30, attack: 30, sprite: '⚔️', hintCost: 15,
    abilities: ['Iron Will: +10 HP per level', 'Power Strike: +5 bonus damage on streaks', 'Endure: Survive one hit at 1 HP (once per battle)']
  },
  mage: {
    maxHp: 80, maxMp: 60, attack: 20, sprite: '🔮', hintCost: 8,
    abilities: ['Arcane Mind: +5 MP per level', 'Cheap Hints: Only 8 MP per hint', 'Mana Surge: Regain 5 MP on correct answers']
  },
  rogue: {
    maxHp: 100, maxMp: 40, attack: 25, sprite: '🗡️', hintCost: 12, dodgeChance: 0.20,
    abilities: ['Evasion: 20% dodge chance on wrong answers', 'Combo: Streak bonus damage ×1.5', 'Shadow Step: Flee battles without HP loss']
  }
};

// ---- INIT ----
window.onload = () => {
  // Register PWA service worker
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  // Require login — redirects to login.html if not authenticated
  currentUser = Auth.requireLogin();
  if (!currentUser) return;

  // Load character
  const char = Auth.getCharacter(currentUser.username);
  if (!char) {
    window.location.href = 'create-character.html';
    return;
  }

  // Load saved progress
  const saved = Auth.loadProgress(currentUser.username);

  // Merge character into state
  state.hero = { ...char };
  state.progress = (saved && saved.progress) ? saved.progress : {};
  state.stars    = (saved && saved.stars)    ? saved.stars    : {};
  state.scores   = (saved && saved.scores)   ? saved.scores   : {};

  // Show username in nav
  document.getElementById('nav-username').textContent = '👤 ' + currentUser.username;

  // Sound toggle in nav
  renderSoundToggle();

  renderWorldMap();
  showScreen('screen-map');
};

// ---- MODAL ----
function confirmFleebattle() {
  document.getElementById('modal-flee').style.display = 'flex';
}
function closeModal() {
  document.getElementById('modal-flee').style.display = 'none';
}
function fleeBattle() {
  closeModal();
  clearTimer();
  // Rogues flee for free; others lose 20% HP
  if (state.hero.class !== 'rogue') {
    state.hero.hp = Math.max(1, state.hero.hp - Math.floor(state.hero.maxHp * 0.2));
  }
  state.hero.streak = 0;
  saveGame();
  openChapter(state.currentChapter);
}

// ---- SCREEN MANAGEMENT ----
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  try { Sounds.transition(); } catch(e) {}
}

// ---- SOUND TOGGLE ----
function renderSoundToggle() {
  const nav = document.querySelector('.nav-right');
  if (!nav || document.getElementById('sound-toggle')) return;
  const btn = document.createElement('button');
  btn.className = 'btn-small';
  btn.id = 'sound-toggle';
  btn.onclick = () => {
    Sounds.setEnabled(!Sounds.isEnabled());
    btn.textContent = Sounds.isEnabled() ? '🔊' : '🔇';
    Sounds.click();
  };
  btn.textContent = Sounds.isEnabled() ? '🔊' : '🔇';
  nav.insertBefore(btn, nav.firstChild);
}

// ---- SAVE ----
function saveGame() {
  if (!currentUser) return;
  Auth.saveCharacter(currentUser.username, state.hero);
  Auth.saveProgress(currentUser.username, {
    progress: state.progress,
    stars: state.stars,
    scores: state.scores || {}
  });
}

// ---- LOGOUT ----
function handleLogout() {
  saveGame();
  Auth.logout();
  window.location.href = 'login.html';
}

// ---- DELETE CHARACTER ----
function confirmDeleteCharacter() {
  document.getElementById('modal-delete-char').style.display = 'flex';
}
function deleteCharacterConfirmed() {
  Auth.deleteCharacter(currentUser.username);
  window.location.href = 'create-character.html';
}

// ---- SCORE SYSTEM ----
// scores stored as: state.scores["chapterId-sectionId"] = number
// Chapter score = sum of all section scores in that chapter

function getScore(chId, secId) {
  if (!state.scores) state.scores = {};
  return state.scores[`${chId}-${secId}`] || 0;
}

function setScore(chId, secId, score) {
  if (!state.scores) state.scores = {};
  state.scores[`${chId}-${secId}`] = score;
}

function getChapterScore(ch) {
  return ch.sections.reduce((sum, s) => sum + getScore(ch.id, s.id), 0);
}

function getTotalScore() {
  return GAME_DATA.chapters.reduce((sum, ch) => sum + getChapterScore(ch), 0);
}

// Check if all regular sections in a chapter were completed with 100% accuracy
function allSectionsPerfectBeforeQuiz(ch) {
  const regularSections = ch.sections.filter(s => s.type === 'section');
  return regularSections.every(s => {
    const key = `${ch.id}-${s.id}`;
    return state.progress[key] === 'completed' && getScore(ch.id, s.id) >= 100;
  });
}

// Check if all sections before the test (including quiz) were perfect
function allSectionsPerfectBeforeTest(ch) {
  const nonTestSections = ch.sections.filter(s => s.type !== 'test');
  return nonTestSections.every(s => {
    const key = `${ch.id}-${s.id}`;
    return state.progress[key] === 'completed' && getScore(ch.id, s.id) >= 100;
  });
}

function showScorePopup(text, color = '#ffd700') {
  const el = document.getElementById('score-popup');
  if (!el) return;
  el.textContent = text;
  el.style.color = color;
  el.style.display = 'block';
  el.style.opacity = '1';
  el.style.transform = 'translateY(0)';
  // Animate up and fade
  setTimeout(() => {
    el.style.transition = 'opacity 0.8s, transform 0.8s';
    el.style.opacity = '0';
    el.style.transform = 'translateY(-60px)';
  }, 800);
  setTimeout(() => {
    el.style.display = 'none';
    el.style.transition = '';
    el.style.transform = 'translateY(0)';
  }, 1700);
}

// ---- MAP HELPERS ----
function getSectionProgressObj(ch) {
  const total = ch.sections.length;
  const done = ch.sections.filter(s => state.progress[`${ch.id}-${s.id}`] === 'completed').length;
  return { total, done, pct: total ? Math.round((done / total) * 100) : 0 };
}

function isChapterUnlocked(chapterId) {
  if (chapterId === 1) return true;
  const prev = GAME_DATA.chapters.find(c => c.id === chapterId - 1);
  if (!prev) return false;
  return isChapterCompleted(prev.id);
}

function isChapterCompleted(chapterId) {
  const ch = GAME_DATA.chapters.find(c => c.id === chapterId);
  if (!ch) return false;
  return ch.sections.every(s => state.progress[`${chapterId}-${s.id}`] === 'completed');
}

// ---- WORLD MAP (visual path) ----
function renderWorldMap() {
  updateHUD();
  const path = document.getElementById('world-map-path');
  path.innerHTML = '';

  // Build a winding path of chapter nodes
  GAME_DATA.chapters.forEach((ch, idx) => {
    const unlocked = idx === 0 || isChapterUnlocked(ch.id);
    const completed = isChapterCompleted(ch.id);
    const progress = getSectionProgressObj(ch);
    const chScore = getChapterScore(ch);

    // Connector line between nodes (except first)
    if (idx > 0) {
      const connector = document.createElement('div');
      connector.className = `wm-connector${unlocked ? ' wm-connector-active' : ''}`;
      // Alternate left/right zigzag
      connector.classList.add(idx % 2 === 0 ? 'wm-conn-right' : 'wm-conn-left');
      path.appendChild(connector);
    }

    // Chapter node row (alternates left/right)
    const row = document.createElement('div');
    row.className = `wm-row ${idx % 2 === 0 ? 'wm-row-left' : 'wm-row-right'}`;

    const node = document.createElement('div');
    node.className = `wm-node${!unlocked ? ' wm-locked' : ''}${completed ? ' wm-completed' : ''}`;

    // Terrain/biome color per chapter
    const biomes = [
      '#1a3a1a','#1a1a3e','#3a1a00','#1a2a3a',
      '#2a1a3a','#3a2a00','#003a2a','#2a0a0a',
      '#0a2a3a','#1a0a2a','#2a3a0a','#3a0a2a'
    ];
    node.style.background = unlocked
      ? `radial-gradient(circle at 40% 40%, ${biomes[idx % biomes.length]}, #0d0d1a)`
      : 'radial-gradient(circle at 40% 40%, #111, #0d0d1a)';

    const lockIcon = !unlocked ? '🔒' : completed ? '✅' : '';
    const scoreHtml = (unlocked && chScore > 0)
      ? `<div class="wm-score">🏅 ${chScore} pts</div>` : '';

    node.innerHTML = `
      <div class="wm-node-lock">${lockIcon}</div>
      <div class="wm-node-icon">${ch.icon}</div>
      <div class="wm-node-num">Ch.${ch.id}</div>
      <div class="wm-node-title">${ch.title}</div>
      <div class="wm-progress-bar-bg">
        <div class="wm-progress-bar-fill" style="width:${progress.pct}%"></div>
      </div>
      <div class="wm-node-sub">${progress.done}/${progress.total}</div>
      ${scoreHtml}
    `;

    if (unlocked) {
      node.onclick = () => { Sounds.click(); openChapter(ch); };
    }

    row.appendChild(node);
    path.appendChild(row);
  });
}

// ---- CHAPTER MAP (visual node path) ----
function openChapter(ch) {
  state.currentChapter = ch;

  // Banner
  document.getElementById('chapter-banner-icon').textContent = ch.icon;
  document.getElementById('chapter-title').textContent = `Chapter ${ch.id}: ${ch.title}`;
  document.getElementById('chapter-desc').textContent = ch.description;
  document.getElementById('chapter-score-val').textContent = getChapterScore(ch);

  updateSectionHUD();
  renderChapterNodePath(ch);
  showScreen('screen-section');
}

function renderChapterNodePath(ch) {
  const path = document.getElementById('chapter-node-path');
  path.innerHTML = '';

  ch.sections.forEach((sec, idx) => {
    const unlocked = idx === 0 || isSectionUnlocked(ch, idx);
    const completed = state.progress[`${ch.id}-${sec.id}`] === 'completed';
    const starCount = (state.stars && state.stars[`${ch.id}-${sec.id}`]) || 0;
    const score = getScore(ch.id, sec.id);

    // Connector
    if (idx > 0) {
      const conn = document.createElement('div');
      conn.className = `cn-connector${unlocked ? ' cn-conn-active' : ''}`;
      conn.classList.add(idx % 2 === 0 ? 'cn-conn-right' : 'cn-conn-left');
      path.appendChild(conn);
    }

    // Node row
    const row = document.createElement('div');
    row.className = `cn-row ${idx % 2 === 0 ? 'cn-row-left' : 'cn-row-right'}`;

    const node = document.createElement('div');
    const isBoss = sec.type === 'test';
    const isQuiz = sec.type === 'quiz';

    node.className = `cn-node
      ${!unlocked ? 'cn-locked' : ''}
      ${completed ? 'cn-completed' : ''}
      ${isBoss ? 'cn-boss' : ''}
      ${isQuiz ? 'cn-quiz' : ''}
      ${unlocked && !completed ? 'cn-available' : ''}
    `.trim().replace(/\s+/g, ' ');

    const typeIcon = isBoss ? '🐉' : isQuiz ? '👾' : '⚔️';
    const lockIcon = !unlocked ? '🔒' : '';
    const starsHtml = completed
      ? `<div class="cn-stars">${'⭐'.repeat(starCount)}${'☆'.repeat(3 - starCount)}</div>` : '';
    const scoreHtml = completed && (isQuiz || isBoss)
      ? `<div class="cn-score-badge">🏅 ${score}</div>` : '';
    const typeLabel = isBoss ? 'BOSS' : isQuiz ? 'QUIZ' : `${idx + 1}`;

    node.innerHTML = `
      <div class="cn-node-lock">${lockIcon}</div>
      <div class="cn-node-type-label">${typeLabel}</div>
      <div class="cn-node-icon">${typeIcon}</div>
      <div class="cn-node-name">${sec.title}</div>
      ${starsHtml}
      ${scoreHtml}
      ${unlocked && !completed ? `<div class="cn-enemy-preview">${sec.enemySprite} ${sec.enemyName}</div>` : ''}
    `;

    if (unlocked) {
      node.onclick = () => { Sounds.click(); startBattle(ch, sec); };
    }

    row.appendChild(node);
    path.appendChild(row);
  });
}

function updateSectionHUD() {
  const h = state.hero;
  const hud = document.getElementById('section-hud');
  hud.innerHTML = `
    <span style="color:#ffd700">${h.name}</span>
    <span>Lv.${h.level}</span>
    <span>❤️ ${h.hp}/${h.maxHp}</span>
    <span>💙 ${h.mp}/${h.maxMp}</span>
  `;
  // XP bar
  const pct = Math.min(100, Math.round((h.xp / h.xpToNext) * 100));
  const fill = document.getElementById('sec-xp-fill');
  const label = document.getElementById('sec-xp-label');
  const lvlLabel = document.getElementById('sec-level-label');
  if (fill) fill.style.width = `${pct}%`;
  if (label) label.textContent = `⭐ XP: ${h.xp} / ${h.xpToNext}`;
  if (lvlLabel) lvlLabel.textContent = `Level ${h.level}`;
}

function isSectionUnlocked(ch, idx) {
  if (idx === 0) return true;
  const prev = ch.sections[idx - 1];
  return state.progress[`${ch.id}-${prev.id}`] === 'completed';
}

// ---- BATTLE ----
function startBattle(ch, sec) {
  state.currentChapter = ch;
  state.currentSection = sec;

  // Restore some HP before battle (not full heal)
  state.hero.hp = Math.min(state.hero.maxHp, state.hero.hp + Math.floor(state.hero.maxHp * 0.2));
  state.hero.mp = state.hero.maxMp;
  state.hero.streak = 0;

  // Warrior endure ability — reset once-per-battle flag
  state.battle = {
    enemyHp: sec.enemyHp,
    enemyMaxHp: sec.enemyHp,
    questionIndex: 0,
    questions: shuffleArray([...sec.questions]),
    hintUsed: false,
    answered: false,
    correctCount: 0,
    wrongCount: 0,
    warriorEndureUsed: false
  };

  // Setup UI
  document.getElementById('enemy-name-display').textContent = sec.enemyName;
  document.getElementById('enemy-sprite').textContent = sec.enemySprite;
  document.getElementById('player-battle-name').textContent = state.hero.name;
  document.getElementById('player-sprite').textContent = CLASS_STATS[state.hero.class].sprite;
  document.getElementById('battle-chapter-label').textContent =
    `${ch.icon} Ch.${ch.id} › ${sec.title}`;

  updateBattleHPBars();
  clearBattleLog();

  // Dramatic intro based on type
  if (sec.type === 'test') {
    addLog(`🐉 BOSS BATTLE! ${sec.enemyName} roars with fury!`, 'log-boss');
    addLog(`💀 Defeat it to prove your mastery of Chapter ${ch.id}!`, 'log-boss');
    Sounds.bossIntro();
  } else if (sec.type === 'quiz') {
    addLog(`👾 Mini-Boss ${sec.enemyName} blocks your path!`, 'log-boss');
    addLog(`⚡ Answer carefully — this one hits hard!`, 'log-info');
    Sounds.bossIntro();
  } else {
    addLog(`⚔️ ${sec.enemyName} appears!`, 'log-info');
    addLog(`📚 Topic: ${sec.topic}`, 'log-info');
    Sounds.transition();
  }

  document.getElementById('battle-result').style.display = 'none';
  document.getElementById('question-area').style.display = 'block';
  document.getElementById('streak-display').style.display = 'none';

  updateHintButton();
  loadQuestion();
  showScreen('screen-battle');
}

function loadQuestion() {
  const b = state.battle;
  if (b.questionIndex >= b.questions.length) {
    b.questions = shuffleArray([...state.currentSection.questions]);
    b.questionIndex = 0;
  }

  const q = b.questions[b.questionIndex];
  b.hintUsed = false;
  b.answered = false;

  const total = state.currentSection.questions.length;
  const current = (b.questionIndex % total) + 1;

  document.getElementById('question-topic').textContent = `📚 ${state.currentSection.topic}`;
  document.getElementById('question-counter').textContent = `Q ${current}/${total}`;
  document.getElementById('question-text').textContent = q.q;
  document.getElementById('hint-area').style.display = 'none';
  document.getElementById('hint-area').textContent = '';
  document.getElementById('answer-explanation').style.display = 'none';

  // Decide question type: every 4th question in a quiz/test is fill-in-the-blank
  // Every 3rd question in a test is timed (30s)
  const isFITB = (state.currentSection.type !== 'section') && (b.questionIndex % 4 === 3);
  const isTimed = (state.currentSection.type === 'test') && (b.questionIndex % 3 === 2) && !isFITB;

  b.questionType = isFITB ? 'fitb' : isTimed ? 'timed' : 'mc';

  const choicesDiv = document.getElementById('answer-choices');
  choicesDiv.innerHTML = '';

  if (isFITB) {
    // Fill-in-the-blank
    const correctAnswer = q.choices[q.answer];
    choicesDiv.innerHTML = `
      <div class="fitb-wrap">
        <div class="fitb-label">✏️ Type your answer:</div>
        <div class="fitb-input-row">
          <input type="text" id="fitb-input" class="fitb-input"
                 placeholder="Enter answer..."
                 onkeydown="if(event.key==='Enter') submitFITB()" />
          <button class="btn-primary" onclick="submitFITB()">Submit</button>
        </div>
        <div class="fitb-hint-text">Hint: The answer is one of: ${q.choices.join(', ')}</div>
      </div>`;
    setTimeout(() => {
      const inp = document.getElementById('fitb-input');
      if (inp) inp.focus();
    }, 100);
  } else {
    // Multiple choice (normal or timed)
    q.choices.forEach((choice, i) => {
      const btn = document.createElement('button');
      btn.className = 'choice-btn';
      btn.innerHTML = `<span class="choice-letter">${['A','B','C','D'][i]}</span> ${choice}`;
      btn.onclick = () => answerQuestion(i);
      choicesDiv.appendChild(btn);
    });
  }

  // Timer for timed questions
  clearTimer();
  if (isTimed) {
    startTimer(30);
  }

  // Show/hide timed indicator
  const timerEl = document.getElementById('question-timer');
  if (timerEl) timerEl.style.display = isTimed ? 'flex' : 'none';

  updateHintButton();
  document.getElementById('btn-skip').disabled = false;
}

// ---- FILL-IN-THE-BLANK ----
function submitFITB() {
  const b = state.battle;
  if (b.answered) return;

  const input = document.getElementById('fitb-input');
  if (!input) return;
  const userAnswer = input.value.trim().toLowerCase();
  const q = b.questions[b.questionIndex];
  const correctAnswer = q.choices[q.answer].toLowerCase();

  // Accept if it matches or is close (within 1 char for typos)
  const isCorrect = userAnswer === correctAnswer ||
    levenshtein(userAnswer, correctAnswer) <= 1;

  // Disable input
  input.disabled = true;
  document.querySelector('.fitb-wrap button').disabled = true;

  // Highlight
  input.style.borderColor = isCorrect ? '#44ff88' : '#ff4444';
  input.style.background = isCorrect ? '#003a1a' : '#3a0000';

  answerQuestionResult(isCorrect, q);
}

function levenshtein(a, b) {
  const m = a.length, n = b.length;
  const dp = Array.from({length: m+1}, (_, i) => Array.from({length: n+1}, (_, j) => i === 0 ? j : j === 0 ? i : 0));
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++)
      dp[i][j] = a[i-1] === b[j-1] ? dp[i-1][j-1] : 1 + Math.min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]);
  return dp[m][n];
}

// ---- TIMER ----
function startTimer(seconds) {
  timerSeconds = seconds;
  updateTimerDisplay();

  timerInterval = setInterval(() => {
    timerSeconds--;
    updateTimerDisplay();

    if (timerSeconds <= 5) Sounds.urgentTick();
    else if (timerSeconds % 10 === 0) Sounds.tick();

    if (timerSeconds <= 0) {
      clearTimer();
      // Time's up — auto-wrong
      const b = state.battle;
      if (!b.answered) {
        b.answered = true;
        const q = b.questions[b.questionIndex];
        document.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);
        document.querySelectorAll('.choice-btn')[q.answer].classList.add('correct');
        addLog(`⏰ Time's up! ${state.currentSection.enemyName} attacks!`, 'log-wrong');
        answerQuestionResult(false, q);
      }
    }
  }, 1000);
}

function clearTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  const el = document.getElementById('timer-bar-fill');
  if (el) el.style.width = '100%';
  const txt = document.getElementById('timer-text');
  if (txt) txt.textContent = '';
}

function updateTimerDisplay() {
  const el = document.getElementById('timer-bar-fill');
  const txt = document.getElementById('timer-text');
  if (el) {
    const pct = (timerSeconds / 30) * 100;
    el.style.width = `${pct}%`;
    el.style.background = timerSeconds > 10
      ? 'linear-gradient(90deg,#44ff88,#44ffcc)'
      : timerSeconds > 5
      ? 'linear-gradient(90deg,#ffcc44,#ffaa00)'
      : 'linear-gradient(90deg,#ff4444,#ff8844)';
  }
  if (txt) txt.textContent = `⏱ ${timerSeconds}s`;
}

function answerQuestion(choiceIndex) {
  const b = state.battle;
  if (b.answered) return;
  b.answered = true;
  clearTimer();

  const q = b.questions[b.questionIndex];
  const buttons = document.querySelectorAll('.choice-btn');
  buttons.forEach(btn => btn.disabled = true);
  if (buttons[q.answer]) buttons[q.answer].classList.add('correct');
  if (buttons[choiceIndex]) buttons[choiceIndex].classList.add(choiceIndex === q.answer ? 'correct' : 'wrong');

  answerQuestionResult(choiceIndex === q.answer, q);
}

function answerQuestionResult(isCorrect, q) {
  const b = state.battle;

  if (isCorrect) {
    // ── CORRECT ──
    b.correctCount++;
    state.hero.streak++;
    if (state.hero.streak > state.hero.bestStreak) state.hero.bestStreak = state.hero.streak;
    Sounds.correct();

    // Mage: regain MP on correct
    if (state.hero.class === 'mage') {
      state.hero.mp = Math.min(state.hero.maxMp, state.hero.mp + 5);
    }

    // Damage calculation with streak bonus
    let dmg = q.damage + Math.floor(state.hero.level * 2);
    let streakBonus = 0;
    if (state.hero.streak >= 3) {
      const multiplier = state.hero.class === 'rogue' ? 1.5 : 1.25;
      streakBonus = Math.floor(dmg * (multiplier - 1));
      dmg = Math.floor(dmg * multiplier);
      if (state.hero.streak === 3) Sounds.streak();
    }
    if (state.hero.class === 'warrior' && state.hero.streak >= 2) {
      dmg += 5; streakBonus += 5;
    }

    b.enemyHp = Math.max(0, b.enemyHp - dmg);

    let logMsg = `✅ Correct! You deal ${dmg} damage!`;
    if (streakBonus > 0) logMsg += ` (🔥 +${streakBonus} streak bonus!)`;
    addLog(logMsg, 'log-correct');
    animateSprite('enemy-sprite', 'shake');
    updateBattleHPBars();
    updateStreakDisplay();
    showExplanation(q, true);

    if (b.enemyHp <= 0) {
      setTimeout(battleVictory, 1400);
      return;
    }
  } else {
    // ── WRONG ──
    b.wrongCount++;
    state.hero.streak = 0;
    updateStreakDisplay();
    Sounds.wrong();

    const baseDmg = state.currentSection.enemyAttack;
    const dodged = CLASS_STATS[state.hero.class].dodgeChance &&
                   Math.random() < CLASS_STATS[state.hero.class].dodgeChance;

    if (dodged) {
      addLog(`❌ Wrong! But you dodged the attack! (Evasion)`, 'log-wrong');
    } else {
      let actualDmg = baseDmg;
      if (state.hero.class === 'warrior' && !b.warriorEndureUsed &&
          state.hero.hp - baseDmg <= 0 && state.hero.hp > 1) {
        actualDmg = state.hero.hp - 1;
        b.warriorEndureUsed = true;
        addLog(`❌ Wrong! Iron Will activates — you survive at 1 HP!`, 'log-wrong');
      } else {
        addLog(`❌ Wrong! ${state.currentSection.enemyName} deals ${baseDmg} damage!`, 'log-wrong');
      }
      state.hero.hp = Math.max(0, state.hero.hp - actualDmg);
      animateSprite('player-sprite', 'shake');
      Sounds.damage();
    }

    updateBattleHPBars();
    showExplanation(q, false);

    if (state.hero.hp <= 0) {
      setTimeout(battleDefeat, 1400);
      return;
    }
  }

  b.questionIndex++;
  setTimeout(loadQuestion, 1600);
}

function showExplanation(q, wasCorrect) {
  const el = document.getElementById('answer-explanation');
  const correct = q.choices[q.answer];
  el.innerHTML = wasCorrect
    ? `<span class="expl-correct">✅ Correct!</span> The answer is <strong>${correct}</strong>. ${q.hint}`
    : `<span class="expl-wrong">❌ The correct answer was:</span> <strong>${correct}</strong>. ${q.hint}`;
  el.style.display = 'block';
}

function updateStreakDisplay() {
  const streak = state.hero.streak;
  const el = document.getElementById('streak-display');
  if (streak >= 2) {
    el.style.display = 'block';
    document.getElementById('streak-count').textContent = `🔥 ${streak}`;
    el.classList.remove('streak-pop');
    void el.offsetWidth;
    el.classList.add('streak-pop');
  } else {
    el.style.display = 'none';
  }
}

function updateHintButton() {
  const cost = CLASS_STATS[state.hero.class].hintCost || 10;
  const btn = document.getElementById('btn-hint');
  btn.textContent = `💡 Hint (${cost} MP)`;
  btn.disabled = state.hero.mp < cost;
}

function useHint() {
  const b = state.battle;
  const cost = CLASS_STATS[state.hero.class].hintCost || 10;
  if (state.hero.mp < cost || b.hintUsed || b.answered) return;

  state.hero.mp -= cost;
  b.hintUsed = true;
  updateBattleHPBars();
  updateHintButton();
  Sounds.hint();

  const q = b.questions[b.questionIndex];
  const hintArea = document.getElementById('hint-area');
  hintArea.textContent = `💡 Hint: ${q.hint}`;
  hintArea.style.display = 'block';
}

function skipQuestion() {
  const b = state.battle;
  if (b.answered) return;
  b.answered = true;
  clearTimer();

  state.hero.streak = 0;
  updateStreakDisplay();

  const dmg = Math.floor(state.currentSection.enemyAttack * 1.5);
  state.hero.hp = Math.max(0, state.hero.hp - dmg);
  addLog(`⏭️ Skipped! ${state.currentSection.enemyName} deals ${dmg} damage!`, 'log-wrong');
  animateSprite('player-sprite', 'shake');
  updateBattleHPBars();

  // Show the correct answer when skipping
  const q = b.questions[b.questionIndex];
  showExplanation(q, false);

  if (state.hero.hp <= 0) {
    setTimeout(battleDefeat, 1400);
    return;
  }

  b.questionIndex++;
  setTimeout(loadQuestion, 1600);
}

// ---- BATTLE OUTCOMES ----
function battleVictory() {
  const sec = state.currentSection;
  const ch = state.currentChapter;
  const b = state.battle;

  // Mark completed
  state.progress[`${ch.id}-${sec.id}`] = 'completed';
  state.hero.battlesWon = (state.hero.battlesWon || 0) + 1;

  // ── SCORE CALCULATION ──────────────────────────────────────────────────
  const total = b.correctCount + b.wrongCount;
  const accuracy = total > 0 ? Math.round((b.correctCount / total) * 100) : 100;

  // Base score for quiz/test = accuracy (0–100)
  // Regular sections get a flat 100 if completed (no score shown)
  let earnedScore = 0;
  let bonusScore = 0;
  let bonusReason = '';

  if (sec.type === 'quiz' || sec.type === 'test') {
    earnedScore = accuracy; // 0–100 based on accuracy

    // +10 bonus: all previous sections were perfect (100%) before this boss
    if (sec.type === 'quiz' && allSectionsPerfectBeforeQuiz(ch)) {
      bonusScore = 10;
      bonusReason = '🌟 Perfect Sections Bonus!';
    }
    if (sec.type === 'test' && allSectionsPerfectBeforeTest(ch)) {
      bonusScore = 10;
      bonusReason = '🌟 Perfect Chapter Bonus!';
    }

    const finalScore = earnedScore + bonusScore;
    // Only keep best score
    const prevScore = getScore(ch.id, sec.id);
    if (finalScore > prevScore) {
      setScore(ch.id, sec.id, finalScore);
    }
  } else {
    // Regular section: store accuracy as score too
    earnedScore = accuracy;
    const prevScore = getScore(ch.id, sec.id);
    if (earnedScore > prevScore) setScore(ch.id, sec.id, earnedScore);
  }

  // ── STARS ──────────────────────────────────────────────────────────────
  const hpPct = state.hero.hp / state.hero.maxHp;
  const starCount = hpPct > 0.66 ? 3 : hpPct > 0.33 ? 2 : 1;
  if (!state.stars) state.stars = {};
  const key = `${ch.id}-${sec.id}`;
  if (!state.stars[key] || starCount > state.stars[key]) {
    state.stars[key] = starCount;
  }

  // ── XP ─────────────────────────────────────────────────────────────────
  const xpGained = sec.xpReward + (bonusScore > 0 ? 20 : 0);
  state.hero.xp += xpGained;

  let leveled = false;
  let newLevel = state.hero.level;
  while (state.hero.xp >= state.hero.xpToNext) {
    state.hero.xp -= state.hero.xpToNext;
    state.hero.level++;
    state.hero.xpToNext = Math.floor(state.hero.xpToNext * 1.4);
    if (state.hero.class === 'warrior') {
      state.hero.maxHp += 10; state.hero.maxMp += 2; state.hero.attack += 3;
    } else if (state.hero.class === 'mage') {
      state.hero.maxHp += 5; state.hero.maxMp += 5; state.hero.attack += 2;
    } else {
      state.hero.maxHp += 7; state.hero.maxMp += 3; state.hero.attack += 3;
    }
    state.hero.hp = state.hero.maxHp;
    state.hero.mp = state.hero.maxMp;
    leveled = true;
    newLevel = state.hero.level;
  }

  saveGame();

  // ── UI ─────────────────────────────────────────────────────────────────
  document.getElementById('question-area').style.display = 'none';
  document.getElementById('streak-display').style.display = 'none';
  const result = document.getElementById('battle-result');
  result.style.display = 'block';

  Sounds.victory();

  const title = document.getElementById('result-title');
  title.className = 'result-title victory';
  title.textContent = sec.type === 'test' ? '🏆 BOSS DEFEATED!'
    : sec.type === 'quiz' ? '🎉 Mini-Boss Defeated!'
    : '⚔️ Victory!';

  // Stars
  const starsEl = document.getElementById('result-stars');
  const starDisplay = '⭐'.repeat(starCount) + '☆'.repeat(3 - starCount);
  starsEl.innerHTML = `<div class="star-row">${starDisplay}</div>
    <div class="star-label">${starCount === 3 ? 'Perfect!' : starCount === 2 ? 'Great!' : 'Good!'}</div>`;

  // Score banner (quiz/test only)
  const scoreBanner = document.getElementById('result-score-banner');
  if (sec.type === 'quiz' || sec.type === 'test') {
    scoreBanner.style.display = 'block';
    const finalScore = earnedScore + bonusScore;
    scoreBanner.innerHTML = `
      <div class="score-banner-main">
        <span class="score-banner-label">Score</span>
        <span class="score-banner-val">${earnedScore}</span>
        ${bonusScore > 0 ? `<span class="score-banner-bonus">+${bonusScore}</span>` : ''}
        <span class="score-banner-total">= ${finalScore} pts</span>
      </div>
      ${bonusScore > 0 ? `<div class="score-banner-reason">${bonusReason}</div>` : ''}
    `;
    // Show floating popup for bonus
    if (bonusScore > 0) {
      setTimeout(() => showScorePopup(`${bonusReason} +${bonusScore} pts`, '#ffd700'), 600);
    }
  } else {
    scoreBanner.style.display = 'none';
  }

  document.getElementById('result-rewards').innerHTML = `
    <div>⭐ +${xpGained} XP</div>
    <div>🎯 Accuracy: ${accuracy}% (${b.correctCount}/${total} correct)</div>
    ${state.hero.streak > 0 ? `<div>🔥 Best streak: ${state.hero.bestStreak}</div>` : ''}
    <div>❤️ HP: ${state.hero.hp}/${state.hero.maxHp}</div>
    ${leveled ? `<div style="color:#ffd700;margin-top:8px">✨ LEVEL UP → Level ${newLevel}!</div>` : ''}
  `;

  document.getElementById('btn-result-retry').style.display = 'none';
  document.getElementById('btn-result-continue').dataset.action = leveled ? 'levelup' : 'map';
}

function battleDefeat() {
  clearTimer();
  document.getElementById('question-area').style.display = 'none';
  document.getElementById('streak-display').style.display = 'none';
  Sounds.defeat();
  const result = document.getElementById('battle-result');
  result.style.display = 'block';

  const title = document.getElementById('result-title');
  title.className = 'result-title defeat';
  title.textContent = '💀 Defeated!';

  document.getElementById('result-stars').innerHTML = '';
  document.getElementById('result-rewards').innerHTML = `
    <div>You were defeated by <strong>${state.currentSection.enemyName}</strong>...</div>
    <div style="color:#aaa;font-size:0.85rem;margin-top:8px">Review the material and try again!</div>
    <div style="color:#aad4ff;font-size:0.85rem;margin-top:4px">💡 Tip: Use hints to learn the correct approach.</div>
  `;

  document.getElementById('btn-result-continue').dataset.action = 'defeat';
  document.getElementById('btn-result-retry').style.display = 'inline-block';
}

function battleResultContinue() {
  const action = document.getElementById('btn-result-continue').dataset.action;
  if (action === 'levelup') {
    showLevelUp();
  } else if (action === 'defeat') {
    state.hero.hp = Math.floor(state.hero.maxHp * 0.5);
    openChapter(state.currentChapter);
  } else {
    state.hero.hp = state.hero.maxHp;
    openChapter(state.currentChapter);
  }
}
// ---- LEVEL UP ----
function showLevelUp() {
  Sounds.levelUp();
  const h = state.hero;
  const cs = CLASS_STATS[h.class];
  const details = document.getElementById('levelup-details');
  details.innerHTML = `
    <div style="font-size:2.5rem">${cs.sprite}</div>
    <div style="font-weight:bold;font-size:1.2rem;color:#e8e8f0;margin:8px 0">${h.name}</div>
    <div style="font-size:2.2rem;color:#ffd700;font-weight:bold">Level ${h.level}</div>
    <div style="margin-top:16px;display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:280px;margin-left:auto;margin-right:auto">
      <div class="levelup-stat">❤️ Max HP<br><strong>${h.maxHp}</strong></div>
      <div class="levelup-stat">💙 Max MP<br><strong>${h.maxMp}</strong></div>
      <div class="levelup-stat">⚔️ Attack<br><strong>${h.attack}</strong></div>
      <div class="levelup-stat">🔥 Best Streak<br><strong>${h.bestStreak}</strong></div>
    </div>
    <div style="color:#aaa;font-size:0.85rem;margin-top:16px">Keep studying to grow stronger!</div>
  `;
  showScreen('screen-levelup');
}

function dismissLevelUp() {
  state.hero.hp = state.hero.maxHp;
  saveGame();
  openChapter(state.currentChapter);
}

// ---- HUD ----
function updateHUD() {
  const h = state.hero;
  document.getElementById('hud-name').textContent = h.name;
  document.getElementById('hud-level').textContent = `Lv.${h.level}`;
  document.getElementById('hud-hp').textContent = `❤️ ${h.hp}/${h.maxHp}`;
  document.getElementById('hud-mp').textContent = `💙 ${h.mp}/${h.maxMp}`;

  // XP bar
  const pct = Math.min(100, Math.round((h.xp / h.xpToNext) * 100));
  const fill = document.getElementById('xp-bar-fill');
  const label = document.getElementById('hud-xp-label');
  const lvlLabel = document.getElementById('hud-level-label');
  if (fill) fill.style.width = `${pct}%`;
  if (label) label.textContent = `⭐ XP: ${h.xp} / ${h.xpToNext}`;
  if (lvlLabel) lvlLabel.textContent = `Level ${h.level}`;
}

function updateBattleHPBars() {
  const b = state.battle;
  const h = state.hero;
  const enemyPct = Math.max(0, (b.enemyHp / b.enemyMaxHp) * 100);
  const playerPct = Math.max(0, (h.hp / h.maxHp) * 100);
  const mpPct = Math.max(0, (h.mp / h.maxMp) * 100);

  document.getElementById('enemy-hp-bar').style.width = `${enemyPct}%`;
  document.getElementById('enemy-hp-text').textContent = `${b.enemyHp}/${b.enemyMaxHp}`;
  document.getElementById('player-hp-bar').style.width = `${playerPct}%`;
  document.getElementById('player-hp-text').textContent = `${h.hp}/${h.maxHp}`;
  document.getElementById('player-mp-bar').style.width = `${mpPct}%`;
  document.getElementById('player-mp-text').textContent = `${h.mp}/${h.maxMp}`;

  // Color the player HP bar based on HP %
  const bar = document.getElementById('player-hp-bar');
  if (playerPct > 50) bar.style.background = 'linear-gradient(90deg, #44ff88, #44ffcc)';
  else if (playerPct > 25) bar.style.background = 'linear-gradient(90deg, #ffcc44, #ffaa00)';
  else bar.style.background = 'linear-gradient(90deg, #ff4444, #ff8844)';
}

// ---- HERO STATS SCREEN ----
function showHeroStats() {
  const h = state.hero;
  const cs = CLASS_STATS[h.class];

  document.getElementById('stats-sprite').textContent = cs.sprite;
  document.getElementById('stats-name').textContent = h.name;
  document.getElementById('stats-class').textContent =
    h.class.charAt(0).toUpperCase() + h.class.slice(1) + ' · ' + currentUser.username;
  document.getElementById('stat-level').textContent = h.level;
  document.getElementById('stat-hp').textContent = `${h.hp} / ${h.maxHp}`;
  document.getElementById('stat-mp').textContent = `${h.mp} / ${h.maxMp}`;
  document.getElementById('stat-atk').textContent = h.attack;
  document.getElementById('stat-xp').textContent = `${h.xp} / ${h.xpToNext}`;
  document.getElementById('stat-wins').textContent = h.battlesWon || 0;

  const abList = document.getElementById('stats-abilities-list');
  abList.innerHTML = cs.abilities.map(a => `<div class="ability-item">✦ ${a}</div>`).join('');

  const totalSections = GAME_DATA.chapters.reduce((a, c) => a + c.sections.length, 0);
  const done = Object.keys(state.progress || {}).length;
  const pct = Math.round((done / totalSections) * 100);
  document.getElementById('stats-progress-fill').style.width = `${pct}%`;
  document.getElementById('stats-progress-label').textContent =
    `${done} / ${totalSections} battles completed (${pct}%)`;

  showScreen('screen-stats');
}

// ---- LEADERBOARD ----
function showLeaderboard() {
  const entries = Auth.getLeaderboard(15);
  const list = document.getElementById('leaderboard-list');

  if (entries.length === 0) {
    list.innerHTML = '<div style="text-align:center;color:#555;padding:40px">No players yet. Be the first!</div>';
  } else {
    const medals = ['🥇', '🥈', '🥉'];
    const classSprites = { warrior: '⚔️', mage: '🔮', rogue: '🗡️' };
    list.innerHTML = entries.map((e, i) => `
      <div class="leaderboard-row ${e.username === currentUser.username ? 'lb-me' : ''}">
        <div class="lb-rank">${medals[i] || (i + 1)}</div>
        <div class="lb-sprite">${classSprites[e.class] || '⚔️'}</div>
        <div class="lb-info">
          <div class="lb-name">${e.username} ${e.username === currentUser.username ? '<span class="lb-you">(You)</span>' : ''}</div>
          <div class="lb-sub">${e.class.charAt(0).toUpperCase() + e.class.slice(1)} · ${e.battlesWon} battles won</div>
        </div>
        <div class="lb-level">Lv.${e.level}</div>
      </div>
    `).join('');
  }

  showScreen('screen-leaderboard');
}

// ---- RETRY ----
function retryBattle() {
  state.hero.hp = Math.floor(state.hero.maxHp * 0.5);
  startBattle(state.currentChapter, state.currentSection);
}
function clearBattleLog() {
  document.getElementById('battle-log').innerHTML = '';
}

function addLog(msg, cls = '') {
  const log = document.getElementById('battle-log');
  const p = document.createElement('p');
  p.className = cls;
  p.textContent = msg;
  log.appendChild(p);
  log.scrollTop = log.scrollHeight;
}

// ---- ANIMATIONS ----
function animateSprite(id, animClass) {
  const el = document.getElementById(id);
  el.classList.remove(animClass);
  void el.offsetWidth; // reflow
  el.classList.add(animClass);
  setTimeout(() => el.classList.remove(animClass), 500);
}

// ---- UTILITIES ----
function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
