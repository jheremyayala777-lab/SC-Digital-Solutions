
"use strict";

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // DATOS DE CONTACTO
    // =====================================

    const CONTACT = {
        whatsapp: "51931386222",
        phone: "+51931386222",
        email: "jheremyayala777@gmail.com"
    };

    // Mensaje predeterminado
    const message =
        "Hola, SC Digital Solutions. Me gustaría obtener información sobre sus servicios tecnológicos.";

    const whatsappURL =
        `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;

    // =====================================
    // TODOS LOS BOTONES DE WHATSAPP
    // =====================================

    const whatsappLinks = document.querySelectorAll(
        'a[href*="wa.me"], a[href*="api.whatsapp.com"], .whatsapp-float, .whatsapp-message'
    );

    whatsappLinks.forEach((link) => {

        link.href = whatsappURL;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

    });

    // =====================================
    // LLAMADAS TELEFÓNICAS
    // =====================================

    document.querySelectorAll(
        'a[href^="tel:"], .phone-link'
    ).forEach((link) => {

        link.href = `tel:${CONTACT.phone}`;

    });

    // =====================================
    // CORREO ELECTRÓNICO
    // =====================================

    document.querySelectorAll(
        'a[href^="mailto:"], .email-link'
    ).forEach((link) => {

        link.href = `mailto:${CONTACT.email}`;

    });

    // =====================================
    // COPIAR CORREO
    // =====================================

    document.querySelectorAll(".copy-email").forEach((button) => {

        button.addEventListener("click", async () => {

            try {

                await navigator.clipboard.writeText(CONTACT.email);

                const originalText = button.textContent;
                button.textContent = "Correo copiado";

                setTimeout(() => {
                    button.textContent = originalText;
                }, 2000);

            } catch (error) {

                window.location.href = `mailto:${CONTACT.email}`;

            }

        });

    });

    console.info(
        "SC Digital Solutions: contactos configurados correctamente."
    );

});
