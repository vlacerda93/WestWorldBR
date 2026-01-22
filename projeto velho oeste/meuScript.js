document.addEventListener('DOMContentLoaded', function () {
    // Carrossel slide sem barra!
    const wrapper = document.querySelector('.carousel-wrapper');
    const carousel = document.querySelector('.characters-carousel');
    const cards = document.querySelectorAll('.character-card');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    let currentIndex = 0;
    let cardsVisible = getCardsVisible();

    function getCardsVisible() {
        if (window.innerWidth < 900) return 1;
        else if (window.innerWidth < 1200) return 2;
        else return 3;
    }

    function updateCarousel() {
        cardsVisible = getCardsVisible();
        const cardWidth = cards[0].offsetWidth + 32; // 32px = gap 2rem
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
    updateCarousel();

    // Modal characters, etc.
    // ... (se quiser incluir, mantenha igual seu JS anterior)
});
