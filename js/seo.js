
"use strict";

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // INFORMACIÓN SEO DE LA EMPRESA
    // =====================================

    const SEO = {
        title: "SC Digital Solutions | Soluciones Tecnológicas",
        description:
            "Desarrollamos páginas web, software a medida, automatizaciones e inteligencia artificial para impulsar negocios y empresas.",
        keywords:
            "SC Digital Solutions, desarrollo web, software a medida, automatización, inteligencia artificial, soluciones tecnológicas, Cusco, Perú",
        image: "assets/img/logo-sc-digital.png",
        email: "jheremyayala777@gmail.com",
        phone: "+51931386222"
    };

    // =====================================
    // FUNCIÓN PARA CREAR O ACTUALIZAR META
    // =====================================

    function setMeta(attribute, key, content) {

        let element = document.querySelector(
            `meta[${attribute}="${key}"]`
        );

        if (!element) {
            element = document.createElement("meta");
            element.setAttribute(attribute, key);
            document.head.appendChild(element);
        }

        element.setAttribute("content", content);
    }

    // =====================================
    // TÍTULO Y DESCRIPCIÓN
    // =====================================

    document.title = SEO.title;

    setMeta("name", "description", SEO.description);
    setMeta("name", "keywords", SEO.keywords);
    setMeta("name", "author", "SC Digital Solutions");
    setMeta("name", "robots", "index, follow");

    // =====================================
    // OPEN GRAPH - FACEBOOK Y REDES
    // =====================================

    setMeta("property", "og:type", "website");
    setMeta("property", "og:title", SEO.title);
    setMeta("property", "og:description", SEO.description);
    setMeta("property", "og:image", SEO.image);
    setMeta("property", "og:locale", "es_PE");

    // =====================================
    // TWITTER / X
    // =====================================

    setMeta("name", "twitter:card", "summary");
    setMeta("name", "twitter:title", SEO.title);
    setMeta("name", "twitter:description", SEO.description);
    setMeta("name", "twitter:image", SEO.image);

    // =====================================
    // COLOR DEL NAVEGADOR
    // =====================================

    setMeta("name", "theme-color", "#07111f");

    // =====================================
    // DATOS ESTRUCTURADOS PARA GOOGLE
    // =====================================

    const structuredData = {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "SC Digital Solutions",
        "description": SEO.description,
        "email": SEO.email,
        "telephone": SEO.phone,
        "logo": SEO.image,
        "address": {
            "@type": "PostalAddress",
            "addressLocality": "Cusco",
            "addressCountry": "PE"
        },
        "areaServed": [
            {
                "@type": "Country",
                "name": "Perú"
            }
        ],
        "knowsAbout": [
            "Desarrollo web",
            "Desarrollo de software",
            "Automatización",
            "Inteligencia artificial",
            "Integración de sistemas"
        ]
    };

    let schemaScript = document.querySelector(
        'script[type="application/ld+json"]'
    );

    if (!schemaScript) {
        schemaScript = document.createElement("script");
        schemaScript.type = "application/ld+json";
        document.head.appendChild(schemaScript);
    }

    schemaScript.textContent = JSON.stringify(structuredData);

    console.info(
        "SC Digital Solutions: configuración SEO inicializada."
    );

});
