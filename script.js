// =============================================
// КЛЮЧИ ДЛЯ LOCALSTORAGE
// =============================================
const USERS_KEY = 'korochki_users';
const APPS_KEY = 'korochki_apps';
const USER_KEY = 'korochki_user';

// =============================================
// ТЕСТОВЫЕ ДАННЫЕ (3 тестовые заявки)
// =============================================
const DEFAULT_USERS = [
    { 
        login: 'user123', 
        password: '123456', 
        fullName: 'Иванов Иван Иванович', 
        phone: '8(999)123-45-67', 
        email: 'ivan@mail.ru' 
    }
];

const DEFAULT_APPS = [
    { 
        id: 1, 
        userId: 'user123', 
        course: 'React для начинающих', 
        date: '2026-07-15', 
        payment: 'Перевод по номеру телефона', 
        status: 'Новая', 
        review: '' 
    },
    { 
        id: 2, 
        userId: 'user123', 
        course: 'Python Advanced', 
        date: '2026-08-01', 
        payment: 'Наличными', 
        status: 'Идет обучение', 
        review: '' 
    },
    { 
        id: 3, 
        userId: 'user123', 
        course: 'UI/UX Design', 
        date: '2026-09-10', 
        payment: 'Перевод по номеру телефона', 
        status: 'Обучение завершено', 
        review: '' 
    }
];

// =============================================
// РАБОТА С ДАННЫМИ
// =============================================
function getUsers() {
    const data = localStorage.getItem(USERS_KEY);
    return data ? JSON.parse(data) : DEFAULT_USERS;
}

function setUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function getApps() {
    const data = localStorage.getItem(APPS_KEY);
    return data ? JSON.parse(data) : DEFAULT_APPS;
}

function setApps(apps) {
    localStorage.setItem(APPS_KEY, JSON.stringify(apps));
}

function getCurrentUser() {
    const data = localStorage.getItem(USER_KEY);
    return data ? JSON.parse(data) : null;
}

function setCurrentUser(user) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
}

// =============================================
// ПРОВЕРКА АВТОРИЗАЦИИ
// =============================================
function checkAuth() {
    const user = getCurrentUser();
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    // Если не на странице входа/регистрации и не залогинен -> на вход
    if (currentPage !== 'index.html' && currentPage !== 'register.html' && !user) {
        window.location.href = 'index.html';
        return null;
    }
    
    // Если на странице входа/регистрации и залогинен -> на заявки
    if ((currentPage === 'index.html' || currentPage === 'register.html') && user) {
        window.location.href = 'applications.html';
        return user;
    }
    
    // Если админка и не админ -> на вход
    if (currentPage === 'admin.html' && user && user.login !== 'Admin') {
        window.location.href = 'index.html';
        return null;
    }
    
    return user;
}

// =============================================
// РЕГИСТРАЦИЯ
// =============================================
function registerUser() {
    const login = document.getElementById('regLogin').value.trim();
    const pass = document.getElementById('regPass').value;
    const name = document.getElementById('regName').value.trim();
    const phone = document.getElementById('regPhone').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const errorEl = document.getElementById('regError');
    errorEl.style.display = 'none';
    
    // 1. Логин: латиница и цифры, не менее 6 символов
    if (!/^[a-zA-Z0-9]{6,}$/.test(login)) {
        errorEl.textContent = '❌ Логин должен содержать только латиницу и цифры, не менее 6 символов';
        errorEl.style.display = 'block';
        return;
    }
    
    // 2. Пароль: минимум 8 символов
    if (pass.length < 8) {
        errorEl.textContent = '❌ Пароль должен быть не менее 8 символов';
        errorEl.style.display = 'block';
        return;
    }
    
    // 3. ФИО: символы кириллицы и пробелы
    if (!/^[а-яА-ЯёЁ\s]+$/.test(name)) {
        errorEl.textContent = '❌ ФИО должно содержать только кириллицу и пробелы';
        errorEl.style.display = 'block';
        return;
    }
    
    // 4. Телефон: формат 8(ХХХ)ХХХ-ХХ-ХХ
    if (!/^8\(\d{3}\)\d{3}-\d{2}-\d{2}$/.test(phone)) {
        errorEl.textContent = '❌ Телефон должен быть в формате: 8(ХХХ)ХХХ-ХХ-ХХ';
        errorEl.style.display = 'block';
        return;
    }
    
    // 5. Email: формат электронной почты
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errorEl.textContent = '❌ Неверный формат email';
        errorEl.style.display = 'block';
        return;
    }
    
    // 6. Уникальный логин
    const users = getUsers();
    if (users.find(u => u.login === login)) {
        errorEl.textContent = '❌ Пользователь с таким логином уже существует';
        errorEl.style.display = 'block';
        return;
    }
    
    // Сохраняем пользователя
    users.push({ login, password: pass, fullName: name, phone, email });
    setUsers(users);
    
    alert('✅ Регистрация успешна! Теперь войдите в систему.');
    
    // Очищаем форму
    document.getElementById('regLogin').value = '';
    document.getElementById('regPass').value = '';
    document.getElementById('regName').value = '';
    document.getElementById('regPhone').value = '';
    document.getElementById('regEmail').value = '';
    
    // Перенаправляем на страницу авторизации
    window.location.href = 'index.html';
}

