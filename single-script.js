// ===== SINGLE PAGE JAVASCRIPT =====

// Get student ID from URL
const urlParams = new URLSearchParams(window.location.search);
const studentId = urlParams.get('id');

// DOM Elements
const studentImage = document.getElementById('studentImage');
const studentName = document.getElementById('studentName');
const studentCourse = document.getElementById('studentCourse');
const studentNameFull = document.getElementById('studentNameFull');
const studentCourseFull = document.getElementById('studentCourseFull');
const themeToggle = document.getElementById('themeToggle');
const backToTop = document.getElementById('backToTop');

// ===== LOAD STUDENT DATA =====
document.addEventListener('DOMContentLoaded', () => {
    loadStudentData();
    initializeTheme();
    initializeScrollEffects();
    animateStats();
    animateProgressBars();
});

// Load student information
function loadStudentData() {
    if (!studentId || typeof Students === 'undefined') {
        showError();
        return;
    }

    const student = Students.find(s => s.id == studentId);

    if (!student) {
        showError();
        return;
    }

    // Update page content
    updateStudentInfo(student);

    // Update page title
    document.title = `${student.fio} - SkillBoost`;
}

// Update student information on page
function updateStudentInfo(student) {
    // Update images
    if (studentImage) {
        studentImage.src = student.rasm;
        studentImage.alt = student.fio;
    }

    // Update names
    if (studentName) {
        studentName.textContent = student.fio;
    }

    if (studentNameFull) {
        studentNameFull.textContent = student.fio;
    }

    // Update courses
    if (studentCourse) {
        studentCourse.textContent = student.kurs;
    }

    if (studentCourseFull) {
        studentCourseFull.textContent = student.kurs;
    }
}

// Show error if student not found
function showError() {
    const container = document.querySelector('.student-profile-container');
    if (container) {
        container.innerHTML = `
            <div style="text-align: center; padding: 100px 20px;">
                <div style="font-size: 80px; margin-bottom: 20px;">😕</div>
                <h1 style="font-size: 32px; margin-bottom: 15px;">O'quvchi topilmadi</h1>
                <p style="color: #7f8c8d; margin-bottom: 30px;">Kechirasiz, bu o'quvchi haqida ma'lumot topilmadi.</p>
                <a href="index.html" style="padding: 15px 30px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; text-decoration: none; border-radius: 12px; font-weight: 700; display: inline-block;">Bosh sahifaga qaytish</a>
            </div>
        `;
    }
}

// ===== ANIMATE STATS =====
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-content h3');

    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const stat = entry.target;
                const text = stat.textContent;
                const hasPercent = text.includes('%');
                const targetValue = parseFloat(text);

                if (!isNaN(targetValue)) {
                    let currentValue = 0;
                    const increment = targetValue / 50;
                    const duration = 1500;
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

                observer.unobserve(stat);
            }
        });
    }, observerOptions);

    statNumbers.forEach(stat => observer.observe(stat));
}

// ===== ANIMATE PROGRESS BARS =====
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress-fill');

    const observerOptions = {
        threshold: 0.3
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const width = bar.style.width;
                bar.style.width = '0%';

                setTimeout(() => {
                    bar.style.width = width;
                }, 100);

                observer.unobserve(bar);
            }
        });
    }, observerOptions);

    progressBars.forEach(bar => observer.observe(bar));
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

// ===== SCROLL EFFECTS =====
function initializeScrollEffects() {
    if (!backToTop) return;

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===== SHARE PROFILE =====
function shareProfile() {
    const student = Students.find(s => s.id == studentId);

    if (!student) return;

    const shareData = {
        title: `${student.fio} - SkillBoost`,
        text: `${student.fio} - ${student.kurs} kursi o'quvchisi`,
        url: window.location.href
    };

    // Check if Web Share API is supported
    if (navigator.share) {
        navigator.share(shareData)
            .then(() => showNotification('Profil ulashildi!', 'success'))
            .catch((error) => {
                if (error.name !== 'AbortError') {
                    copyToClipboard();
                }
            });
    } else {
        copyToClipboard();
    }
}

// Copy URL to clipboard
function copyToClipboard() {
    const url = window.location.href;

    if (navigator.clipboard) {
        navigator.clipboard.writeText(url)
            .then(() => showNotification('Havola nusxalandi!', 'success'))
            .catch(() => showNotification('Xatolik yuz berdi', 'error'));
    } else {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = url;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        document.body.appendChild(textArea);
        textArea.select();

        try {
            document.execCommand('copy');
            showNotification('Havola nusxalandi!', 'success');
        } catch (err) {
            showNotification('Xatolik yuz berdi', 'error');
        }

        document.body.removeChild(textArea);
    }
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

// ===== CONTACT ACTIONS =====
const contactItems = document.querySelectorAll('.contact-item');
contactItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const action = item.querySelector('span:last-child').textContent;
        showNotification(`${action} funksiyasi tez orada qo'shiladi`, 'info');
    });
});

// ===== ACHIEVEMENT CLICK =====
const achievementItems = document.querySelectorAll('.achievement-item');
achievementItems.forEach(item => {
    item.addEventListener('click', () => {
        const name = item.querySelector('.achievement-name').textContent;
        const isEarned = item.classList.contains('earned');

        if (isEarned) {
            showNotification(`"${name}" yutuqi olindi! 🎉`, 'success');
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

// ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
const observeElements = () => {
    const elements = document.querySelectorAll('.info-card, .stat-box');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(element);
    });
};

// Initialize animations
setTimeout(observeElements, 100);

// ===== NOTIFICATION STYLES =====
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

// Add notification styles
if (!document.getElementById('single-notification-styles')) {
    const styleSheet = document.createElement('style');
    styleSheet.id = 'single-notification-styles';
    styleSheet.textContent = notificationStyles;
    document.head.appendChild(styleSheet);
}

// ===== CONSOLE MESSAGE =====
console.log('%c👨‍🎓 O\'quvchi Profili', 'font-size: 20px; font-weight: bold; color: #667eea;');
console.log(`%cStudent ID: ${studentId}`, 'color: #7f8c8d;');
