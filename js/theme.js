const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = document.querySelector(".theme-toggle__icon");
const storageKey = "portfolio-theme";

const storedTheme = localStorage.getItem(storageKey);

if (storedTheme === "dark") {
    document.body.dataset.theme = "dark";
    updateIcon("dark");
}

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const nextTheme = document.body.dataset.theme === "dark" ? "light" : "dark";
        document.body.dataset.theme = nextTheme;
        localStorage.setItem(storageKey, nextTheme);
        updateIcon(nextTheme);
    });
}

function updateIcon(mode) {
    if (!themeIcon) return;
    themeIcon.textContent = mode === "dark" ? "🌙" : "☀️";
}

