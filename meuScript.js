document.addEventListener('DOMContentLoaded', function () {
    // Inicializa todos os carrosséis da página
    const wrappers = document.querySelectorAll('.carousel-wrapper');

    wrappers.forEach(function (wrapper) {
        const carousel = wrapper.querySelector('.characters-carousel');
        const cards = wrapper.querySelectorAll('.character-card');
        const prevBtn = wrapper.querySelector('.prev-btn');
        const nextBtn = wrapper.querySelector('.next-btn');

        if (!carousel || !prevBtn || !nextBtn || cards.length === 0) return;

        let currentIndex = 0;
        let cardsVisible = getCardsVisible();

        function getCardsVisible() {
            if (window.innerWidth < 900) return 1;
            else if (window.innerWidth < 1200) return 2;
            else return 3;
        }

        function updateCarousel() {
            cardsVisible = getCardsVisible();
            const cardWidth = cards[0].offsetWidth + 32; // 32px = gap 2rem (margin/gap)
            // Máximo índice para não deixar espaço vazio no final
            const maxIndex = Math.max(0, cards.length - cardsVisible);
            if (currentIndex > maxIndex) currentIndex = maxIndex;
            const offset = currentIndex * cardWidth;
            carousel.style.transform = `translateX(-${offset}px)`;
        }

        prevBtn.addEventListener('click', function () {
            currentIndex = Math.max(0, currentIndex - 1);
            updateCarousel();
        });

        nextBtn.addEventListener('click', function () {
            const maxIndex = Math.max(0, cards.length - cardsVisible);
            currentIndex = Math.min(maxIndex, currentIndex + 1);
            updateCarousel();
        });

        window.addEventListener('resize', updateCarousel);
        
        // Inicialização
        updateCarousel();
    });

    // Scroll Reveal Observer
    const revealElements = document.querySelectorAll('.reveal');
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // Theme Toggle Logic
    const themeToggleBtn = document.getElementById('themeToggle');
    if (themeToggleBtn) {
        if (localStorage.getItem('theme') === 'delos') {
            document.body.classList.add('delos-mode');
            themeToggleBtn.innerText = 'WestWorld Mode';
        }

        themeToggleBtn.addEventListener('click', () => {
            document.body.classList.toggle('delos-mode');
            if (document.body.classList.contains('delos-mode')) {
                localStorage.setItem('theme', 'delos');
                themeToggleBtn.innerText = 'WestWorld Mode';
            } else {
                localStorage.setItem('theme', 'dark');
                themeToggleBtn.innerText = 'Delos Mode';
            }
        });
    }
});
