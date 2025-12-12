const form = document.getElementById("contact-form");

if (form) {
    const status = form.querySelector(".form-status");

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const formData = new FormData(form);
        const entries = Object.fromEntries(formData.entries());

        if (!entries.name || !entries.email || !entries.message) {
            updateStatus("Please fill out all required fields.", true);
            return;
        }

        if (!/\S+@\S+\.\S+/.test(entries.email)) {
            updateStatus("Enter a valid email address.", true);
            return;
        }

        form.reset();
        updateStatus("Message sent! I’ll reply soon.", false);
    });

    function updateStatus(message, isError) {
        if (status) {
            status.textContent = message;
            status.style.color = isError ? "#ff6b6b" : "var(--color-primary)";
        }
    }
}

