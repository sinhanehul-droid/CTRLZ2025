document.addEventListener("DOMContentLoaded", () => {
    lucide.createIcons();

    // --- Animation Logic ---
    const animatedElements = document.querySelectorAll("[data-animate]");
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    animatedElements.forEach(el => {
        const delay = el.getAttribute('data-delay');
        if (delay) {
            el.style.transitionDelay = `${delay}ms`;
        }
        observer.observe(el);
    });

    // --- NEW FAQ Accordion Logic ---
    const accordionContainer = document.getElementById("faq-accordion");
    if (accordionContainer) {
        accordionContainer.addEventListener("click", (e) => {
            const trigger = e.target.closest(".accordion-trigger");
            if (!trigger) return;

            const content = trigger.nextElementSibling;
            const icon = trigger.querySelector("i[data-lucide='chevron-down']");
            const allContents = accordionContainer.querySelectorAll(".accordion-content");
            const allIcons = accordionContainer.querySelectorAll(".accordion-trigger i");

            const isOpen = content.style.maxHeight && content.style.maxHeight !== "0px";

            // Close all items first
            allContents.forEach(item => item.style.maxHeight = "0px");
            allIcons.forEach(i => i.style.transform = "rotate(0deg)");

            // If the clicked item was not already open, open it
            if (!isOpen) {
                content.style.maxHeight = content.scrollHeight + "px";
                if (icon) {
                    icon.style.transform = "rotate(180deg)";
                }
            }
        });
    }
});