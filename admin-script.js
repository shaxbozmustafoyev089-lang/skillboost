// ===== ADMIN AUTHENTICATION =====
const ADMIN_CREDENTIALS = {
    username: 'admin',
    password: 'admin123'
};

// Check if admin is logged in
document.addEventListener('DOMContentLoaded', () => {
    const isAdminLoggedIn = localStorage.getItem('adminLoggedIn');

    if (isAdminLoggedIn === 'true') {
        showDashboard();
    } else {
        showLoginScreen();
    }
});

// Login form handler
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const username = document.getElementById('adminUsername').value;
        const password = document.getElementById('adminPassword').value;

        if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
            localStorage.setItem('adminLoggedIn', 'true');
            localStorage.setItem('adminUsername', username);
            showDashboard();
            showNotification('Xush kelibsiz, Admin!', 'success');
        } else {
            showNotification('Login yoki parol noto\'g\'ri!', 'error');
        }
    });
}

// Logout handler
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('adminLoggedIn');
        localStorage.removeItem('adminUsername');
        showLoginScreen();
        showNotification('Tizimdan chiqdingiz', 'info');
    });
}

function showLoginScreen() {
    document.getElementById('loginScreen').style.display = 'flex';
    document.getElementById('adminDashboard').style.display = 'none';
}

function showDashboard() {
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('adminDashboard').style.display = 'flex';

    const adminName = localStorage.getItem('adminUsername');
    if (adminName) {
        document.getElementById('adminName').textContent = adminName;
    }

    loadDashboardData();
}

// ===== NAVIGATION =====
const navItems = document.querySelectorAll('.nav-item');
const pages = {
    'dashboard': document.getElementById('dashboardPage'),
    'students': document.getElementById('studentsPage'),
    'courses': document.getElementById('coursesPage'),
    'analytics': document.getElementById('analyticsPage'),
    'settings': document.getElementById('settingsPage')
};

navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();

        // Remove active class from all nav items
        navItems.forEach(nav => nav.classList.remove('active'));

        // Add active class to clicked item
        item.classList.add('active');

        // Hide all pages
        Object.values(pages).forEach(page => {
            if (page) page.style.display = 'none';
        });

        // Show selected page
        const pageName = item.getAttribute('data-page');
        if (pages[pageName]) {
            pages[pageName].style.display = 'block';
            document.getElementById('pageTitle').textContent = getPageTitle(pageName);
        }

        // Load page-specific data
        if (pageName === 'students') {
            loadStudentsTable();
        }
    });
});

function getPageTitle(pageName) {
    const titles = {
        'dashboard': 'Dashboard',
        'students': 'O\'quvchilar',
        'courses': 'Kurslar',
        'analytics': 'Statistika',
        'settings': 'Sozlamalar'
    };
    return titles[pageName] || 'Dashboard';
}

// ===== DASHBOARD DATA =====
function loadDashboardData() {
    // Load total students count
    if (typeof Students !== 'undefined') {
        document.getElementById('totalStudents').textContent = Students.length;
        loadRecentStudents();
        loadCourseDistribution();
    }
}

function loadRecentStudents() {
    const recentStudentsContainer = document.getElementById('recentStudents');
    if (!recentStudentsContainer || typeof Students === 'undefined') return;

    recentStudentsContainer.innerHTML = '';

    // Show last 5 students
    const recentStudents = Students.slice(-5).reverse();

    recentStudents.forEach(student => {
        const studentItem = document.createElement('div');
        studentItem.className = 'student-item';
        studentItem.innerHTML = `
            <img src="${student.rasm}" alt="${student.fio}" class="student-avatar">
            <div class="student-details">
                <h4>${student.fio}</h4>
                <p>${student.kurs}</p>
            </div>
        `;
        recentStudentsContainer.appendChild(studentItem);
    });
}

function loadCourseDistribution() {
    const distributionContainer = document.getElementById('courseDistribution');
    if (!distributionContainer || typeof Students === 'undefined') return;

    // Count students by course
    const courseCounts = {};
    Students.forEach(student => {
        courseCounts[student.kurs] = (courseCounts[student.kurs] || 0) + 1;
    });

    distributionContainer.innerHTML = '';

    // Get total students for percentage calculation
    const totalStudents = Students.length;

    Object.entries(courseCounts).forEach(([course, count]) => {
        const percentage = (count / totalStudents) * 100;

        const courseBar = document.createElement('div');
        courseBar.className = 'course-bar';
        courseBar.innerHTML = `
            <div class="course-bar-header">
                <span>${course}</span>
                <span>${count} o'quvchi</span>
            </div>
            <div class="course-bar-progress">
                <div class="course-bar-fill" style="width: ${percentage}%"></div>
            </div>
        `;
        distributionContainer.appendChild(courseBar);
    });
}

