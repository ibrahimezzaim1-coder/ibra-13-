
        // Canvas Background Animation
        const canvas = document.getElementById('techCanvas');
        const ctx = canvas.getContext('2d');
        const navTranslations = {
    en: { home: "Home", about: "About", services: "Services", team: "Team", tech: "Technologies", contact: "Contact" },
    fr: { home: "Accueil", about: "À Propos", services: "Services", team: "Équipe", tech: "Technologies", contact: "Contact" },
    ar: { home: "الرئيسية", about: "من نحن", services: "خدماتنا", team: "الفريق", tech: "التقنيات", contact: "اتصل بنا" }
};

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const particles = [];
        const particleCount = 80;
        

        function Particle(){
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.radius = Math.random() * 2 + 1;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
        }

        for(let i=0;i<particleCount;i++){
            particles.push(new Particle());
        }

        function animate(){
            ctx.clearRect(0,0,canvas.width,canvas.height);
            
            particles.forEach(p => {
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI*2);
                ctx.fillStyle = "#000000";
                ctx.fill();
                p.x += p.vx;
                p.y += p.vy;
                
                if(p.x<0||p.x>canvas.width) p.vx*=-1;
                if(p.y<0||p.y>canvas.height) p.vy*=-1;
            });

            for(let i=0;i<particles.length;i++){
                for(let j=i+1;j<particles.length;j++){
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx*dx + dy*dy);
                    if(dist<120){
                        ctx.beginPath();
                        ctx.strokeStyle = 'rgba(0,0,0,0.1)';
                        ctx.lineWidth = 1;
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }
            
            requestAnimationFrame(animate);
        }
        animate();

        window.addEventListener('resize', ()=>{
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            
            particles.length = 0;
            for(let i=0;i<particleCount;i++){
                particles.push(new Particle());
            }
        });

        // Main JavaScript
        document.addEventListener('DOMContentLoaded', function() {
            const cube = document.getElementById('cube');
            const rotateBtn = document.getElementById('rotateBtn');
            const pauseBtn = document.getElementById('pauseBtn');
            const interactBtn = document.getElementById('interactBtn');
            const darkModeToggle = document.getElementById('darkModeToggle');
            const mobileMenuBtn = document.getElementById('mobileMenuBtn');
            const mainNav = document.getElementById('mainNav');
            const navLinks = document.querySelectorAll('.nav-link');
            const langButtons = document.querySelectorAll('.lang-btn');
            const langContents = document.querySelectorAll('.lang-content');
            const contactForm = document.getElementById('contactForm');
            
            let isAutoRotating = true;
            let isDragging = false;
            let previousMousePosition = { x: 0, y: 0 };
            let cubeRotation = { x: 0, y: 0 };
            let isInteractiveMode = false;
            let currentLang = 'en';
            
            // Dark Mode Toggle
            darkModeToggle.addEventListener('click', function() {
                document.body.classList.toggle('dark-mode');
                const icon = this.querySelector('i');
                if (document.body.classList.contains('dark-mode')) {
                    icon.classList.remove('fa-moon');
                    icon.classList.add('fa-sun');
                    localStorage.setItem('darkMode', 'enabled');
                } else {
                    icon.classList.remove('fa-sun');
                    icon.classList.add('fa-moon');
                    localStorage.setItem('darkMode', 'disabled');
                }
            });
            
            // Restore dark mode
            if (localStorage.getItem('darkMode') === 'enabled') {
                document.body.classList.add('dark-mode');
                darkModeToggle.querySelector('i').classList.remove('fa-moon');
                darkModeToggle.querySelector('i').classList.add('fa-sun');
            }
            
            // Language switcher
            function setLanguage(lang) {
                currentLang = lang;
                
                
                langButtons.forEach(btn => {
                    btn.classList.remove('active');
                    if (btn.getAttribute('data-lang') === lang) {
                        btn.classList.add('active');
                    }
                });
                
                langContents.forEach(content => {
                    content.classList.remove('active');
                    if (content.classList.contains(lang)) {
                        content.classList.add('active');
                    }
                });
                
                if (lang === 'ar') {
                    document.body.setAttribute('dir', 'rtl');
                    document.documentElement.setAttribute('lang', 'ar');
                } else {
                    document.body.removeAttribute('dir');
                    document.documentElement.setAttribute('lang', lang);
                }
                
                localStorage.setItem('language', lang);
            }
            
            langButtons.forEach(button => {
                button.addEventListener('click', function() {
                    const lang = this.getAttribute('data-lang');
                    setLanguage(lang);
                });
            });
            
            // Restore language
            const savedLang = localStorage.getItem('language') || 'en';
            setLanguage(savedLang);
            
            // Cube controls
            rotateBtn.addEventListener('click', function() {
                cube.style.animation = 'rotateCube 25s infinite linear';
                cube.style.cursor = 'grab';
                isAutoRotating = true;
                isInteractiveMode = false;
                interactBtn.innerHTML = '<i class="fas fa-hand-pointer"></i><span>Interactif</span>';
            });
            
            pauseBtn.addEventListener('click', function() {
                cube.style.animation = 'none';
                cube.style.cursor = 'default';
                isAutoRotating = false;
                isInteractiveMode = false;
            });
            
            interactBtn.addEventListener('click', function() {
                if (!isInteractiveMode) {
                    cube.style.animation = 'none';
                    cube.style.cursor = 'grab';
                    isInteractiveMode = true;
                    isAutoRotating = false;
                    this.innerHTML = '<i class="fas fa-hand-rock"></i><span>Rotation</span>';
                    
                    cubeRotation = { x: 0, y: 0 };
                    cube.style.transform = 'rotateX(0) rotateY(0)';
                } else {
                    cube.style.animation = 'rotateCube 25s infinite linear';
                    cube.style.cursor = 'default';
                    isInteractiveMode = false;
                    isAutoRotating = true;
                    this.innerHTML = '<i class="fas fa-hand-pointer"></i><span>Interactif</span>';
                }
            });
            
            // Interactive cube rotation
            cube.addEventListener('mousedown', function(e) {
                if (isInteractiveMode) {
                    isDragging = true;
                    previousMousePosition = { x: e.clientX, y: e.clientY };
                    cube.style.cursor = 'grabbing';
                    e.preventDefault();
                }
            });
            
            document.addEventListener('mousemove', function(e) {
                if (isDragging && isInteractiveMode) {
                    const deltaX = e.clientX - previousMousePosition.x;
                    const deltaY = e.clientY - previousMousePosition.y;
                    
                    cubeRotation.y += deltaX * 0.5;
                    cubeRotation.x -= deltaY * 0.5;
                    
                    cube.style.transform = `rotateX(${cubeRotation.x}deg) rotateY(${cubeRotation.y}deg)`;
                    
                    previousMousePosition = { x: e.clientX, y: e.clientY };
                }
            });
            
            document.addEventListener('mouseup', function() {
                if (isDragging) {
                    isDragging = false;
                    cube.style.cursor = 'grab';
                }
            });
            
            // Touch support for mobile
            cube.addEventListener('touchstart', function(e) {
                if (isInteractiveMode && e.touches.length === 1) {
                    isDragging = true;
                    previousMousePosition = { 
                        x: e.touches[0].clientX, 
                        y: e.touches[0].clientY 
                    };
                    cube.style.animation = 'none';
                    isAutoRotating = false;
                }
            });
            
            document.addEventListener('touchmove', function(e) {
                if (isDragging && isInteractiveMode && e.touches.length === 1) {
                    const deltaX = e.touches[0].clientX - previousMousePosition.x;
                    const deltaY = e.touches[0].clientY - previousMousePosition.y;
                    
                    cubeRotation.y += deltaX * 0.5;
                    cubeRotation.x -= deltaY * 0.5;
                    
                    cube.style.transform = `rotateX(${cubeRotation.x}deg) rotateY(${cubeRotation.y}deg)`;
                    
                    previousMousePosition = { 
                        x: e.touches[0].clientX, 
                        y: e.touches[0].clientY 
                    };
                    
                    e.preventDefault();
                }
            });
            
            document.addEventListener('touchend', function() {
                isDragging = false;
            });
            
            // Hover pause
            cube.addEventListener('mouseenter', function() {
                if (isAutoRotating && !isInteractiveMode) {
                    cube.style.animationPlayState = 'paused';
                }
            });
            
            cube.addEventListener('mouseleave', function() {
                if (isAutoRotating && !isInteractiveMode) {
                    cube.style.animationPlayState = 'running';
                }
            });
            
            // Mobile menu
            mobileMenuBtn.addEventListener('click', function() {
                mainNav.classList.toggle('active');
                this.innerHTML = mainNav.classList.contains('active') 
                    ? '<i class="fas fa-times"></i>' 
                    : '<i class="fas fa-bars"></i>';
            });
            
            // Close mobile menu on link click
            navLinks.forEach(link => {
                link.addEventListener('click', function() {
                    mainNav.classList.remove('active');
                    mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
                    
                    navLinks.forEach(l => l.classList.remove('active'));
                    this.classList.add('active');
                });
            });
            
            // Scroll animations
            const fadeElements = document.querySelectorAll('.fade-in-up');
            const techItems = document.querySelectorAll('.tech-item');
            
            function checkScroll() {
                fadeElements.forEach(element => {
                    const elementTop = element.getBoundingClientRect().top;
                    const windowHeight = window.innerHeight;
                    
                    if (elementTop < windowHeight - 100) {
                        element.classList.add('visible');
                    }
                });
                
                techItems.forEach((item, index) => {
                    const itemTop = item.getBoundingClientRect().top;
                    const windowHeight = window.innerHeight;
                    
                    if (itemTop < windowHeight - 100) {
                        setTimeout(() => {
                            item.classList.add('visible');
                        }, index * 100);
                    }
                });
            }
            
            window.addEventListener('scroll', checkScroll);
            checkScroll();
            
            // Contact form
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const messages = {
                    'en': 'Message sent successfully! We\'ll get back to you within 24 hours.',
                    'fr': 'Message envoyé avec succès ! Nous vous répondrons dans les 24 heures.',
                    'ar': 'تم إرسال الرسالة بنجاح! سوف نعود إليك خلال 24 ساعة.'
                };
                
                alert(messages[currentLang]);
                contactForm.reset();
            });
            
            // Smooth scrolling
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    const targetId = this.getAttribute('href');
                    if (targetId === '#') return;
                    
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        window.scrollTo({
                            top: targetElement.offsetTop - 80,
                            behavior: 'smooth'
                        });
                    }
                });
            });
            
            // Active nav link on scroll
            window.addEventListener('scroll', function() {
                let current = '';
                const sections = document.querySelectorAll('section');
                const navHeight = 80;
                
                sections.forEach(section => {
                    const sectionTop = section.offsetTop;
                    const sectionHeight = section.clientHeight;
                    
                    if (pageYOffset >= sectionTop - navHeight) {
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
            
            // Team names animation
            const teamNames = document.querySelectorAll('.team-name-item');
            teamNames.forEach(name => {
                name.addEventListener('mouseenter', function() {
                    this.style.transform = 'scale(1.2)';
                    this.style.opacity = '1';
                    this.style.boxShadow = '0 10px 30px rgba(0,0,0,0.2)';
                });
                
                name.addEventListener('mouseleave', function() {
                    this.style.transform = '';
                    this.style.boxShadow = '';
                    this.style.opacity = '0.8';
                });
            });
        });
        
    
