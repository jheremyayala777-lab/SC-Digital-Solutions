
"use strict";

document.addEventListener("DOMContentLoaded", () => {

    // Comprobar si el usuario prefiere reducir las animaciones
    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // Elementos que tendrán animación al aparecer
    const animatedElements = document.querySelectorAll(
        ".reveal, .reveal-left, .reveal-right"
    );

    // Si el dispositivo no admite animaciones, mostrar todo directamente
    if (
        prefersReducedMotion ||
        !("IntersectionObserver" in window)
    ) {
        animatedElements.forEach((element) => {
            element.classList.add("visible");
        });

        document.querySelectorAll(
            ".service-card, .solutions-list > *"
        ).forEach((element) => {
            element.classList.add("visible");
        });

        return;
    }

    // Observador de animaciones
    const animationObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    // Dejar de observar cuando ya apareció
                    observer.unobserve(entry.target);
                }

            });

        },
        {
            root: null,
            rootMargin: "0px 0px -60px 0px",
            threshold: 0.12
        }
    );

    // Activar animaciones de elementos existentes
    animatedElements.forEach((element) => {
        animationObserver.observe(element);
    });

    // Animar tarjetas de servicios
    const serviceCards = document.querySelectorAll(
        ".services-grid .service-card"
    );

    serviceCards.forEach((card, index) => {

        card.classList.add("reveal");

        if (index < 4) {
            card.classList.add(`delay-${index + 1}`);
        }

        animationObserver.observe(card);
    });

    // Animar elementos de la lista de soluciones
    const solutionItems = document.querySelectorAll(
        ".solutions-list > *"
    );

    solutionItems.forEach((item, index) => {

        item.classList.add("reveal");

        if (index < 4) {
            item.classList.add(`delay-${index + 1}`);
        }

        animationObserver.observe(item);
    });

    console.info(
        "SC Digital Solutions: animaciones inicializadas correctamente."
    );

});
