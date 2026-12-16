const selfDestructButton = document.querySelector("[data-self-destruct]");
const explosionColors = ["#ef4444", "#facc15", "#3b82f6", "#8b5cf6", "#fff7db"];
const explosionAudioUrl = new URL(
    "freesound_community-hq-explosion-6288.mp3",
    document.currentScript.src
);
let explosionInProgress = false;
let explosionAudio = null;

async function playExplosionSound() {
    try {
        if (!explosionAudio) {
            explosionAudio = new Audio(explosionAudioUrl.href);
            explosionAudio.preload = "auto";
        }

        if (!explosionAudio.paused) {
            explosionAudio.pause();
        }
        explosionAudio.currentTime = 0;
        explosionAudio.volume = 0.45;
        await explosionAudio.play();
    } catch (error) {
        selfDestructButton.title = `Explosion sound could not play: ${error.message}`;
    }
}

function triggerPageExplosion() {
    if (explosionInProgress) return;

    explosionInProgress = true;
    selfDestructButton.disabled = true;
    selfDestructButton.textContent = "Rebuilding...";
    selfDestructButton.title = "Playing the supplied explosion sound at a capped volume.";
    playExplosionSound();
    document.body.classList.add("self-destruct-active");

    const overlay = document.createElement("div");
    overlay.className = "self-destruct-overlay";
    overlay.setAttribute("aria-hidden", "true");

    const message = document.createElement("span");
    message.className = "self-destruct-message";
    message.textContent = "KABOOM!";
    overlay.append(message);

    for (let index = 0; index < 32; index += 1) {
        const angle = (Math.PI * 2 * index) / 32;
        const distance = Math.max(window.innerWidth, window.innerHeight) * (0.35 + Math.random() * 0.4);
        const particle = document.createElement("span");
        particle.className = "explosion-particle";
        particle.style.setProperty("--particle-size", `${8 + Math.random() * 14}px`);
        particle.style.setProperty("--particle-color", explosionColors[index % explosionColors.length]);
        particle.style.setProperty("--particle-x", `${Math.cos(angle) * distance}px`);
        particle.style.setProperty("--particle-y", `${Math.sin(angle) * distance}px`);
        particle.style.setProperty("--particle-rotation", `${Math.random() * 900 - 450}deg`);
        overlay.append(particle);
    }

    const pagePieces = document.querySelectorAll(
        ".site-header, .page-shell .content-card, .page-shell article, .site-footer"
    );
    pagePieces.forEach((piece) => {
        piece.style.setProperty("--burst-x", `${Math.random() * 700 - 350}px`);
        piece.style.setProperty("--burst-y", `${Math.random() * 700 - 350}px`);
        piece.style.setProperty("--burst-rotation", `${Math.random() * 100 - 50}deg`);
        piece.classList.add("self-destruct-piece");
    });

    document.body.append(overlay);

    window.setTimeout(() => {
        document.body.classList.remove("self-destruct-active");
        pagePieces.forEach((piece) => {
            piece.classList.remove("self-destruct-piece");
            piece.style.removeProperty("--burst-x");
            piece.style.removeProperty("--burst-y");
            piece.style.removeProperty("--burst-rotation");
        });
        overlay.remove();
        selfDestructButton.disabled = false;
        selfDestructButton.textContent = "Self-destruct";
        explosionInProgress = false;
        selfDestructButton.focus();
    }, 1200);
}

if (selfDestructButton) {
    selfDestructButton.addEventListener("click", triggerPageExplosion);
}
