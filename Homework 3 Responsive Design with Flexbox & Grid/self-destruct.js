const selfDestructButton = document.querySelector("[data-self-destruct]");
const explosionColors = ["#ef4444", "#facc15", "#3b82f6", "#8b5cf6", "#fff7db"];
let explosionInProgress = false;
let explosionAudioContext = null;

async function playCartoonSirenSound() {
    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextConstructor) {
        selfDestructButton.title = "Siren sound is unavailable in this browser.";
        return;
    }

    try {
        explosionAudioContext = explosionAudioContext || new AudioContextConstructor();
        await explosionAudioContext.resume();
        if (explosionAudioContext.state !== "running") {
            throw new Error("Your browser did not allow audio playback.");
        }

        const context = explosionAudioContext;
        const now = context.currentTime;
        const masterGain = context.createGain();
        masterGain.gain.setValueAtTime(0.32, now);
        const compressor = context.createDynamicsCompressor();
        compressor.threshold.setValueAtTime(-8, now);
        compressor.knee.setValueAtTime(6, now);
        compressor.ratio.setValueAtTime(12, now);
        compressor.attack.setValueAtTime(0.005, now);
        compressor.release.setValueAtTime(0.12, now);
        masterGain.connect(compressor);
        compressor.connect(context.destination);

        const siren = context.createOscillator();
        siren.type = "triangle";
        siren.frequency.setValueAtTime(480, now);
        siren.frequency.exponentialRampToValueAtTime(780, now + 0.26);
        siren.frequency.exponentialRampToValueAtTime(480, now + 0.52);
        siren.frequency.setValueAtTime(480, now + 0.62);
        siren.frequency.exponentialRampToValueAtTime(780, now + 0.88);
        siren.frequency.exponentialRampToValueAtTime(480, now + 1.14);

        const sirenEnvelope = context.createGain();
        sirenEnvelope.gain.setValueAtTime(0, now);
        sirenEnvelope.gain.linearRampToValueAtTime(0.22, now + 0.04);
        sirenEnvelope.gain.setValueAtTime(0.22, now + 0.47);
        sirenEnvelope.gain.linearRampToValueAtTime(0.001, now + 0.52);
        sirenEnvelope.gain.setValueAtTime(0.001, now + 0.62);
        sirenEnvelope.gain.linearRampToValueAtTime(0.22, now + 0.67);
        sirenEnvelope.gain.setValueAtTime(0.22, now + 1.08);
        sirenEnvelope.gain.linearRampToValueAtTime(0.001, now + 1.14);
        siren.connect(sirenEnvelope);
        sirenEnvelope.connect(masterGain);
        siren.start(now);
        siren.stop(now + 1.15);
    } catch (error) {
        selfDestructButton.title = `Siren sound could not play: ${error.message}`;
    }
}

function triggerPageExplosion() {
    if (explosionInProgress) return;

    explosionInProgress = true;
    selfDestructButton.disabled = true;
    selfDestructButton.textContent = "Rebuilding...";
    selfDestructButton.title = "Playing a short, retro game-style siren at a capped volume.";
    playCartoonSirenSound();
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
