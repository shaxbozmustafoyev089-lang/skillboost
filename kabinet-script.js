// ===== KABINET JAVASCRIPT =====

// DOM Elements
const loginWrapper = document.getElementById('loginWrapper');
const profileWrapper = document.getElementById('profileWrapper');
const loginForm = document.getElementById('loginForm');
const registerBtn = document.getElementById('registerBtn');
const registerModal = document.getElementById('registerModal');
const closeRegisterModal = document.getElementById('closeRegisterModal');
const registerForm = document.getElementById('registerForm');
const logoutBtn = document.getElementById('logoutBtn');
const togglePassword = document.getElementById('togglePassword');
const alertMessage = document.getElementById('alertMessage');
const themeToggle = document.getElementById('themeToggle');

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    checkUserLogin();
    initializeTheme();
    initializePasswordToggle();
});

// ===== CHECK USER LOGIN =====
function checkUserLogin() {
    const username = localStorage.getItem('username');
    const userData = localStorage.getItem('userData');

    if (username && userData) {
        showProfile(JSON.parse(userData));
    } else {
        showLogin();
    }
}

// ===== SHOW LOGIN =====
function showLogin() {
    loginWrapper.style.display = 'flex';
    profileWrapper.style.display = 'none';
}

// ===== SHOW PROFILE =====
function showProfile(userData) {
    loginWrapper.style.display = 'none';
    profileWrapper.style.display = 'block';

    // Update profile information
    updateProfileData(userData);
}

// ===== LOGIN FORM HANDLER =====
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value;
        const rememberMe = document.getElementById('rememberMe').checked;

        // Validation
        if (!username || !password) {
            showAlert('Iltimos, barcha maydonlarni to\'ldiring!', 'error');
            return;
        }

        if (password.length < 4) {
            showAlert('Parol kamida 4 ta belgidan iborat bo\'lishi kerak!', 'error');
            return;
        }

        // Create user data
        const userData = {
            name: username,
            username: username,
            course: 'Kompyuter Savodxonligi',
            joinDate: new Date().toLocaleDateString('uz-UZ'),
            grade: '4.8',
            attendance: '95',
            status: 'Faol',
            achievements: 3,
            hours: 48
        };

        // Save to localStorage
        localStorage.setItem('username', username);
        localStorage.setItem('userData', JSON.stringify(userData));

        if (rememberMe) {
            localStorage.setItem('rememberMe', 'true');
        }

        // Show success message
        showAlert('Muvaffaqiyatli kirdingiz!', 'success');

        // Show profile after short delay
        setTimeout(() => {
            showProfile(userData);
        }, 1000);
    });
}

// ===== REGISTER BUTTON =====
if (registerBtn) {
    registerBtn.addEventListener('click', () => {
        registerModal.classList.add('active');
    });
}

// ===== CLOSE REGISTER MODAL =====
if (closeRegisterModal) {
    closeRegisterModal.addEventListener('click', () => {
        registerModal.classList.remove('active');
    });
}

// Close modal when clicking outside
if (registerModal) {
    registerModal.addEventListener('click', (e) => {
        if (e.target === registerModal) {
            registerModal.classList.remove('active');
        }
    });
}

// ===== REGISTER FORM HANDLER =====
if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('regName').value.trim();
        const username = document.getElementById('regUsername').value.trim();
        const password = document.getElementById('regPassword').value;
        const course = document.getElementById('regCourse').value;

        // Validation
        if (!name || !username || !password || !course) {
            showAlert('Iltimos, barcha maydonlarni to\'ldiring!', 'error');
            return;
        }

        if (password.length < 4) {
            showAlert('Parol kamida 4 ta belgidan iborat bo\'lishi kerak!', 'error');
            return;
        }

        // Create user data
        const userData = {
            name: name,
            username: username,
            course: course,
            joinDate: new Date().toLocaleDateString('uz-UZ'),
            grade: '0.0',
            attendance: '0',
            status: 'Yangi',
            achievements: 0,
            hours: 0
        };

        // Save to localStorage
        localStorage.setItem('username', username);
        localStorage.setItem('userData', JSON.stringify(userData));

        // Close modal
        registerModal.classList.remove('active');
        registerForm.reset();

        // Show success message
        showAlert('Ro\'yxatdan o\'tdingiz! Xush kelibsiz!', 'success');

        // Show profile after short delay
        setTimeout(() => {
            showProfile(userData);
        }, 1000);
    });
}

// ===== UPDATE PROFILE DATA =====
function updateProfileData(userData) {
    // Welcome message
    document.getElementById('welcomeMessage').textContent = `Xush kelibsiz, ${userData.name}!`;

    // Avatar initial
    const initial = userData.name.charAt(0).toUpperCase();
    document.getElementById('avatarInitial').textContent = initial;

    // Course badge
    document.getElementById('courseBadge').textContent = `📚 ${userData.course}`;

    // Stats
    document.getElementById('profileGrade').textContent = userData.grade;
    document.getElementById('profileAttendance').textContent = `${userData.attendance}%`;
    document.getElementById('profileAchievements').textContent = userData.achievements || 3;
    document.getElementById('profileHours').textContent = userData.hours || 48;

    // Personal information
    document.getElementById('profileName').textContent = userData.name;
    document.getElementById('profileCourse').textContent = userData.course;
    document.getElementById('profileDate').textContent = userData.joinDate;
    document.getElementById('profileStatus').textContent = userData.status;

    // Animate stats
    animateStats();
}

