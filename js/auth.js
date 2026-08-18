const AUTH_KEY = 'michaelShoesAuth';
const REMEMBER_KEY = 'michaelShoesRemember';

const DEMO_USER = {
  email: 'admin@michaelshoes.com',
  password: 'shoes2024',
  name: 'Michael',
};

function getSession() {
  const remembered = localStorage.getItem(REMEMBER_KEY);
  if (remembered) {
    try {
      return JSON.parse(remembered);
    } catch {
      localStorage.removeItem(REMEMBER_KEY);
    }
  }

  const session = sessionStorage.getItem(AUTH_KEY);
  if (session) {
    try {
      return JSON.parse(session);
    } catch {
      sessionStorage.removeItem(AUTH_KEY);
    }
  }

  return null;
}

function saveSession(user, remember) {
  const data = { email: user.email, name: user.name, loggedInAt: Date.now() };

  if (remember) {
    localStorage.setItem(REMEMBER_KEY, JSON.stringify(data));
    sessionStorage.removeItem(AUTH_KEY);
  } else {
    sessionStorage.setItem(AUTH_KEY, JSON.stringify(data));
    localStorage.removeItem(REMEMBER_KEY);
  }
}

function clearSession() {
  sessionStorage.removeItem(AUTH_KEY);
  localStorage.removeItem(REMEMBER_KEY);
}

function login(email, password, remember) {
  const normalizedEmail = email.trim().toLowerCase();

  if (
    normalizedEmail === DEMO_USER.email &&
    password === DEMO_USER.password
  ) {
    saveSession(DEMO_USER, remember);
    return { success: true, user: DEMO_USER };
  }

  return {
    success: false,
    message: 'Invalid email or password. Try admin@michaelshoes.com / shoes2024',
  };
}

function requireAuth() {
  const session = getSession();
  if (!session) {
    window.location.href = 'index.html';
    return null;
  }
  return session;
}

function redirectIfLoggedIn() {
  if (getSession()) {
    window.location.href = 'home.html';
  }
}

function logout() {
  clearSession();
  window.location.href = 'index.html';
}

function showError(element, message) {
  element.textContent = message;
  element.hidden = false;
}

function hideError(element) {
  element.textContent = '';
  element.hidden = true;
}
