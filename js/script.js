document.addEventListener('DOMContentLoaded', () => {
    document.documentElement.style.scrollBehavior = 'auto';
    const header = document.querySelector('.header');
    const heroSection = document.getElementById('hero');
    const verticalNav = document.querySelector('.vertical-nav');
    const muteBtn = document.getElementById('mute-btn');
    const heroVideo = document.getElementById('hero-video');
    if (muteBtn && heroVideo) {
        const mutedSVG = `
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="hero__volume-icon">
                <path d="M11 5L6 9H2V15H6L11 19V5Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M23 9L17 15" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M17 9L23 15" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`;

        const unmutedSVG = `
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="hero__volume-icon">
                <path d="M11 5L6 9H2V15H6L11 19V5Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M19.07 4.93L19.07 4.93C20.9447 6.80528 21.9979 9.34836 21.9979 12C21.9979 14.6516 20.9447 17.1947 19.07 19.07M15.54 8.46L15.54 8.46C16.4774 9.39764 17.004 10.6692 17.004 12C17.004 13.3308 16.4774 14.6024 15.54 15.54" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`;

        muteBtn.addEventListener('click', () => {
            heroVideo.muted = !heroVideo.muted;
            muteBtn.innerHTML = heroVideo.muted ? mutedSVG : unmutedSVG;
        });
    }

    const showcaseSection = document.getElementById('showcase');
    const showcaseBg = document.querySelectorAll('.showcase__bg-img');
    const themeToggle = document.getElementById('theme-toggle');
    const progressFill = document.getElementById('progress-fill');
    const showcaseCarousel = document.getElementById('showcaseCarousel');
    const carTitle = document.getElementById('car-title');
    const carSubtitle = document.getElementById('car-subtitle');

    let currentCar = 'cyberster';
    let currentTheme = 'day';

    const showcaseData = {
        cyberster: {
            title: 'MG Cyberster',
            subtitle: 'Driven by vision, not convention.',
            images: {
                day: 'assets/images/cyberster-day-full.webp',
                night: 'assets/images/cyberter-night-full.webp'
            }
        },
        m9: {
            title: 'MG M9',
            subtitle: 'Luxury, Sculpted.',
            images: {
                day: 'assets/images/m9-day-full.webp',
                night: 'assets/images/m9-night-full.webp'
            }
        }
    };

    if (showcaseCarousel) {
        showcaseCarousel.addEventListener('slide.bs.carousel', (event) => {
            const nextSlide = event.relatedTarget;
            currentCar = nextSlide.getAttribute('data-car');
            const data = showcaseData[currentCar];

            if (carTitle) carTitle.innerText = data.title;
            if (carSubtitle) carSubtitle.innerText = data.subtitle;

            if (currentCar === 'm9') {
                progressFill.classList.add('showcase__progress-fill--m9-active');
            } else {
                progressFill.classList.remove('showcase__progress-fill--m9-active');
            }
        });
    }

    const toggleTheme = () => {
        currentTheme = currentTheme === 'day' ? 'night' : 'day';
        if (showcaseSection) {
            showcaseSection.classList.toggle('showcase--night-mode');
        }
    };

    themeToggle?.addEventListener('click', toggleTheme);

    if (typeof gsap !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        ScrollTrigger.create({
            start: "top -50",
            onEnter: () => header.classList.add('header--scrolled'),
            onLeaveBack: () => header.classList.remove('header--scrolled'),
        });

        ScrollTrigger.create({
            trigger: "#showcase",
            onEnter: () => {
                header.classList.add('header--light');
                if (verticalNav) verticalNav.classList.add('vertical-nav--light');
                header.classList.remove('header--hidden');
            },
            onLeave: () => {
                header.classList.remove('header--light');
                if (verticalNav) verticalNav.classList.remove('vertical-nav--light');
            },
            onEnterBack: () => {
                header.classList.add('header--light');
                if (verticalNav) verticalNav.classList.add('vertical-nav--light');
                header.classList.remove('header--hidden');
            },
            onLeaveBack: () => {
                header.classList.remove('header--light');
                if (verticalNav) verticalNav.classList.remove('vertical-nav--light');
                header.classList.remove('header--hidden');
            }
        });

        ScrollTrigger.create({
            trigger: "#dealers",
            start: "top 80%",
            end: "bottom center",
            onEnter: () => {
                header.classList.add('header--hidden');
            },
            onEnterBack: () => {
                header.classList.add('header--hidden');
            },
            onLeave: () => {
                header.classList.remove('header--hidden');
            },
            onLeaveBack: () => {
                header.classList.remove('header--hidden');
            }
        });

        ScrollTrigger.create({
            trigger: "#heritage",
            start: "top 80%",
            end: "bottom center",
            onEnter: () => {
                header.classList.remove('header--hidden');
                header.classList.remove('header--light');
                if (verticalNav) verticalNav.classList.remove('vertical-nav--light');
            },
            onEnterBack: () => {
                header.classList.remove('header--hidden');
                header.classList.add('header--visible');
                header.classList.remove('header--light');
                if (verticalNav) verticalNav.classList.remove('vertical-nav--light');
            }
        });

        ScrollTrigger.create({
            trigger: ".footer",
            start: "top 90%",
            onEnter: () => {
                header.classList.add('header--hidden');
                if (verticalNav) verticalNav.classList.remove('vertical-nav--light');
            },
            onLeaveBack: () => {
                header.classList.remove('header--hidden');
                if (verticalNav) verticalNav.classList.add('vertical-nav--light');
            },
        });

        //welcome section
        const welcomeTL = gsap.timeline({
            scrollTrigger: {
                trigger: "#welcome-select",
                start: "top top",
                end: "+=200%",
                pin: true,
                scrub: 1,
                onEnter: () => {
                    header.classList.add('header--hidden');
                    header.classList.remove('header--visible');
                },
                onLeave: () => {
                    header.classList.remove('header--hidden');
                    if (verticalNav) verticalNav.classList.remove('vertical-nav--light');
                },
                onEnterBack: () => {
                    header.classList.add('header--hidden');
                    header.classList.remove('header--visible');
                },
                onLeaveBack: () => {
                    header.classList.remove('header--hidden');
                    if (verticalNav) verticalNav.classList.add('vertical-nav--light');
                }
            }
        });

        welcomeTL.to(".welcome__slide--1", {
            y: -100,
            opacity: 0,
            duration: 1
        })
            .fromTo(".welcome__slide--2",
                { y: 100, opacity: 0, display: 'none' },
                { y: 0, opacity: 1, display: 'flex', duration: 1 },
                "-=0.5"
            );
    }

    //hamburger menu
    const menuToggle = document.getElementById('menu-toggle');
    const menuOverlay = document.getElementById('menu-overlay');
    const navTabs = document.querySelectorAll('.menu-overlay__nav-tab');
    const menuMainContents = document.querySelectorAll('.menu-overlay__main-content');
    const carOptions = document.querySelectorAll('.menu-overlay__car-option');
    const carPreviews = document.querySelectorAll('.menu-overlay__car-preview');

    if (menuToggle && menuOverlay) {
        menuToggle.addEventListener('click', () => {
            const isOpen = menuOverlay.classList.contains('open');
            if (isOpen) {
                menuToggle.classList.remove('header__menu-toggle--active');
                menuOverlay.classList.remove('open');
                if (header) header.classList.remove('header--menu-open');
                document.body.style.overflow = '';
            } else {
                menuToggle.classList.add('header__menu-toggle--active');
                menuOverlay.classList.add('open');
                if (header) header.classList.add('header--menu-open');
                document.body.style.overflow = 'hidden';
            }
        });
    }

    navTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetTab = tab.getAttribute('data-tab');

            navTabs.forEach(t => t.classList.remove('menu-overlay__nav-tab--active'));
            tab.classList.add('menu-overlay__nav-tab--active');

            menuMainContents.forEach(content => {
                content.classList.remove('menu-overlay__main-content--active');
                if (content.id === `tab-${targetTab}`) {
                    content.classList.add('menu-overlay__main-content--active');
                }
            });
        });
    });

    carOptions.forEach(option => {
        option.addEventListener('click', () => {
            const targetCar = option.getAttribute('data-car');

            carOptions.forEach(o => o.classList.remove('menu-overlay__car-option--active'));
            option.classList.add('menu-overlay__car-option--active');

            carPreviews.forEach(preview => {
                preview.classList.remove('menu-overlay__car-preview--active');
                if (preview.id === `details-${targetCar}`) {
                    preview.classList.add('menu-overlay__car-preview--active');
                }
            });
        });
    });

    //ruler logic (done with help from Swiper.js documentation 
    const heritageContainer = document.querySelector('.heritage__slider');
    if (heritageContainer && typeof Swiper !== 'undefined') {
        const rulerTrack = document.getElementById('ruler-track');
        let allTicks = [];
        const TICKS_PER_SLIDE = 21;
        const TICK_SPACING = 17;
        const CENTER_OFFSET_TICK = 100;

        // help and logic taken from Canvas based ruler implementation
        if (rulerTrack) {
            const totalTicks = 350;
            let ticksHTML = '';
            for (let i = 0; i < totalTicks; i++) {
                const relativePos = i - CENTER_OFFSET_TICK;
                const isMajor = relativePos % TICKS_PER_SLIDE === 0;
                ticksHTML += `<div class="heritage__tick ${isMajor ? 'heritage__tick--major' : ''}"></div>`;
            }
            rulerTrack.innerHTML = ticksHTML;
            allTicks = rulerTrack.querySelectorAll('.heritage__tick');
        }

        const heritageSwiper = new Swiper('.heritage__slider', {
            slidesPerView: 'auto',
            centeredSlides: true,
            spaceBetween: 20,
            loop: true,
            grabCursor: true,
            speed: 600,
            watchSlidesProgress: true,
            on: {
                init: function () {
                    updateRulerProgress(this.progress, this.activeIndex);
                },
                progress: function () {
                    updateRulerProgress(this.progress, this.activeIndex);
                },
                setTranslate: function () {
                    updateRulerProgress(this.progress, this.activeIndex);
                },
                slideChange: function () {
                    updateRulerProgress(this.progress, this.activeIndex);
                }
            }
        });

        function updateRulerProgress(progress, activeIndex) {
            if (!rulerTrack || allTicks.length === 0) return;

            const virtualIndex = progress * 7;
            const slideSpacing = TICKS_PER_SLIDE * TICK_SPACING;
            const shiftAmount = (virtualIndex - 2) * -slideSpacing;

            rulerTrack.style.transition = 'none';
            rulerTrack.style.transform = `translateX(calc(-50% + ${shiftAmount}px))`;

            allTicks.forEach(t => t.classList.remove('heritage__tick--active-major'));
            const targetMajorIndex = CENTER_OFFSET_TICK + (activeIndex * TICKS_PER_SLIDE);
            if (allTicks[targetMajorIndex]) {
                allTicks[targetMajorIndex].classList.add('heritage__tick--active-major');
            }
        }
    }

    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            once: true
        });
    }

    //nav dots
    const navDots = document.querySelectorAll('.vertical-nav__dot');
    const sections = ['hero', 'showcase', 'welcome-select', 'dealers', 'heritage', 'footer'];

    if (typeof gsap !== 'undefined' && navDots.length > 0) {
        gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

        sections.forEach((id, index) => {
            const section = document.getElementById(id);
            if (section) {
                ScrollTrigger.create({
                    trigger: section,
                    start: "top center",
                    end: "bottom center",
                    onToggle: self => {
                        if (self.isActive) {
                            navDots.forEach(dot => dot.classList.remove('vertical-nav__dot--active'));
                            navDots[index].classList.add('vertical-nav__dot--active');
                        }
                    }
                });

                navDots[index].addEventListener('click', () => {
                    gsap.to(window, {
                        scrollTo: { y: `#${id}`, autoKill: false },
                        duration: 1.2,
                        ease: 'power4.inOut'
                    });
                });
            }
        });
    }
});
