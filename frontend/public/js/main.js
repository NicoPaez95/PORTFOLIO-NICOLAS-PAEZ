// frontend/public/js/main.js
import { initSwiper } from './modules/swiperInit.js';

function initApp() {
    // 1. Swiper initialization
    // 1. Inicialización de Swiper
    initSwiper();

    // 2. Mobile hamburger menu logic
    // 2. Lógica del menú hamburguesa móvil
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const mobileNav = document.getElementById('mobile-nav');

    if (hamburgerBtn && mobileNav) {
        // Toggle to open / close the menu
        // Toggle para abrir / cerrar el menú
        hamburgerBtn.addEventListener('click', () => {
            mobileNav.classList.toggle('is-active');
            hamburgerBtn.classList.toggle('is-active');
        });

        // Automatically closes the menu when clicking any link
        // Cierra el menú automáticamente al hacer clic en cualquier enlace
        const navLinks = mobileNav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileNav.classList.remove('is-active');
                hamburgerBtn.classList.remove('is-active');
            });
        });

    }
    // 3. Back button logic (Seguro y libre de inline event handlers)
    const backBtn = document.getElementById('btn-volver');
    if (backBtn) {
        backBtn.addEventListener('click', () => {
            window.history.back();
        });
    }
}

// Execute when the DOM is ready
// Ejecutar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}