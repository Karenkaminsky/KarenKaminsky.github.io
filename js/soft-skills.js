
/* =========================================
   SOFT SKILLS - INTERAÇÕES
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const animatedElements = document.querySelectorAll(
        ".soft-skill-card, .practice-card, .soft-section-heading, .soft-closing"
    );

    // Acessibilidade: respeitar preferência por movimento reduzido
    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {

        animatedElements.forEach(element => {
            element.classList.add("visible");
        });

        return;
    }

    // Animação conforme os elementos entram na tela
    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach((entry, index) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("soft-reveal");

                setTimeout(() => {
                    entry.target.classList.add("visible");
                }, index * 60);

                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.12
    });

    animatedElements.forEach(element => {
        observer.observe(element);
    });


/* =========================================
   EFEITO 3D - MOVIMENTO DO PAINEL
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const visual = document.getElementById("soft-visual");
    const scene = document.getElementById("glass-scene");

    if (!visual || !scene) return;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const supportsHover = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;

    if (reducedMotion || !supportsHover) return;

    visual.addEventListener("pointermove", (event) => {

        const rect = visual.getBoundingClientRect();

        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;

        const rotateY = (x - 0.5) * 13;
        const rotateX = (0.5 - y) * 10;

        scene.style.transform = `
            rotateY(${-8 + rotateY}deg)
            rotateX(${3 + rotateX}deg)
        `;

    });

    visual.addEventListener("pointerleave", () => {

        scene.style.transform =
            "rotateY(-8deg) rotateX(3deg)";

    });

});

});
