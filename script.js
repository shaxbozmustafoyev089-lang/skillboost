// ===== STUDENTS LOADING =====
document.addEventListener("DOMContentLoaded", () => {
    loadStudents();
    loadCourses();
    initializeTheme();
    initializeScrollEffects();
    initializeStats();
    initializeMobileMenu();
    initializeContactForm();
});

// Load and display students
function loadStudents() {
    const studentsGrid = document.getElementById('studentsGrid');
    if (!studentsGrid) return;

    const urlParams = new URLSearchParams(window.location.search);
    const kurs = urlParams.get('kurs');

    let filteredStudents = Students;
    if (kurs) {
        filteredStudents = Students.filter(student =>
            student.kurs.toLowerCase().includes(kurs.toLowerCase())
        );
    }

    studentsGrid.innerHTML = '';

    filteredStudents.forEach(student => {
        const studentCard = document.createElement('div');
        studentCard.classList.add('student-card');
        studentCard.innerHTML = `
            <img src="${student.rasm}" class="student-image" alt="${student.fio}">
            <div class="student-info">
                <h3 class="student-name">${student.fio}</h3>
                <p class="student-course">${student.kurs}</p>
                <a href="singlPage.html?id=${student.id}" class="student-btn">Batafsil</a>
            </div>
        `;
        studentsGrid.appendChild(studentCard);
    });
}

// Load courses dynamically
function loadCourses() {
    const coursesGrid = document.getElementById('coursesGrid');
    if (!coursesGrid) return;

    const courses = [
        {
            title: 'Kompyuter Savodxonligi',
            description: 'Kompyuter asoslari, Office dasturlari va internet xavfsizligi',
            price: '300,000 UZS',
            image: './logo.jpg'
        },
        {
            title: 'Front-End Development',
            description: 'HTML, CSS, JavaScript va zamonaviy frameworklar',
            price: '500,000 UZS',
            image: './logo.jpg'
        },
        {
            title: 'Python Dasturlash',
            description: 'Python asoslari, Django va ma\'lumotlar tahlili',
            price: '600,000 UZS',
            image: './logo.jpg'
        },
        {
            title: '3DsMax',
            description: '3D modellashtirish va animatsiya yaratish',
            price: '550,000 UZS',
            image: './logo.jpg'
        },
        {
            title: 'Ingliz Tili',
            description: 'Umumiy va IT sohasiga yo\'naltirilgan ingliz tili',
            price: '400,000 UZS',
            image: './logo.jpg'
        },
        {
            title: 'Matematika',
            description: 'Dasturlash uchun matematika va algoritmlar',
            price: '350,000 UZS',
            image: './logo.jpg'
        }
    ];

    coursesGrid.innerHTML = '';

    courses.forEach(course => {
        const courseCard = document.createElement('div');
        courseCard.classList.add('course-card');
        courseCard.innerHTML = `
            <img src="${course.image}" class="course-image" alt="${course.title}">
            <div class="course-content">
                <h3 class="course-title">${course.title}</h3>
                <p class="course-description">${course.description}</p>
                <div class="course-footer">
                    <span class="course-price">${course.price}</span>
                    <button class="course-btn" onclick="showNotification('Ro\\'yxatdan o\\'tish uchun kabinet sahifasiga o\\'ting', 'info')">Ro'yxatdan o'tish</button>
                </div>
            </div>
        `;
        coursesGrid.appendChild(courseCard);
    });
}

// ===== SEARCH FUNCTIONALITY =====
const searchInput = document.getElementById('searchInput');
if (searchInput) {
    searchInput.addEventListener('input', function (e) {
        const searchTerm = e.target.value.toLowerCase();
        const studentCards = document.querySelectorAll('.student-card');

        studentCards.forEach(card => {
            const name = card.querySelector('.student-name').textContent.toLowerCase();
            const course = card.querySelector('.student-course').textContent.toLowerCase();

            if (name.includes(searchTerm) || course.includes(searchTerm)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
}

// ===== COURSE FILTER =====
const filterBtns = document.querySelectorAll('.filter-btn');
filterBtns.forEach(btn => {
    btn.addEventListener('click', function () {
        filterBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');

        const filter = this.getAttribute('data-filter');
        const courseCards = document.querySelectorAll('.course-card');

        courseCards.forEach(card => {
            const title = card.querySelector('.course-title').textContent;

            if (filter === 'all' || title.includes(filter)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// ===== THEME TOGGLE =====
function initializeTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');

    if (!themeToggle) return;

    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-mode');
        themeIcon.textContent = '☀️';
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');

        if (document.body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
            themeIcon.textContent = '☀️';
        } else {
            localStorage.setItem('theme', 'light');
            themeIcon.textContent = '🌙';
        }
    });
}

// ===== BACK TO TOP BUTTON =====
function initializeScrollEffects() {
    const backToTop = document.getElementById('backToTop');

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

// ===== ANIMATED STATISTICS =====
function initializeStats() {
    const statNumbers = document.querySelectorAll('.stat-number');

    const animateStats = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                const duration = 2000;
                const increment = target / (duration / 16);
                let current = 0;

                const updateCount = () => {
                    current += increment;
                    if (current < target) {
                        entry.target.textContent = Math.floor(current);
                        requestAnimationFrame(updateCount);
                    } else {
                        entry.target.textContent = target;
                    }
                };

                updateCount();
                observer.unobserve(entry.target);
            }
        });
    };

    const observer = new IntersectionObserver(animateStats, {
        threshold: 0.5
    });

    statNumbers.forEach(stat => observer.observe(stat));
}

// ===== MOBILE MENU =====
function initializeMobileMenu() {
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.querySelector('.nav-menu');

    if (!mobileToggle || !navMenu) return;

    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileToggle.classList.toggle('active');
    });
}

// ===== CONTACT FORM =====
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');

    if (!contactForm) return;

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showNotification('Xabaringiz yuborildi! Tez orada siz bilan bog\'lanamiz.', 'success');
        contactForm.reset();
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

    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    });

    setTimeout(() => {
        if (document.body.contains(notification)) {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }
    }, 5000);
}

// ===== SMOOTH SCROLL FOR NAVIGATION =====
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

// ===== USER AUTHENTICATION DISPLAY =====
document.addEventListener("DOMContentLoaded", function () {
    const username = localStorage.getItem('username');
    const usernameDisplay = document.getElementById('usernameDisplay');
    const kabinetLink = document.getElementById('kabinetLink');

    if (username && usernameDisplay && kabinetLink) {
        usernameDisplay.textContent = username;
        usernameDisplay.style.display = 'inline-block';
        kabinetLink.textContent = "CHIQISH";
        kabinetLink.onclick = function (e) {
            e.preventDefault();
            localStorage.removeItem('username');
            window.location.href = 'index.html';
        };
    }
});

// ===== LAZY LOADING IMAGES =====
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('img.lazy').forEach(img => {
        imageObserver.observe(img);
    });
}

// ===== ACTIVE NAV LINK ON SCROLL =====
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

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

// Add notification styles to document
if (!document.getElementById('notification-styles')) {
    const styleSheet = document.createElement('style');
    styleSheet.id = 'notification-styles';
    styleSheet.textContent = notificationStyles;
    document.head.appendChild(styleSheet);
}