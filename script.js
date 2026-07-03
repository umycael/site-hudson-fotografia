document.addEventListener('DOMContentLoaded', () => {
    
    // 1. ELEMENTOS GLOBAIS
    const navbar = document.getElementById('navbar');
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link, .nav-cta-btn');
    const heroContent = document.querySelector('.hero-content');

    const aboutSection = document.querySelector('.about-section');
    const aboutImg = document.querySelector('.about-img');
    const decorativeBorder = document.querySelector('.decorative-border');

    // 2. SCROLL, SMART HEADER E PARALLAX
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
        const currentScrollY = window.scrollY;
        const windowHeight = window.innerHeight;

        if (currentScrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        if (!navMenu.classList.contains('active')) {
            if (currentScrollY > lastScrollY && currentScrollY > 150) {
                navbar.classList.add('nav-hidden');
            } else {
                navbar.classList.remove('nav-hidden');
            }
        }

        if (heroContent && currentScrollY <= windowHeight) {
            const yPos = currentScrollY * 0.4; 
            const opacity = 1 - (currentScrollY / (windowHeight * 0.5));
            heroContent.style.transform = `translateY(${yPos}px)`;
            heroContent.style.opacity = Math.max(opacity, 0); 
        }

        if (aboutSection && aboutImg && decorativeBorder) {
            const rect = aboutSection.getBoundingClientRect();
            
            if (rect.top <= windowHeight && rect.bottom >= 0) {
                const scrollProgress = 1 - (rect.bottom / (windowHeight + rect.height));
                
                const imgMove = (scrollProgress - 0.5) * 60;
                const borderMove = (scrollProgress - 0.5) * -100;
                
                aboutImg.style.setProperty('--parallax-y', `${imgMove}px`);
                decorativeBorder.style.setProperty('--parallax-y', `${borderMove}px`);
            }
        }

        lastScrollY = currentScrollY;
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);

    // 3. MENU MOBILE
    const toggleMenu = () => {
        const isActive = navMenu.classList.contains('active');
        
        navMenu.classList.toggle('active');
        menuToggle.classList.toggle('active');
        menuToggle.setAttribute('aria-expanded', !isActive);
        
        if (!isActive) {
            document.body.style.overflow = 'hidden'; 
        } else {
            document.body.style.overflow = ''; 
        }
    };

    menuToggle.addEventListener('click', toggleMenu);

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                toggleMenu();
            }
        });
    });

    // 4. LÓGICA DO SLIDER HERO
    const slides = document.querySelectorAll('.slide');
    const nextBtn = document.querySelector('.next-btn');
    const prevBtn = document.querySelector('.prev-btn');
    
    if (slides.length > 0 && nextBtn && prevBtn) {
        let currentSlideIndex = 0; 
        let slideInterval;
        const timePerSlide = 5000; 

        const goToSlide = (index) => {
            slides[currentSlideIndex].classList.remove('active');
            
            currentSlideIndex = index;
            
            if (currentSlideIndex >= slides.length) currentSlideIndex = 0;
            if (currentSlideIndex < 0) currentSlideIndex = slides.length - 1;
            
            slides[currentSlideIndex].classList.add('active');
        };

        const nextSlide = () => goToSlide(currentSlideIndex + 1);
        const prevSlide = () => goToSlide(currentSlideIndex - 1);

        const startTimer = () => {
            slideInterval = setInterval(nextSlide, timePerSlide);
        };

        const resetTimer = () => {
            clearInterval(slideInterval);
            startTimer();
        };

        nextBtn.addEventListener('click', () => {
            nextSlide();
            resetTimer();
        });

        prevBtn.addEventListener('click', () => {
            prevSlide();
            resetTimer();
        });

        startTimer();
    }

    // 5. OBSERVER PARA ANIMAÇÕES
    const revealElements = document.querySelectorAll('.reveal-on-scroll');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, {
        root: null,
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // 6. SWIPER DE PORTFÓLIO
    const portfolioSwipers = document.querySelectorAll('.portfolio-swiper');
  
    portfolioSwipers.forEach((swiperEl) => {
        const outerWrapper = swiperEl.closest('.swiper-outer-wrapper');
        const prevSwiperBtn = outerWrapper ? outerWrapper.querySelector('.portfolio-arrow-prev') : null;
        const nextSwiperBtn = outerWrapper ? outerWrapper.querySelector('.portfolio-arrow-next') : null;
        const paginationEl = swiperEl.querySelector('.portfolio-pagination');
  
        if (typeof Swiper !== 'undefined') {
            new Swiper(swiperEl, {
                slidesPerView: 'auto',
                centeredSlides: true,
                loop: true,
                speed: 800,
                grabCursor: true,
                spaceBetween: 20,
                lazy: true,
                preloadImages: false,
                watchSlidesProgress: true,
                pagination: {
                    el: paginationEl,
                    clickable: true,
                },
                navigation: {
                    prevEl: prevSwiperBtn,
                    nextEl: nextSwiperBtn,
                },
                breakpoints: {
                    1024: {
                        spaceBetween: 30,
                    }
                }
            });
        }
    });
});