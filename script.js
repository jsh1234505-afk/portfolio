// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('.theme-icon');
const html = document.documentElement;

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', currentTheme);
updateThemeIcon(currentTheme);

themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
}

// Mobile Navigation Toggle
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Scroll Reveal Animation
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});

// Active Navigation Link Highlighting
const sections = document.querySelectorAll('.section');
const navLinksArray = Array.from(navLinks);

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinksArray.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Add active class styling for nav links
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: var(--accent-primary);
    }
    .nav-link.active::after {
        width: 100%;
    }
`;
document.head.appendChild(style);

// Parallax effect for hero section (optional enhancement)
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroContent = document.querySelector('.hero-content');
    
    if (heroContent && scrolled < window.innerHeight) {
        heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
        heroContent.style.opacity = 1 - (scrolled / window.innerHeight);
    }
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Trigger initial reveal check
    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('active');
        }
    });
    
    // Set initial navbar state
    if (window.pageYOffset > 100) {
        navbar.classList.add('scrolled');
    }
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Mini Game Logic
let targetNumber = 0;
let attempts = 0;
let gameStarted = false;

const guessInput = document.getElementById('guessInput');
const guessButton = document.getElementById('guessButton');
const resetButton = document.getElementById('resetButton');
const gameMessage = document.getElementById('gameMessage');
const gameAttempts = document.getElementById('gameAttempts');
const gameHistory = document.getElementById('gameHistory');

function initGame() {
    targetNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    gameStarted = true;
    gameMessage.textContent = '게임을 시작하세요! 1-100 사이의 숫자를 맞춰보세요.';
    gameAttempts.textContent = '시도 횟수: 0';
    gameHistory.innerHTML = '';
    guessInput.value = '';
    guessInput.disabled = false;
    guessButton.disabled = false;
    console.log('Target number:', targetNumber); // 디버깅용 (나중에 제거 가능)
}

function checkGuess() {
    if (!gameStarted) {
        initGame();
        return;
    }

    const guess = parseInt(guessInput.value);
    
    if (isNaN(guess) || guess < 1 || guess > 100) {
        gameMessage.textContent = '1부터 100 사이의 숫자를 입력해주세요!';
        gameMessage.style.color = 'var(--accent-primary)';
        return;
    }

    attempts++;
    gameAttempts.textContent = `시도 횟수: ${attempts}`;

    const historyItem = document.createElement('div');
    historyItem.className = 'game-history-item';

    if (guess === targetNumber) {
        gameMessage.textContent = `🎉 축하합니다! ${attempts}번 만에 맞췄습니다!`;
        gameMessage.style.color = '#22c55e';
        historyItem.textContent = `${guess} - 정답입니다! 🎉`;
        historyItem.className += ' correct';
        guessInput.disabled = true;
        guessButton.disabled = true;
        gameStarted = false;
    } else if (guess > targetNumber) {
        gameMessage.textContent = '더 작은 숫자입니다!';
        gameMessage.style.color = '#ef4444';
        historyItem.textContent = `${guess} - 너무 큽니다! ⬇️`;
        historyItem.className += ' high';
    } else {
        gameMessage.textContent = '더 큰 숫자입니다!';
        gameMessage.style.color = '#3b82f6';
        historyItem.textContent = `${guess} - 너무 작습니다! ⬆️`;
        historyItem.className += ' low';
    }

    gameHistory.insertBefore(historyItem, gameHistory.firstChild);
    guessInput.value = '';
    guessInput.focus();
}

guessButton.addEventListener('click', checkGuess);
resetButton.addEventListener('click', () => {
    initGame();
    gameMessage.style.color = 'var(--text-primary)';
});

guessInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        checkGuess();
    }
});

// Initialize game on page load
initGame();


