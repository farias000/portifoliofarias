let selectedService = null;
let selectedBarber = null;
let selectedDate = null;
let selectedTime = null;

function showClientSection(section) {
    document.querySelectorAll('[id^="client-section-"]').forEach(el => el.classList.add('hidden'));
    document.getElementById(`client-section-${section}`).classList.remove('hidden');
}

function selectService(id, name, duration, price) {
    selectedService = { id, name, duration, price };
    document.getElementById('step-service').classList.add('hidden');
    document.getElementById('step-barber').classList.remove('hidden');
    document.getElementById('confirm-service').textContent = name;
    document.getElementById('confirm-price').textContent = `R$ ${price.toFixed(2)}`;
}

function selectBarber(id, name) {
    selectedBarber = { id, name };
    document.getElementById('step-barber').classList.add('hidden');
    document.getElementById('step-datetime').classList.remove('hidden');
    document.getElementById('confirm-barber').textContent = name;
    loadCalendar();
}

function loadCalendar() {
    const today = new Date();
    const calendarDays = document.getElementById('calendar-days');
    calendarDays.innerHTML = '';
    for (let i = 0; i < 35; i++) {
        const day = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
        const div = document.createElement('div');
        div.className = `p-2 text-center cursor-pointer rounded ${day.getDate() === today.getDate() ? 'bg-amber-500' : 'bg-gray-700'}`;
        div.textContent = day.getDate();
        div.onclick = () => selectDate(day);
        calendarDays.appendChild(div);
    }
    loadTimeSlots(today);
}

function selectDate(date) {
    selectedDate = date.toISOString().split('T')[0];
    document.getElementById('confirm-date').textContent = new Date(selectedDate).toLocaleDateString('pt-BR');
    loadTimeSlots(date);
}

function loadTimeSlots(date) {
    const timeSlots = document.getElementById('time-slots');
    timeSlots.innerHTML = '';
    const startHour = 9;
    const endHour = 18;
    const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    for (let hour = startHour; hour < endHour; hour++) {
        for (let min = 0; min < 60; min += 30) {
            const time = `${hour.toString().padStart(2, '0')}:${min.toString().padStart(2, '0')}`;
            const isOccupied = appointments.some(a => a.date === selectedDate && a.time === time && a.barberId === selectedBarber.id);
            const slot = document.createElement('div');
            slot.className = `time-slot ${isOccupied ? 'occupied' : ''}`;
            slot.textContent = time;
            if (!isOccupied) slot.onclick = () => selectTime(time);
            timeSlots.appendChild(slot);
        }
    }
}

function selectTime(time) {
    selectedTime = time;
    document.querySelectorAll('.time-slot').forEach(slot => slot.classList.remove('selected'));
    event.target.classList.add('selected');
    document.getElementById('step-datetime').classList.add('hidden');
    document.getElementById('step-confirm').classList.remove('hidden');
    document.getElementById('confirm-time').textContent = time;
}

function confirmBooking() {
    const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    appointments.push({
        id: Date.now(),
        serviceId: selectedService.id,
        serviceName: selectedService.name,
        barberId: selectedBarber.id,
        barberName: selectedBarber.name,
        date: selectedDate,
        time: selectedTime,
        price: selectedService.price,
        status: 'pending'
    });
    localStorage.setItem('appointments', JSON.stringify(appointments));
    showNotification('Agendamento confirmado!', 'success');
    resetBooking();
    showClientSection('appointments');
    loadAppointments();
}

function resetBooking() {
    selectedService = null;
    selectedBarber = null;
    selectedDate = null;
    selectedTime = null;
    document.getElementById('step-confirm').classList.add('hidden');
    document.getElementById('step-service').classList.remove('hidden');
}

