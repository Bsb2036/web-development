const colorStorageKey = "portfolio-background-color";
const colorButtons = document.querySelectorAll("[data-background-color]");

function applyBackgroundColor(color) {
    document.body.style.background = color;
    document.documentElement.style.setProperty("--page-base", color);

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

const savedColor = localStorage.getItem(colorStorageKey);
if (savedColor) {
    applyBackgroundColor(savedColor);
}
