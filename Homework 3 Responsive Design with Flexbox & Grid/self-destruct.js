const selfDestructButton = document.querySelector("[data-self-destruct]");
const explosionColors = ["#ef4444", "#facc15", "#3b82f6", "#8b5cf6", "#fff7db"];
let explosionInProgress = false;
let explosionAudioContext = null;

async function playExplosionSound() {
    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextConstructor) {
        selfDestructButton.title = "Explosion sound is unavailable in this browser.";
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
        const duration = 0.8;
        const masterGain = context.createGain();
        masterGain.gain.setValueAtTime(0.24, now);
        masterGain.connect(context.destination);

        const noiseBuffer = context.createBuffer(1, context.sampleRate * duration, context.sampleRate);
        const noiseData = noiseBuffer.getChannelData(0);
        for (let index = 0; index < noiseData.length; index += 1) {
            noiseData[index] = Math.random() * 2 - 1;
        }

        const noise = context.createBufferSource();
        noise.buffer = noiseBuffer;
        const lowPass = context.createBiquadFilter();
        lowPass.type = "lowpass";
        lowPass.frequency.setValueAtTime(1100, now);
        lowPass.frequency.exponentialRampToValueAtTime(100, now + duration);
        const noiseEnvelope = context.createGain();
        noiseEnvelope.gain.setValueAtTime(0.8, now);
        noiseEnvelope.gain.exponentialRampToValueAtTime(0.01, now + duration);
        noise.connect(lowPass);
        lowPass.connect(noiseEnvelope);
        noiseEnvelope.connect(masterGain);

        const rumble = context.createOscillator();
        rumble.type = "sine";
        rumble.frequency.setValueAtTime(95, now);
        rumble.frequency.exponentialRampToValueAtTime(38, now + duration);
        const rumbleEnvelope = context.createGain();
        rumbleEnvelope.gain.setValueAtTime(0.65, now);
        rumbleEnvelope.gain.exponentialRampToValueAtTime(0.01, now + duration);
        rumble.connect(rumbleEnvelope);
        rumbleEnvelope.connect(masterGain);

        noise.start(now);
        rumble.start(now);
        noise.stop(now + duration);
        rumble.stop(now + duration);
    } catch (error) {
        selfDestructButton.title = `Explosion sound could not play: ${error.message}`;
    }
}

function triggerPageExplosion() {
    if (explosionInProgress) return;

    explosionInProgress = true;
    selfDestructButton.disabled = true;
    selfDestructButton.textContent = "Rebuilding...";
    selfDestructButton.title = "Playing a short explosion sound at a capped volume.";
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
