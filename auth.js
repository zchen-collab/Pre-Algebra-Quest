// ===== PRE-ALGEBRA QUEST — AUTH MODULE =====
// Handles user accounts, sessions, and character data via localStorage.
// All data is stored client-side (no server required).

const Auth = (() => {

  // ── Storage Keys ──────────────────────────────────────────────────────────
  const USERS_KEY      = 'paq_users';        // { username: { email, pwHash, createdAt } }
  const SESSION_KEY    = 'paq_session';      // { username, loginAt }
  const CHAR_PREFIX    = 'paq_char_';        // paq_char_<username>
  const PROGRESS_PREFIX = 'paq_prog_';       // paq_prog_<username>

  // ── Simple hash (not cryptographic — client-side only) ────────────────────
  function hashPassword(pw) {
    let hash = 0;
    for (let i = 0; i < pw.length; i++) {
      const chr = pw.charCodeAt(i);
      hash = ((hash << 5) - hash) + chr;
      hash |= 0;
    }
    // Mix with a salt string to make it slightly less trivial
    const salted = 'paq_salt_' + pw + '_' + pw.length;
    let h2 = 5381;
    for (let i = 0; i < salted.length; i++) {
      h2 = ((h2 << 5) + h2) + salted.charCodeAt(i);
      h2 |= 0;
    }
    return (hash >>> 0).toString(16) + (h2 >>> 0).toString(16);
  }

  // ── User store helpers ────────────────────────────────────────────────────
  function getUsers() {
    try { return JSON.parse(localStorage.getItem(USERS_KEY)) || {}; }
    catch { return {}; }
  }
  function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  // ── Public API ────────────────────────────────────────────────────────────

  /** Register a new account. Returns { success, error? } */
  function register(username, email, password) {
    if (!username || username.length < 3) {
      return { success: false, error: 'Username must be at least 3 characters.' };
    }
    if (!/^[a-zA-Z0-9_]+$/.test(username)) {
      return { success: false, error: 'Username can only contain letters, numbers, and underscores.' };
    }
    if (!password || password.length < 6) {
      return { success: false, error: 'Password must be at least 6 characters.' };
    }

    const users = getUsers();
    if (users[username.toLowerCase()]) {
      return { success: false, error: 'That username is already taken.' };
    }

    users[username.toLowerCase()] = {
      username,           // preserve original casing for display
      email: email || '',
      pwHash: hashPassword(password),
      createdAt: Date.now()
    };
    saveUsers(users);

    // Auto-login after register
    localStorage.setItem(SESSION_KEY, JSON.stringify({
      username,
      loginAt: Date.now()
    }));

    return { success: true };
  }

  /** Login. Returns { success, error? } */
  function login(username, password) {
    if (!username || !password) {
      return { success: false, error: 'Please enter your username and password.' };
    }

    const users = getUsers();
    const user = users[username.toLowerCase()];
    if (!user) {
      return { success: false, error: 'No account found with that username.' };
    }
    if (user.pwHash !== hashPassword(password)) {
      return { success: false, error: 'Incorrect password.' };
    }

    localStorage.setItem(SESSION_KEY, JSON.stringify({
      username: user.username,
      loginAt: Date.now()
    }));

    return { success: true };
  }

  /** Logout — clears session but keeps account data */
  function logout() {
    localStorage.removeItem(SESSION_KEY);
  }

  /** Returns the current logged-in user object, or null */
  function getCurrentUser() {
    try {
      const session = JSON.parse(localStorage.getItem(SESSION_KEY));
      if (!session) return null;
      // Session expires after 7 days
      if (Date.now() - session.loginAt > 7 * 24 * 60 * 60 * 1000) {
        logout();
        return null;
      }
      return session;
    } catch {
      return null;
    }
  }

  /** Require login — redirects to login.html if not authenticated */
  function requireLogin() {
    const user = getCurrentUser();
    if (!user) {
      window.location.href = 'login.html';
      return null;
    }
    return user;
  }

  // ── Character Data ────────────────────────────────────────────────────────

  /** Save a character for the given username */
  function saveCharacter(username, charData) {
    localStorage.setItem(CHAR_PREFIX + username.toLowerCase(), JSON.stringify(charData));
  }

  /** Get a character for the given username, or null */
  function getCharacter(username) {
    try {
      return JSON.parse(localStorage.getItem(CHAR_PREFIX + username.toLowerCase())) || null;
    } catch {
      return null;
    }
  }

  /** Delete a character (keeps account) */
  function deleteCharacter(username) {
    localStorage.removeItem(CHAR_PREFIX + username.toLowerCase());
    localStorage.removeItem(PROGRESS_PREFIX + username.toLowerCase());
  }

  // ── Progress Data ─────────────────────────────────────────────────────────

  /** Save full game progress for a user */
  function saveProgress(username, progressData) {
    localStorage.setItem(PROGRESS_PREFIX + username.toLowerCase(), JSON.stringify(progressData));
  }

  /** Load full game progress for a user */
  function loadProgress(username) {
    try {
      return JSON.parse(localStorage.getItem(PROGRESS_PREFIX + username.toLowerCase())) || null;
    } catch {
      return null;
    }
  }

  // ── Account Info ──────────────────────────────────────────────────────────

  /** Get display info for a user */
  function getUserInfo(username) {
    const users = getUsers();
    return users[username.toLowerCase()] || null;
  }

  /** Update email for current user */
  function updateEmail(username, newEmail) {
    const users = getUsers();
    if (users[username.toLowerCase()]) {
      users[username.toLowerCase()].email = newEmail;
      saveUsers(users);
      return { success: true };
    }
    return { success: false, error: 'User not found.' };
  }

  /** Change password */
  function changePassword(username, oldPassword, newPassword) {
    const users = getUsers();
    const user = users[username.toLowerCase()];
    if (!user) return { success: false, error: 'User not found.' };
    if (user.pwHash !== hashPassword(oldPassword)) {
      return { success: false, error: 'Current password is incorrect.' };
    }
    if (newPassword.length < 6) {
      return { success: false, error: 'New password must be at least 6 characters.' };
    }
    users[username.toLowerCase()].pwHash = hashPassword(newPassword);
    saveUsers(users);
    return { success: true };
  }

  // ── Leaderboard ───────────────────────────────────────────────────────────

  /** Get top players by battles won */
  function getLeaderboard(limit = 10) {
    const users = getUsers();
    const entries = [];
    for (const key of Object.keys(users)) {
      const char = getCharacter(users[key].username);
      if (char) {
        entries.push({
          username: users[key].username,
          level: char.level || 1,
          battlesWon: char.battlesWon || 0,
          bestStreak: char.bestStreak || 0,
          class: char.class || 'warrior'
        });
      }
    }
    return entries
      .sort((a, b) => b.level - a.level || b.battlesWon - a.battlesWon)
      .slice(0, limit);
  }

  // ── Public surface ────────────────────────────────────────────────────────
  return {
    register, login, logout,
    getCurrentUser, requireLogin,
    saveCharacter, getCharacter, deleteCharacter,
    saveProgress, loadProgress,
    getUserInfo, updateEmail, changePassword,
    getLeaderboard
  };

})();
