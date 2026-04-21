// Mobile Menu Toggle
function toggleMenu() {
    const navMenu = document.getElementById('nav-menu');
    navMenu.classList.toggle('active');
}

// Smooth Scroll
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

// Header Scroll Effect
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.padding = '0.5rem 2rem';
    } else {
        header.style.padding = '1rem 2rem';
    }
});

// Animation on Scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.about-card, .activity-card, .challenge-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// Simple Challenges Functions
function startQuiz() {
    const questions = [
        {
            question: "ما هو الرد المناسب عندما يدخل شخص أكبر سنًا الغرفة؟",
            options: ["أهلاً", "مرحباً", "السلام عليكم", "كل الخيارات صحيحة"],
            answer: 2
        },
        {
            question: "كيف يجب أن تجلس في مجلس إماراتي تقليدي؟",
            options: ["مستلقياً", "متواضعاً مع الركبتين مرفوعتين قليلاً", "متكئاً على الجدار", "كما تشاء"],
            answer: 1
        },
        {
            question: "ما هو أفضل طريقة للترحيب بضيف جديد؟",
            options: ["مصافحة قوية", "إيماءة من بعيد", "مصافحة خفيفة مع ابتسامة", "تجاهل حتى يقترب"],
            answer: 2
        }
    ];

    let score = 0;
    for (let i = 0; i < questions.length; i++) {
        const q = questions[i];
        const answer = prompt(`${q.question}\n\n${q.options.map((opt, idx) => `${idx + 1}. ${opt}`).join('\n')}\n\nأدخل رقم الإجابة:`);
        if (parseInt(answer) - 1 === q.answer) {
            score++;
        }
    }
    alert(`انتهيت من الاختبار! نتيجتك: ${score}/${questions.length}`);
}

function startConversationSim() {
    const scenarios = [
        "شخص يسألك عن الوقت في الشارع.",
        "صديق يخبرك بنجاحه في الامتحان.",
        "جار يطلب مساعدتك في حمل حقيبة ثقيلة."
    ];

    const responses = [
        "أرد بلطف ووضوح.",
        "تهنئه بحرارة وتظهر الفرح.",
        "تقبل المساعدة بابتسامة ومساعدته."
    ];

    for (let i = 0; i < scenarios.length; i++) {
        alert(`السيناريو: ${scenarios[i]}\n\nالرد المناسب: ${responses[i]}`);
    }
    alert("انتهت المحاكاة! تذكر دائمًا الرد بلباقة واحترام.");
}

function startGreetingChallenge() {
    const greetings = [
        "السلام عليكم - الرد: وعليكم السلام",
        "صباح الخير - الرد: صباح النور",
        "مساء الخير - الرد: مساء الخير والرحمة"
    ];

    let correct = 0;
    for (let greet of greetings) {
        const parts = greet.split(' - الرد: ');
        const userResponse = prompt(`كيف ترد على: "${parts[0]}"؟`);
        if (userResponse && userResponse.trim().toLowerCase() === parts[1].toLowerCase()) {
            correct++;
        } else {
            alert(`الرد الصحيح: ${parts[1]}`);
        }
    }
    alert(`انتهى التحدي! أجبت بشكل صحيح على ${correct}/${greetings.length}`);
}

// Newsletter Form Handler
document.addEventListener('DOMContentLoaded', function() {
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value.trim();
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('يرجى إدخال بريد إلكتروني صحيح');
                return;
            }
            
            // Simulate subscription
            alert('شكراً لاشتراكك! ستتلقى آخر التحديثات على بريدك الإلكتروني.');
            this.reset();
        });
    }

    // Contact Form Handler
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Simple validation
            if (!data.name || !data.email || !data.subject || !data.message) {
                alert('يرجى ملء جميع الحقول');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(data.email)) {
                alert('يرجى إدخال بريد إلكتروني صحيح');
                return;
            }
            
            // Simulate form submission
            alert('شكراً لك! تم إرسال رسالتك بنجاح. سنتواصل معك قريباً.');
            this.reset();
        });
    }
});

// Contact Form Handler
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const data = Object.fromEntries(formData);
    
    // Simple validation
    if (!data.name || !data.email || !data.subject || !data.message) {
        alert('يرجى ملء جميع الحقول');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        alert('يرجى إدخال بريد إلكتروني صحيح');
        return;
    }
    
    // Simulate form submission
    alert('شكراً لك! تم إرسال رسالتك بنجاح. سنتواصل معك قريباً.');
    this.reset();
});

// QR Code Generation
document.addEventListener('DOMContentLoaded', function() {
    // Generate YouTube QR Code
    const youtubeQrContainer = document.getElementById('qr-youtube');
    if (youtubeQrContainer) {
        new QRCode(youtubeQrContainer, {
            text: 'https://www.youtube.com/watch?v=oIcpVxQqy8E',
            width: 200,
            height: 200,
            colorDark: '#00a76f',
            colorLight: '#ffffff',
            correctLevel: QRCode.CorrectLevel.H
        });
    }

    // Generate Website QR Code
    const websiteQrContainer = document.getElementById('qr-website');
    if (websiteQrContainer) {
        new QRCode(websiteQrContainer, {
            text: window.location.origin + window.location.pathname,
            width: 200,
            height: 200,
            colorDark: '#00a76f',
            colorLight: '#ffffff',
            correctLevel: QRCode.CorrectLevel.H
        });
    }
});