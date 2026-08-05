// frontend/public/js/modules/swiperInit.js

export function initSwiper() {
    if (typeof Swiper === 'undefined') return;

    const swiperElement = document.querySelector('.mySwiper') || document.querySelector('.swiper');
    if (!swiperElement) return;

    new Swiper(swiperElement, {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        effect: 'slide',
        grabCursor: true,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
            dynamicBullets: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        keyboard: {
            enabled: true,
        },
    });
}