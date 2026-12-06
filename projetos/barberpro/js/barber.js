function showBarberSection(section) {
    document.querySelectorAll('[id^="barber-section-"]').forEach(el => el.classList.add('hidden'));
    document.getElementById(`barber-section-${section}`).classList.remove('hidden');
}

function loadBarberSchedule() {
    const dateInput = document.getElementById('schedule-date').value;
    const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    const list = document.getElementById('barber-today-appointments');
    list.innerHTML = '';
    appointments
        .filter(a => a.date === dateInput && a.barberId === 'joao') // Simulação: barbeiro logado é 'joao'
        .forEach(appointment => {
            const div = document.createElement('div');
            div.className = `bg-gray-700 p-4 rounded-lg border-l-4 border-${appointment.status === 'confirmed' ? 'green' : appointment.status === 'pending' ? 'amber' : appointment.status === 'completed' ? 'blue' : 'red'}-500`;
            div.innerHTML = `
                <div class="flex justify-between items-start">
                    <div>
                        <h3 class="font-semibold">${appointment.serviceName}</h3>
                        <p class="text-sm text-gray-400">${appointment.time} (${appointment.duration || 30}min)</p>
                        <p class="text-sm text-green-400">R$ ${appointment.price.toFixed(2)}</p>
                    </div>
                    <div class="space-x-2">
                        ${appointment.status === 'pending' ? `<button onclick="confirmAppointment(${appointment.id})" class="bg-green-600 hover:bg-green-700 px-3 py-1 rounded text-sm">Confirmar</button>` : ''}
                        ${appointment.status === 'confirmed' ? `<button onclick="completeAppointment(${appointment.id})" class="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded text-sm">Concluir</button>` : ''}
                    </div>
                </div>
            `;
            list.appendChild(div);
        });
}

function confirmAppointment(id) {
    let appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    appointments = appointments.map(a => a.id === id ? { ...a, status: 'confirmed' } : a);
    localStorage.setItem('appointments', JSON.stringify(appointments));
    showNotification('Agendamento confirmado.', 'success');
    loadBarberSchedule();
}

function completeAppointment(id) {
    let appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    appointments = appointments.map(a => a.id === id ? { ...a, status: 'completed' } : a);
    localStorage.setItem('appointments', JSON.stringify(appointments));
    showNotification('Agendamento concluído.', 'success');
    loadBarberSchedule();
}

function filterBarberAppointments() {
    const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    const list = document.getElementById('barber-appointments-list');
    list.innerHTML = '';
    const filter = document.getElementById('barber-appointment-filter').value;
    appointments
        .filter(a => (filter === 'all' || a.status === filter) && a.barberId === 'joao')
        .forEach(appointment => {
            const div = document.createElement('div');
            div.className = `appointment-card glass-effect p-4 rounded-lg ${appointment.status}`;
            div.innerHTML = `
                <div class="flex justify-between items-start mb-2">
                    <div>
                        <h3 class="font-semibold">${appointment.serviceName}</h3>
                        <p class="text-sm text-gray-400">${new Date(appointment.date).toLocaleDateString('pt-BR')} às ${appointment.time}</p>
                    </div>
                    <span class="bg-${appointment.status === 'confirmed' ? 'green' : appointment.status === 'pending' ? 'amber' : appointment.status === 'completed' ? 'blue' : 'red'}-600 text-xs px-2 py-1 rounded">${appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}</span>
                </div>
                <div class="flex justify-between items-center mt-3">
                    <span class="font-semibold text-amber-500">R$ ${appointment.price.toFixed(2)}</span>
                    <div class="space-x-2">
                        ${appointment.status === 'pending' ? `<button onclick="confirmAppointment(${appointment.id})" class="text-green-400 hover:text-green-300">Confirmar</button>` : ''}
                        ${appointment.status === 'confirmed' ? `<button onclick="completeAppointment(${appointment.id})" class="text-blue-400 hover:text-blue-300">Concluir</button>` : ''}
                    </div>
                </div>
            `;
            list.appendChild(div);
        });
}

function loadEarnings() {
    const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    const period = document.getElementById('earnings-period').value;
    const total = appointments
        .filter(a => a.barberId === 'joao' && a.status === 'completed')
        .reduce((sum, a) => sum + a.price, 0);
    document.getElementById('total-earnings').textContent = `R$ ${total.toFixed(2)}`;
}

function saveBarberProfile() {
    showNotification('Perfil atualizado com sucesso!', 'success');
}

function logout() {
    localStorage.removeItem('userType');
    window.location.href = 'index.html';
}

function showNotification(message, type) {
    const notification = document.getElementById('notification');
    const messageEl = document.getElementById('notification-message');
    messageEl.textContent = message;
    notification.classList.add('show', type === 'success' ? 'bg-green-600' : 'bg-red-600');
    setTimeout(() => notification.classList.remove('show'), 3000);
}

document.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('userType') !== 'barber') {
        window.location.href = 'index.html';
    }
    showBarberSection('schedule');
    document.getElementById('schedule-date').value = new Date().toISOString().split('T')[0];
    loadBarberSchedule();
    loadEarnings();
});