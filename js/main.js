
"use strict";

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // ELEMENTOS PRINCIPALES
    // =====================================

    const header = document.querySelector("#header");
    const menuToggle = document.querySelector("#menu-toggle");
    const navMenu = document.querySelector("#nav-menu");
    const backToTop = document.querySelector(".back-to-top");

    // =====================================
    // MENÚ DE NAVEGACIÓN
    // =====================================

    if (menuToggle && navMenu) {

        // Abrir y cerrar menú
        menuToggle.addEventListener("click", () => {

            const isOpen = navMenu.classList.toggle("active");

            menuToggle.classList.toggle("active", isOpen);
            menuToggle.setAttribute("aria-expanded", String(isOpen));

        });

        // Cerrar menú al seleccionar una sección
        navMenu.querySelectorAll("a").forEach((link) => {

            link.addEventListener("click", () => {

                navMenu.classList.remove("active");
                menuToggle.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");

            });

        });

        // Cerrar menú con Escape
        document.addEventListener("keydown", (event) => {

            if (event.key === "Escape") {

                navMenu.classList.remove("active");
                menuToggle.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");

            }

        });

    }

    // =====================================
    // EFECTOS DEL HEADER AL DESPLAZARSE
    // =====================================

    const handleScroll = () => {

        const scrollPosition = window.scrollY;

        if (header) {
            header.classList.toggle("scrolled", scrollPosition > 50);
        }

        if (backToTop) {
            backToTop.classList.toggle("visible", scrollPosition > 400);
        }

    };

    window.addEventListener("scroll", handleScroll, {
        passive: true
    });

    handleScroll();

    // =====================================
    // BOTÓN VOLVER ARRIBA
    // =====================================

    if (backToTop) {

        backToTop.addEventListener("click", (event) => {

            event.preventDefault();

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }

    // =====================================
    // AÑO AUTOMÁTICO DEL FOOTER
    // =====================================

    const currentYear = document.querySelector("#current-year");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    // =====================================
    // DESPLAZAMIENTO SUAVE DE ENLACES
    // =====================================

    document.querySelectorAll('a[href^="#"]').forEach((link) => {

        link.addEventListener("click", (event) => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });

    // =====================================
    // AÑO Y FUNCIONES INICIALIZADAS
    // =====================================

    console.info(
        "SC Digital Solutions: funciones principales inicializadas."
    );

});