// =============================================
// ВХОД
// =============================================
function loginUser() {
    const login = document.getElementById('loginInput').value.trim();
    const pass = document.getElementById('passInput').value;
    const errorEl = document.getElementById('loginError');
    errorEl.style.display = 'none';
    
    // Проверка админа (логин Admin и пароль KorokNET)
    if (login === 'Admin' && pass === 'KorokNET') {
        setCurrentUser({ login: 'Admin', fullName: 'Администратор' });
        window.location.href = 'admin.html';
        return;
    }
    
    // Проверка пользователя
    const users = getUsers();
    const user = users.find(u => u.login === login && u.password === pass);
    
    if (user) {
        setCurrentUser(user);
        window.location.href = 'applications.html';
    } else {
        errorEl.textContent = '❌ Неверный логин или пароль';
        errorEl.style.display = 'block';
    }
}

// =============================================
// ВЫХОД
// =============================================
function logout() {
    if (confirm('Выйти из системы?')) {
        localStorage.removeItem(USER_KEY);
        window.location.href = 'index.html';
    }
}

// =============================================
// ОТОБРАЖЕНИЕ ЗАЯВОК (для пользователя)
// =============================================
function renderApplications() {
    const user = getCurrentUser();
    if (!user) return;
    
    const apps = getApps().filter(a => a.userId === user.login);
    const container = document.getElementById('appsList');
    
    if (apps.length === 0) {
        container.innerHTML = '<p class="empty-msg">📭 У вас пока нет заявок</p>';
        return;
    }
    
    let html = `
        <table>
            <thead>
                <tr>
                    <th>№</th>
                    <th>Курс</th>
                    <th>Дата начала</th>
                    <th>Способ оплаты</th>
                    <th>Статус</th>
                    <th>Отзыв</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    apps.forEach((a, i) => {
        const cls = a.status === 'Новая' ? 'status-new' : 
                    a.status === 'Идет обучение' ? 'status-learning' : 'status-done';
        html += `
            <tr>
                <td>${i + 1}</td>
                <td><strong>${a.course}</strong></td>
                <td>${a.date}</td>
                <td>${a.payment}</td>
                <td><span class="status ${cls}">${a.status}</span></td>
                <td>${a.review || '—'}</td>
            </tr>
        `;
    });
    
    html += '</tbody></table>';
    container.innerHTML = html;
}

// =============================================
// ОТЗЫВ О КАЧЕСТВЕ ОБРАЗОВАТЕЛЬНЫХ УСЛУГ
// =============================================
function submitReview() {
    const user = getCurrentUser();
    if (!user) return;
    
    const review = document.getElementById('reviewText').value.trim();
    if (!review) {
        alert('✏️ Напишите отзыв');
        return;
    }
    
    let apps = getApps();
    let added = false;
    
    // Добавляем отзыв к первой завершенной заявке без отзыва
    apps = apps.map(a => {
        if (a.userId === user.login && a.status === 'Обучение завершено' && !a.review && !added) {
            added = true;
            return { ...a, review };
        }
        return a;
    });
    
    if (!added) {
        alert('ℹ️ Нет завершенных курсов для отзыва');
        return;
    }
    
    setApps(apps);
    document.getElementById('reviewText').value = '';
    document.getElementById('reviewSuccess').style.display = 'block';
    setTimeout(() => document.getElementById('reviewSuccess').style.display = 'none', 3000);
    renderApplications();
}

function submitApp() {
    const user = getCurrentUser();
    if (!user) return;
    
    const course = document.getElementById('appCourse').value.trim();
    const date = document.getElementById('appDate').value;
    const payment = document.getElementById('appPayment').value;
    
    if (!course || !date || !payment) {
        alert('⚠️ Заполните все поля');
        return;
    }
    
    const apps = getApps();
    apps.push({
        id: Date.now(),
        userId: user.login,
        course,
        date,
        payment,
        status: 'Новая',
        review: ''
    });
    setApps(apps);
    
    document.getElementById('appSuccess').style.display = 'block';
    setTimeout(() => document.getElementById('appSuccess').style.display = 'none', 3000);
    
    document.getElementById('appCourse').value = '';
    document.getElementById('appDate').value = '';
    document.getElementById('appPayment').value = '';
}

function renderAdmin() {
    const user = getCurrentUser();
    if (!user || user.login !== 'Admin') {
        window.location.href = 'index.html';
        return;
    }
    
    const apps = getApps();
    const container = document.getElementById('adminApps');
    
    if (apps.length === 0) {
        container.innerHTML = '<p class="empty-msg">📭 Нет заявок</p>';
        return;
    }
    
    let html = `
        <table>
            <thead>
                <tr>
                    <th>№</th>
                    <th>Пользователь</th>
                    <th>Курс</th>
                    <th>Дата начала</th>
                    <th>Способ оплаты</th>
                    <th>Статус</th>
                    <th>Действия</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    apps.forEach((a, i) => {
        const cls = a.status === 'Новая' ? 'status-new' : 
                    a.status === 'Идет обучение' ? 'status-learning' : 'status-done';
        html += `
            <tr>
                <td>${i + 1}</td>
                <td><strong>${a.userId}</strong></td>
                <td>${a.course}</td>
                <td>${a.date}</td>
                <td>${a.payment}</td>
                <td><span class="status ${cls}">${a.status}</span></td>
                <td>
                    <div class="admin-btns">
                        <button class="btn-blue" onclick="changeStatus(${a.id}, 'Идет обучение')" 
                            ${a.status === 'Идет обучение' || a.status === 'Обучение завершено' ? 'disabled' : ''}>
                            Идет обучение
                        </button>
                        <button class="btn-green" onclick="changeStatus(${a.id}, 'Обучение завершено')" 
                            ${a.status === 'Обучение завершено' ? 'disabled' : ''}>
                            Обучение завершено
                        </button>
                    </div>
                </td>
            </tr>
        `;
    });
    
    html += '</tbody></table>';
    container.innerHTML = html;
}

