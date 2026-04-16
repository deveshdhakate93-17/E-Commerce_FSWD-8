function checkAuth() {
    const user = JSON.parse(localStorage.getItem('luxe_user'));
    const authLink = document.getElementById('authLink');
    const userGreeting = document.getElementById('userGreeting');
    const logoutBtn = document.getElementById('logoutBtn');
    
    if (user) {
        if (authLink) authLink.classList.add('hidden');
        if (userGreeting) {
            userGreeting.textContent = `Welcome, ${user.name}`;
            userGreeting.classList.remove('hidden');
        }
        if (logoutBtn) logoutBtn.classList.remove('hidden');
    } else {
        if (authLink) authLink.classList.remove('hidden');
        if (userGreeting) userGreeting.classList.add('hidden');
        if (logoutBtn) logoutBtn.classList.add('hidden');
    }
}

function logout() {
    localStorage.removeItem('luxe_user');
    window.location.reload();
}

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const name = email.split('@')[0]; // simple mock
    localStorage.setItem('luxe_user', JSON.stringify({ email, name }));
    window.location.href = '../index.html';
}

document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
});
