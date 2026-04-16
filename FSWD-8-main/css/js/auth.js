// ── auth.js — User authentication (localStorage-based) ──

const Auth = (() => {
    const USERS_KEY = 'luxe_users';
    const SESSION_KEY = 'luxe_session';

    function getUsers() {
        return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    }

    function saveUsers(users) {
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }

    function register(name, email, password) {
        const users = getUsers();
        if (users.find(u => u.email === email)) {
            return { success: false, message: 'An account with this email already exists.' };
        }
        const user = { id: Date.now(), name, email, password, createdAt: new Date().toISOString() };
        users.push(user);
        saveUsers(users);
        return { success: true, user };
    }

    function login(email, password) {
        const users = getUsers();
        const user = users.find(u => u.email === email && u.password === password);
        if (!user) return { success: false, message: 'Invalid email or password.' };
        const session = { userId: user.id, name: user.name, email: user.email };
        localStorage.setItem(SESSION_KEY, JSON.stringify(session));
        return { success: true, user: session };
    }

    function logout() {
        localStorage.removeItem(SESSION_KEY);
    }

    function getSession() {
        return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
    }

    function isLoggedIn() {
        return getSession() !== null;
    }

    return { register, login, logout, getSession, isLoggedIn };
})();

// Global logout function used in HTML
function logout() {
    Auth.logout();
    showToast('Signed out successfully.');
    setTimeout(() => location.href = (location.pathname.includes('/pages/') ? '../index.html' : 'index.html'), 800);
}

// Sync auth UI on every page load
function syncAuthUI() {
    const session = Auth.getSession();
    const authLink = document.getElementById('authLink');
    const userGreeting = document.getElementById('userGreeting');
    const logoutBtn = document.getElementById('logoutBtn');
    if (!authLink) return;

    if (session) {
        authLink.classList.add('hidden');
        userGreeting.classList.remove('hidden');
        userGreeting.textContent = `Hi, ${session.name.split(' ')[0]}`;
        logoutBtn.classList.remove('hidden');
    } else {
        authLink.classList.remove('hidden');
        userGreeting.classList.add('hidden');
        logoutBtn.classList.add('hidden');
    }
}

document.addEventListener('DOMContentLoaded', syncAuthUI);