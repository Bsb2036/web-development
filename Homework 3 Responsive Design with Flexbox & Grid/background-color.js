const colorStorageKey = "portfolio-background-color";
const colorButtons = document.querySelectorAll("[data-background-color]");
const resetButton = document.querySelector("[data-reset-background]");

function applyBackgroundColor(color) {
    document.body.style.background = color;
    document.documentElement.style.setProperty("--page-base", color);

    if (resetButton) {
        resetButton.classList.remove("is-selected");
        resetButton.setAttribute("aria-pressed", "false");
    }

    colorButtons.forEach((button) => {
        const isSelected = button.dataset.backgroundColor === color;
        button.classList.toggle("is-selected", isSelected);
        button.setAttribute("aria-pressed", String(isSelected));
    });
}

colorButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const color = button.dataset.backgroundColor;
        applyBackgroundColor(color);
        localStorage.setItem(colorStorageKey, color);
    });
});

if (resetButton) {
    resetButton.addEventListener("click", () => {
        document.body.style.removeProperty("background");
        document.documentElement.style.removeProperty("--page-base");
        localStorage.removeItem(colorStorageKey);

        colorButtons.forEach((button) => {
            button.classList.remove("is-selected");
            button.setAttribute("aria-pressed", "false");
        });
        resetButton.classList.add("is-selected");
        resetButton.setAttribute("aria-pressed", "true");
    });
}

const savedColor = localStorage.getItem(colorStorageKey);
if (savedColor) {
    applyBackgroundColor(savedColor);
} else if (resetButton) {
    resetButton.classList.add("is-selected");
    resetButton.setAttribute("aria-pressed", "true");
}
