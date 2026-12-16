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
        const duration = 0.5;
        const masterGain = context.createGain();
        masterGain.gain.setValueAtTime(0.32, now);
        const compressor = context.createDynamicsCompressor();
        compressor.threshold.setValueAtTime(-8, now);
        compressor.knee.setValueAtTime(8, now);
        compressor.ratio.setValueAtTime(12, now);
        compressor.attack.setValueAtTime(0.003, now);
        compressor.release.setValueAtTime(0.2, now);
        masterGain.connect(compressor);
        compressor.connect(context.destination);

        const noiseBuffer = context.createBuffer(1, context.sampleRate * duration, context.sampleRate);
        const noiseData = noiseBuffer.getChannelData(0);
        for (let index = 0; index < noiseData.length; index += 1) {
            noiseData[index] = Math.random() * 2 - 1;
        }

        [0, 0.22, 0.46, 0.7].forEach((delay, index) => {
            const startTime = now + delay;
            const pitch = [1, 0.82, 1.12, 0.74][index];
            const noise = context.createBufferSource();
            noise.buffer = noiseBuffer;

            const lowPass = context.createBiquadFilter();
            lowPass.type = "lowpass";
            lowPass.frequency.setValueAtTime(1500, startTime);
            lowPass.frequency.exponentialRampToValueAtTime(120, startTime + duration);
            const noiseEnvelope = context.createGain();
            noiseEnvelope.gain.setValueAtTime(0.9, startTime);
            noiseEnvelope.gain.exponentialRampToValueAtTime(0.01, startTime + duration);
            noise.connect(lowPass);
            lowPass.connect(noiseEnvelope);
            noiseEnvelope.connect(masterGain);

            const rumble = context.createOscillator();
            rumble.type = "sine";
            rumble.frequency.setValueAtTime(110 * pitch, startTime);
            rumble.frequency.exponentialRampToValueAtTime(40 * pitch, startTime + duration);
            const rumbleEnvelope = context.createGain();
            rumbleEnvelope.gain.setValueAtTime(0.7, startTime);
            rumbleEnvelope.gain.exponentialRampToValueAtTime(0.01, startTime + duration);
            rumble.connect(rumbleEnvelope);
            rumbleEnvelope.connect(masterGain);

            noise.start(startTime);
            rumble.start(startTime);
            noise.stop(startTime + duration);
            rumble.stop(startTime + duration);
        });
    } catch (error) {
        selfDestructButton.title = `Explosion sound could not play: ${error.message}`;
    }
}

function triggerPageExplosion() {
    if (explosionInProgress) return;

    explosionInProgress = true;
    selfDestructButton.disabled = true;
    selfDestructButton.textContent = "Rebuilding...";
    selfDestructButton.title = "Playing four layered explosion booms at a capped volume.";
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
