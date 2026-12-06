function showAdminSection(section) {
    document.querySelectorAll('[id^="admin-section-"]').forEach(el => {
        el.classList.add('hidden');
        el.classList.remove('fade-in');
        void el.offsetWidth;
    });
    const sectionEl = document.getElementById(`admin-section-${section}`);
    sectionEl.classList.remove('hidden');
    setTimeout(() => sectionEl.classList.add('fade-in'), 10);

    document.querySelectorAll('.w-64 nav a').forEach(link => link.classList.remove('active'));
    document.querySelector(`.w-64 nav a[onclick="showAdminSection('${section}')"]`).classList.add('active');

    if (section === 'barbers') loadBarbers();
    if (section === 'services') loadServices();
    if (section === 'reports') loadReports();
}

function showAddBarberModal() {
    document.getElementById('addBarberModal').classList.remove('hidden');
}

function showAddServiceModal() {
    document.getElementById('addServiceModal').classList.remove('hidden');
}

function addBarber() {
    const name = document.getElementById('barber-name').value;
    const email = document.getElementById('barber-email').value;
    const phone = document.getElementById('barber-phone').value;

    if (name && email && phone) {
        const barbers = JSON.parse(localStorage.getItem('barbers') || '[]');
        barbers.push({ id: Date.now(), name, email, phone });
        localStorage.setItem('barbers', JSON.stringify(barbers));
        showNotification('Barbeiro adicionado com sucesso!', 'success');
        document.getElementById('addBarberModal').classList.add('hidden');
        loadBarbers();
    } else {
        showNotification('Preencha todos os campos.', 'error');
    }
}

function addService() {
    const name = document.getElementById('service-name').value;
    const duration = document.getElementById('service-duration').value;
    const price = document.getElementById('service-price').value;

    if (name && duration && price) {
        const services = JSON.parse(localStorage.getItem('services') || '[]');
        services.push({ id: Date.now(), name, duration: parseInt(duration), price: parseFloat(price) });
        localStorage.setItem('services', JSON.stringify(services));
        showNotification('Serviço adicionado com sucesso!', 'success');
        document.getElementById('addServiceModal').classList.add('hidden');
        loadServices();
    } else {
        showNotification('Preencha todos os campos.', 'error');
    }
}

function loadBarbers() {
    const barbers = JSON.parse(localStorage.getItem('barbers') || '[]');
    const list = document.getElementById('barbers-list');
    list.innerHTML = '';
    barbers.forEach(barber => {
        const div = document.createElement('div');
        div.className = 'bg-gray-700 p-4 rounded-lg flex justify-between items-center';
        div.innerHTML = `
            <div>
                <h3 class="font-semibold">${barber.name}</h3>
                <p class="text-sm text-gray-400">${barber.email} | ${barber.phone}</p>
            </div>
            <div class="space-x-2">
                <button onclick="editBarber(${barber.id})" class="text-blue-400 hover:text-blue-300">Editar</button>
                <button onclick="deleteBarber(${barber.id})" class="text-red-400 hover:text-red-300">Remover</button>
            </div>
        `;
        list.appendChild(div);
    });
}

function loadServices() {
    const services = JSON.parse(localStorage.getItem('services') || '[]');
    const list = document.getElementById('services-list');
    list.innerHTML = '';
    services.forEach(service => {
        const div = document.createElement('div');
        div.className = 'bg-gray-700 p-4 rounded-lg flex justify-between items-center';
        div.innerHTML = `
            <div>
                <h3 class="font-semibold">${service.name}</h3>
                <p class="text-sm text-gray-400">${service.duration} min - R$ ${service.price.toFixed(2)}</p>
            </div>
            <div class="space-x-2">
                <button onclick="editService(${service.id})" class="text-blue-400 hover:text-blue-300">Editar</button>
                <button onclick="deleteService(${service.id})" class="text-red-400 hover:text-red-300">Remover</button>
            </div>
        `;
        list.appendChild(div);
    });
}

function loadReports() {
    const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    const period = document.getElementById('report-period').value;
    const filteredAppointments = appointments.filter(a => {
        const date = new Date(a.date);
        const now = new Date();
        if (period === 'week') return date >= new Date(now.setDate(now.getDate() - 7));
        if (period === 'month') return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
        if (period === 'year') return date.getFullYear() === now.getFullYear();
        return true;
    });
    document.getElementById('total-appointments').textContent = filteredAppointments.length;
    document.getElementById('total-revenue').textContent = `R$ ${filteredAppointments.reduce((sum, a) => sum + a.price, 0).toFixed(2)}`;
}

function editBarber(id) {
    showNotification('Funcionalidade de edição não implementada.', 'info');
}

function editService(id) {
    showNotification('Funcionalidade de edição não implementada.', 'info');
}

function deleteBarber(id) {
    let barbers = JSON.parse(localStorage.getItem('barbers') || '[]');
    barbers = barbers.filter(b => b.id !== id);
    localStorage.setItem('barbers', JSON.stringify(barbers));
    showNotification('Barbeiro removido com sucesso!', 'success');
    loadBarbers();
}

function deleteService(id) {
    let services = JSON.parse(localStorage.getItem('services') || '[]');
    services = services.filter(s => s.id !== id);
    localStorage.setItem('services', JSON.stringify(services));
    showNotification('Serviço removido com sucesso!', 'success');
    loadServices();
}

function logout() {
    localStorage.removeItem('userType');
    window.location.href = 'index.html';
}

function showNotification(message, type) {
    const notification = document.getElementById('notification');
    const messageEl = document.getElementById('notification-message');
    messageEl.textContent = message;
    notification.classList.add('show', type === 'success' ? 'bg-green-600' : type === 'error' ? 'bg-red-600' : 'bg-blue-600');
    setTimeout(() => notification.classList.remove('show'), 3000);
}

document.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('userType') !== 'admin') {
        window.location.href = 'index.html';
    }
    showAdminSection('barbers');
    loadReports();
});