function loadAppointments() {
    const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    const list = document.getElementById('client-appointments-list');
    list.innerHTML = '';
    const filter = document.getElementById('appointment-filter').value;
    appointments
        .filter(a => filter === 'all' || a.status === filter)
        .forEach(appointment => {
            const div = document.createElement('div');
            div.className = `appointment-card glass-effect p-4 rounded-lg ${appointment.status}`;
            div.innerHTML = `
                <div class="flex justify-between items-start mb-2">
                    <div>
                        <h3 class="font-semibold">${appointment.serviceName}</h3>
                        <p class="text-sm text-gray-400">com ${appointment.barberName}</p>
                    </div>
                    <span class="bg-${appointment.status === 'confirmed' ? 'green' : appointment.status === 'pending' ? 'amber' : appointment.status === 'completed' ? 'blue' : 'red'}-600 text-xs px-2 py-1 rounded">${appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}</span>
                </div>
                <div class="grid grid-cols-2 gap-4 text-sm">
                    <div><i class="fas fa-calendar mr-2"></i>${new Date(appointment.date).toLocaleDateString('pt-BR')}</div>
                    <div><i class="fas fa-clock mr-2"></i>${appointment.time}</div>
                </div>
                <div class="flex justify-between items-center mt-3">
                    <span class="font-semibold text-amber-500">R$ ${appointment.price.toFixed(2)}</span>
                    <div class="space-x-2">
                        ${appointment.status === 'pending' ? `<button onclick="rebook(${appointment.id})" class="text-blue-400 hover:text-blue-300">Reagendar</button>` : ''}
                        ${appointment.status === 'pending' ? `<button onclick="cancelAppointment(${appointment.id})" class="text-red-400 hover:text-red-300">Cancelar</button>` : ''}
                    </div>
                </div>
            `;
            list.appendChild(div);
        });
}

function filterAppointments() {
    loadAppointments();
}

function cancelAppointment(id) {
    let appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    appointments = appointments.map(a => a.id === id ? { ...a, status: 'cancelled' } : a);
    localStorage.setItem('appointments', JSON.stringify(appointments));
    showNotification('Agendamento cancelado.', 'success');
    loadAppointments();
}

function rebook(id) {
    const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    const appointment = appointments.find(a => a.id === id);
    selectedService = { id: appointment.serviceId, name: appointment.serviceName, price: appointment.price };
    selectedBarber = { id: appointment.barberId, name: appointment.barberName };
    showClientSection('booking');
    document.getElementById('step-service').classList.add('hidden');
    document.getElementById('step-barber').classList.add('hidden');
    document.getElementById('step-datetime').classList.remove('hidden');
    loadCalendar();
}

function saveProfile() {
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
    if (localStorage.getItem('userType') !== 'client') {
        window.location.href = 'index.html';
    }
    showClientSection('booking');
    loadAppointments();
});
function showClientSection(section) {
    // Remove a classe active de todos os itens do menu
    document.querySelectorAll('.w-64 nav a').forEach(link => link.classList.remove('active'));

    // Adiciona a classe active ao item selecionado
    document.querySelector(`.w-64 nav a[onclick="showClientSection('${section}')"]`).classList.add('active');

    // Oculta todas as seções e exibe a selecionada com animação
    document.querySelectorAll('[id^="client-section-"]').forEach(el => {
        el.classList.add('hidden');
        el.classList.remove('fade-in'); // Remove a animação antes de ocultar
        void el.offsetWidth; // Força reflow para resetar a animação
    });
    const sectionEl = document.getElementById(`client-section-${section}`);
    sectionEl.classList.remove('hidden');
    setTimeout(() => sectionEl.classList.add('fade-in'), 10); // Adiciona animação após mostrar

    // Reseta qualquer progresso ou barra verde, se aplicável
    const progressBar = document.querySelector('.progress-bar');
    if (progressBar) progressBar.style.width = '0';
}

document.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('userType') !== 'client') {
        window.location.href = 'index.html';
    }
    showClientSection('booking'); // Define a seção inicial
    loadAppointments();

    // Verifica se há uma barra de progresso não intencional e a remove
    const unexpectedBar = document.querySelector('.progress-bar');
    if (unexpectedBar && !unexpectedBar.dataset.intent) {
        unexpectedBar.remove();
    }
});