/**
 * 个人简历网站 - 主脚本
 * 功能：暗黑模式、汉堡菜单、平滑滚动、表单验证、技能条动画
 */

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initNavToggle();
    initSmoothScroll();
    initSkillAnimation();
    initFormValidation();
});

// ========== 暗黑模式 ==========
function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('theme') || 'light';

    document.documentElement.setAttribute('data-theme', savedTheme);

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });
}

// ========== 汉堡菜单 ==========
function initNavToggle() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.querySelector('.nav__menu');
    const navLinks = document.querySelectorAll('.nav__link');

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

// ========== 平滑滚动 ==========
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ========== 技能条滚动动画 ==========
function initSkillAnimation() {
    const skillBars = document.querySelectorAll('.skill__progress');
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progress = entry.target;
                const width = progress.getAttribute('data-progress') + '%';
                progress.style.setProperty('--progress-width', width);
                progress.classList.add('animated');
                observer.unobserve(progress);
            }
        });
    }, observerOptions);

    skillBars.forEach(bar => observer.observe(bar));
}

// ========== 表单验证 ==========
function initFormValidation() {
    const form = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');

    const validators = {
        name: (value) => {
            if (!value.trim()) return '请输入姓名';
            if (value.trim().length < 2) return '姓名至少 2 个字符';
            return '';
        },
        email: (value) => {
            if (!value.trim()) return '请输入邮箱';
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) return '请输入有效的邮箱地址';
            return '';
        },
        message: (value) => {
            if (!value.trim()) return '请输入留言';
            if (value.trim().length < 10) return '留言至少 10 个字符';
            return '';
        }
    };

    function showError(input, errorEl, message) {
        input.classList.add('error');
        errorEl.textContent = message;
    }

    function clearError(input, errorEl) {
        input.classList.remove('error');
        errorEl.textContent = '';
    }

    nameInput.addEventListener('blur', () => {
        const error = validators.name(nameInput.value);
        error ? showError(nameInput, nameError, error) : clearError(nameInput, nameError);
    });

    emailInput.addEventListener('blur', () => {
        const error = validators.email(emailInput.value);
        error ? showError(emailInput, emailError, error) : clearError(emailInput, emailError);
    });

    messageInput.addEventListener('blur', () => {
        const error = validators.message(messageInput.value);
        error ? showError(messageInput, messageError, error) : clearError(messageInput, messageError);
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const nameErr = validators.name(nameInput.value);
        const emailErr = validators.email(emailInput.value);
        const messageErr = validators.message(messageInput.value);

        if (nameErr) showError(nameInput, nameError, nameErr);
        else clearError(nameInput, nameError);

        if (emailErr) showError(emailInput, emailError, emailErr);
        else clearError(emailInput, emailError);

        if (messageErr) showError(messageInput, messageError, messageErr);
        else clearError(messageInput, messageError);

        if (!nameErr && !emailErr && !messageErr) {
            alert('感谢您的留言！我会尽快回复。');
            form.reset();
        }
    });
}