// ===== ANIMATE STATS =====
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-content h3');

    statNumbers.forEach(stat => {
        const text = stat.textContent;
        const hasPercent = text.includes('%');
        const targetValue = parseFloat(text);

        if (!isNaN(targetValue)) {
            let currentValue = 0;
            const increment = targetValue / 50;
            const duration = 1000;
            const stepTime = duration / 50;

            const counter = setInterval(() => {
                currentValue += increment;
                if (currentValue >= targetValue) {
                    currentValue = targetValue;
                    clearInterval(counter);
                }

                if (hasPercent) {
                    stat.textContent = Math.floor(currentValue) + '%';
                } else {
                    stat.textContent = currentValue % 1 === 0 ? currentValue : currentValue.toFixed(1);
                }
            }, stepTime);
        }
    });
}

// ===== LOGOUT =====
if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
        if (confirm('Rostdan ham chiqmoqchimisiz?')) {
            localStorage.removeItem('username');
            localStorage.removeItem('userData');
            showAlert('Tizimdan chiqdingiz', 'success');
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
        }
    });
}

// ===== PASSWORD TOGGLE =====
function initializePasswordToggle() {
    if (togglePassword) {
        togglePassword.addEventListener('click', () => {
            const passwordInput = document.getElementById('password');
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            togglePassword.textContent = type === 'password' ? '👁️' : '🙈';
        });
    }
}

// ===== SHOW ALERT =====
function showAlert(message, type = 'success') {
    if (!alertMessage) return;

    alertMessage.textContent = message;
    alertMessage.className = `alert-message ${type} show`;

    setTimeout(() => {
        alertMessage.classList.remove('show');
    }, 5000);
}

// ===== THEME TOGGLE =====
function initializeTheme() {
    if (!themeToggle) return;

    // Check saved theme
    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggle.textContent = '☀️';
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');

        if (document.body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
            themeToggle.textContent = '☀️';
        } else {
            localStorage.setItem('theme', 'light');
            themeToggle.textContent = '🌙';
        }
    });
}

// ===== QUICK ACTIONS =====
const actionButtons = document.querySelectorAll('.action-btn');
actionButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const action = btn.querySelector('span:last-child').textContent;
        showAlert(`${action} bo'limi tez orada qo'shiladi`, 'info');
    });
});

// ===== EDIT PROFILE =====
const editButtons = document.querySelectorAll('.btn-edit');
editButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        showAlert('Tahrirlash funksiyasi tez orada qo\'shiladi', 'info');
    });
});

// ===== VIEW ALL ACTIVITIES =====
const viewAllButtons = document.querySelectorAll('.btn-view-all');
viewAllButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        showAlert('Barcha faoliyatlar sahifasi tez orada qo\'shiladi', 'info');
    });
});

// ===== FORGOT PASSWORD =====
const forgotPasswordLink = document.querySelector('.forgot-password');
if (forgotPasswordLink) {
    forgotPasswordLink.addEventListener('click', (e) => {
        e.preventDefault();
        const email = prompt('Email manzilingizni kiriting:');
        if (email && email.includes('@')) {
            showAlert('Parolni tiklash havolasi emailingizga yuborildi', 'success');
        } else if (email) {
            showAlert('Noto\'g\'ri email manzil', 'error');
        }
    });
}

// ===== AVATAR UPLOAD =====
const avatarUpload = document.querySelector('.avatar-upload');
if (avatarUpload) {
    avatarUpload.addEventListener('click', () => {
        showAlert('Rasm yuklash funksiyasi tez orada qo\'shiladi', 'info');
    });
}

// ===== ACHIEVEMENT BADGES =====
const achievementBadges = document.querySelectorAll('.achievement-badge');
achievementBadges.forEach(badge => {
    badge.addEventListener('click', () => {
        const name = badge.querySelector('.achievement-name').textContent;
        const isEarned = badge.classList.contains('earned');

        if (isEarned) {
            showAlert(`"${name}" yutuqini oldingiz! Tabriklaymiz! 🎉`, 'success');
        } else {
            showAlert(`"${name}" yutuqini olish uchun davom eting!`, 'info');
        }
    });
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== AUTO-FILL FOR DEMO =====
// Uncomment for testing
/*
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('username')) {
        document.getElementById('username').value = 'demo_user';
        document.getElementById('password').value = '1234';
    }
});
*/

// ===== NOTIFICATION STYLES =====
const notificationStyles = `
.alert-message.info {
    background: #d1ecf1;
    color: #0c5460;
    border: 1px solid #bee5eb;
}
`;

// Add styles if not already present
if (!document.getElementById('kabinet-notification-styles')) {
    const styleSheet = document.createElement('style');
    styleSheet.id = 'kabinet-notification-styles';
    styleSheet.textContent = notificationStyles;
    document.head.appendChild(styleSheet);
}

// ===== CONSOLE MESSAGE =====
console.log('%c🎓 SkillBoost Shaxsiy Kabinet', 'font-size: 20px; font-weight: bold; color: #667eea;');
console.log('%cDemo Login: username: demo_user, password: 1234', 'color: #7f8c8d;');
