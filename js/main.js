const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");
const yearEl = document.getElementById("year");
const fadeSections = document.querySelectorAll(".fade-in-up");

if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
        nav.classList.toggle("is-open");
    });
}

if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.15,
        }
    );

    fadeSections.forEach((section) => observer.observe(section));
} else {
    fadeSections.forEach((section) => section.classList.add("is-visible"));
}

