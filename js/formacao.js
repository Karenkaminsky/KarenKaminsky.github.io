
document.addEventListener("DOMContentLoaded", () => {

    const animatedElements = document.querySelectorAll(
        ".academic-item, " +
        ".formation-section-heading, " +
        ".formation-footer-message"
    );

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        animatedElements.forEach(element => {
            element.classList.add("reveal");
            observer.observe(element);
        });
    } else {
        animatedElements.forEach(element => element.classList.add("visible"));
    }
});