// =============================================
// СМЕНА СТАТУСА (админ)
// =============================================
function changeStatus(appId, newStatus) {
    const apps = getApps();
    const updated = apps.map(a => {
        if (a.id === appId) {
            return { ...a, status: newStatus };
        }
        return a;
    });
    setApps(updated);
    renderAdmin();
}


// Создаем тестовые данные, если их нет
if (!localStorage.getItem(USERS_KEY)) {
    setUsers(DEFAULT_USERS);
}
if (!localStorage.getItem(APPS_KEY)) {
    setApps(DEFAULT_APPS);
}
// Проверяем авторизацию при загрузке
document.addEventListener('DOMContentLoaded', function() {
    const user = checkAuth();
    const page = window.location.pathname.split('/').pop() || 'index.html';
    
    if (page === 'applications.html' && user) {
        renderApplications();
    }
    
    if (page === 'admin.html' && user && user.login === 'Admin') {
        renderAdmin();
    }
});


let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

function showSlide(index) {
    // Скрываем все слайды
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    
    // Показываем нужный
    slides[index].classList.add('active');
    dots[index].classList.add('active');
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
}

function goToSlide(index) {
    currentSlide = index;
    showSlide(currentSlide);
}

// АВТОМАТИЧЕСКОЕ ПЕРЕКЛЮЧЕНИЕ (каждые 4 секунды)
setInterval(nextSlide, 4000);