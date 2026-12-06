function showLoginModal(type) {
    document.getElementById('loginModal').classList.remove('hidden');
    document.getElementById('loginModal').dataset.type = type;
}

function showSignupModal() {
    document.getElementById('signupModal').classList.remove('hidden');
}

function login() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const type = document.getElementById('loginModal').dataset.type;

    if (email && password) {
        localStorage.setItem('userType', type);
        if (type === 'client') {
            window.location.href = 'client.html';
        } else if (type === 'barber') {
            window.location.href = 'barber.html';
        } else if (type === 'admin') {
            window.location.href = 'admin.html';
        }
        document.getElementById('loginModal').classList.add('hidden');
    } else {
        showNotification('Preencha todos os campos.', 'error');
    }
}

function signup() {
    // Simulação de cadastro
    showNotification('Conta criada com sucesso!', 'success');
    document.getElementById('signupModal').classList.add('hidden');
}

function showNotification(message, type) {
    const notification = document.getElementById('notification');
    const messageEl = document.getElementById('notification-message');
    messageEl.textContent = message;
    notification.classList.add('show', type === 'success' ? 'bg-green-600' : 'bg-red-600');
    setTimeout(() => notification.classList.remove('show'), 3000);
}

function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}