// ===== STUDENTS TABLE =====
function loadStudentsTable() {
    const tableBody = document.getElementById('studentsTableBody');
    if (!tableBody || typeof Students === 'undefined') return;

    tableBody.innerHTML = '';

    Students.forEach(student => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${student.id}</td>
            <td><img src="${student.rasm}" alt="${student.fio}" class="student-img"></td>
            <td>${student.fio}</td>
            <td>${student.kurs}</td>
            <td class="table-actions">
                <button class="btn-edit" onclick="editStudent(${student.id})">Tahrirlash</button>
                <button class="btn-delete" onclick="deleteStudent(${student.id})">O'chirish</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// ===== STUDENT SEARCH =====
const studentSearch = document.getElementById('studentSearch');
if (studentSearch) {
    studentSearch.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const rows = document.querySelectorAll('#studentsTableBody tr');

        rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            row.style.display = text.includes(searchTerm) ? '' : 'none';
        });
    });
}

// ===== ADD STUDENT MODAL =====
const addStudentBtn = document.getElementById('addStudentBtn');
const addStudentModal = document.getElementById('addStudentModal');
const closeModal = document.getElementById('closeModal');
const cancelBtn = document.getElementById('cancelBtn');
const addStudentForm = document.getElementById('addStudentForm');

if (addStudentBtn) {
    addStudentBtn.addEventListener('click', () => {
        addStudentModal.classList.add('active');
    });
}

if (closeModal) {
    closeModal.addEventListener('click', () => {
        addStudentModal.classList.remove('active');
    });
}

if (cancelBtn) {
    cancelBtn.addEventListener('click', () => {
        addStudentModal.classList.remove('active');
    });
}

if (addStudentForm) {
    addStudentForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('studentName').value;
        const course = document.getElementById('studentCourse').value;
        const image = document.getElementById('studentImage').value;

        // In a real application, this would send data to a server
        // For now, we'll just add it to the Students array
        if (typeof Students !== 'undefined') {
            const newStudent = {
                id: Students.length + 1,
                fio: name,
                kurs: course,
                rasm: image
            };

            Students.push(newStudent);

            // Reload the table
            loadStudentsTable();
            loadDashboardData();

            // Close modal and reset form
            addStudentModal.classList.remove('active');
            addStudentForm.reset();

            showNotification('O\'quvchi muvaffaqiyatli qo\'shildi!', 'success');
        }
    });
}

// Close modal when clicking outside
if (addStudentModal) {
    addStudentModal.addEventListener('click', (e) => {
        if (e.target === addStudentModal) {
            addStudentModal.classList.remove('active');
        }
    });
}

// ===== STUDENT ACTIONS =====
function editStudent(id) {
    showNotification('Tahrirlash funksiyasi tez orada qo\'shiladi', 'info');
}

function deleteStudent(id) {
    if (confirm('Rostdan ham bu o\'quvchini o\'chirmoqchimisiz?')) {
        if (typeof Students !== 'undefined') {
            const index = Students.findIndex(s => s.id === id);
            if (index > -1) {
                Students.splice(index, 1);
                loadStudentsTable();
                loadDashboardData();
                showNotification('O\'quvchi o\'chirildi', 'success');
            }
        }
    }
}

// ===== THEME TOGGLE =====
const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
    // Check saved theme
    if (localStorage.getItem('adminTheme') === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggle.textContent = '☀️';
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');

        if (document.body.classList.contains('dark-mode')) {
            localStorage.setItem('adminTheme', 'dark');
            themeToggle.textContent = '☀️';
        } else {
            localStorage.setItem('adminTheme', 'light');
            themeToggle.textContent = '🌙';
        }
    });
}

// ===== MOBILE MENU TOGGLE =====
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const sidebar = document.querySelector('.sidebar');

if (mobileMenuToggle && sidebar) {
    mobileMenuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('active');
    });

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 992) {
            if (!sidebar.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
                sidebar.classList.remove('active');
            }
        }
    });
}

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.classList.add('show');
    }, 10);

    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    });

    setTimeout(() => {
        if (document.body.contains(notification)) {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Add notification styles
const notificationStyles = `
.notification {
    position: fixed;
    top: 20px;
    right: 20px;
    background: white;
    padding: 15px 20px;
    border-radius: 12px;
    box-shadow: 0 5px 20px rgba(0,0,0,0.2);
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-width: 300px;
    transform: translateX(400px);
    transition: transform 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    z-index: 9999;
}

.notification.show {
    transform: translateX(0);
}

.notification-success {
    border-left: 5px solid #2ecc71;
}

.notification-error {
    border-left: 5px solid #e74c3c;
}

.notification-info {
    border-left: 5px solid #3498db;
}

.notification-close {
    background: none;
    border: none;
    font-size: 24px;
    cursor: pointer;
    color: #7f8c8d;
    padding: 0 5px;
    margin-left: 15px;
}

.notification-close:hover {
    color: #e74c3c;
}

body.dark-mode .notification {
    background-color: #2d2d2d;
    color: #e0e0e0;
}
`;

if (!document.getElementById('notification-styles')) {
    const styleSheet = document.createElement('style');
    styleSheet.id = 'notification-styles';
    styleSheet.textContent = notificationStyles;
    document.head.appendChild(styleSheet);
}

// ===== INITIALIZE ON LOAD =====
window.addEventListener('load', () => {
    if (localStorage.getItem('adminLoggedIn') === 'true') {
        loadDashboardData();
    }
});
