// Matrix rain effect – subtle, not overwhelming
const canvas = document.getElementById('matrix');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const chars = '01アイウエオカキクケコサシスセソタチツテト0123456789';
const columns = canvas.width / 20;
const drops = Array(Math.floor(columns)).fill(1);

function drawMatrix() {
    ctx.fillStyle = 'rgba(10, 11, 14, 0.045)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = '#0f0';
    ctx.font = '15px "Share Tech Mono", monospace';
    
    for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * 20, drops[i] * 20);
        
        if (drops[i] * 20 > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}
setInterval(drawMatrix, 45);

// Language switch
const langEn = document.getElementById('lang-en');
const langAr = document.getElementById('lang-ar');
const contentEn = document.getElementById('content-en');
const contentAr = document.getElementById('content-ar');

function setLanguage(lang) {
    if (lang === 'en') {
        contentEn.classList.add('active');
        contentAr.classList.remove('active');
        langEn.classList.add('lang-active');
        langAr.classList.remove('lang-active');
        document.documentElement.lang = 'en';
        document.documentElement.dir = 'ltr';
    } else {
        contentAr.classList.add('active');
        contentEn.classList.remove('active');
        langAr.classList.add('lang-active');
        langEn.classList.remove('lang-active');
        document.documentElement.lang = 'ar';
        document.documentElement.dir = 'rtl';
    }
}

langEn.addEventListener('click', () => setLanguage('en'));
langAr.addEventListener('click', () => setLanguage('ar'));

// Fade effect on load
document.body.style.opacity = 0;
document.body.style.transition = 'opacity 0.8s';
window.addEventListener('load', () => {
    document.body.style.opacity = 1;
});

// Terminal-style cursor blink preserved