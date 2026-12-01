const form = document.querySelector("[data-contact-form]");

if (form) {
    const fields = [...form.querySelectorAll("input[required], textarea[required]")];
    const errorSummary = form.querySelector("[data-form-error]");
    const status = form.querySelector("[data-form-status]");
    const messages = {
        "contact-name": "Please enter your name.",
        "contact-email": "Please enter your email address.",
        "contact-subject": "Please enter a subject.",
        "contact-message": "Please enter a message."
    };

    form.noValidate = true;

    function validateField(field) {
        const error = document.getElementById(`${field.id}-error`);
        let message = "";

        if (field.validity.valueMissing) {
            message = messages[field.id];
        } else if (field.validity.typeMismatch) {
            message = "Enter a valid email address, such as name@example.com.";
        }

        field.setAttribute("aria-invalid", String(Boolean(message)));
        error.textContent = message;
        error.hidden = !message;
        return !message;
    }

    function updateErrorSummary() {
        if (errorSummary.hidden) {
            return;
        }

        const invalidCount = fields.filter((field) => !validateField(field)).length;
        if (invalidCount === 0) {
            errorSummary.textContent = "";
            errorSummary.hidden = true;
            return;
        }

        errorSummary.textContent = `Please correct ${invalidCount === 1 ? "the highlighted field" : "the highlighted fields"} before continuing.`;
    }

    fields.forEach((field) => {
        field.addEventListener("blur", () => validateField(field));
        field.addEventListener("input", () => {
            if (field.getAttribute("aria-invalid") === "true") {
                validateField(field);
                updateErrorSummary();
            }
        });
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const invalidFields = fields.filter((field) => !validateField(field));

        if (invalidFields.length > 0) {
            errorSummary.textContent = `Please correct ${invalidFields.length === 1 ? "the highlighted field" : "the highlighted fields"} before continuing.`;
            errorSummary.hidden = false;
            errorSummary.focus();
            status.textContent = "";
            return;
        }

        errorSummary.hidden = true;
        status.textContent = "Opening your email app with your message.";

        const data = new FormData(form);
        const subject = encodeURIComponent(`${data.get("subject")} - message from ${data.get("name")}`);
        const body = encodeURIComponent(
            `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nSubject: ${data.get("subject")}\n\n${data.get("message")}`
        );

        window.location.href = `mailto:bbono@my.campus.edu?subject=${subject}&body=${body}`;
    });
}
