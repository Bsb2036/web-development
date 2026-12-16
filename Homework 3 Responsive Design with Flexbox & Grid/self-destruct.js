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
        const noiseDuration = 1.05;
        const masterGain = context.createGain();
        masterGain.gain.setValueAtTime(0.45, now);
        const compressor = context.createDynamicsCompressor();
        compressor.threshold.setValueAtTime(-5, now);
        compressor.knee.setValueAtTime(6, now);
        compressor.ratio.setValueAtTime(16, now);
        compressor.attack.setValueAtTime(0.003, now);
        compressor.release.setValueAtTime(0.2, now);
        masterGain.connect(compressor);
        compressor.connect(context.destination);

        const noiseBuffer = context.createBuffer(1, context.sampleRate * noiseDuration, context.sampleRate);
        const noiseData = noiseBuffer.getChannelData(0);
        for (let index = 0; index < noiseData.length; index += 1) {
            noiseData[index] = Math.random() * 2 - 1;
        }

        const impacts = [
            { delay: 0, duration: 1.05, pitch: 1, level: 1 },
            { delay: 0.31, duration: 0.85, pitch: 0.76, level: 0.72 },
            { delay: 0.74, duration: 0.75, pitch: 0.62, level: 0.6 },
            { delay: 1.08, duration: 0.9, pitch: 0.52, level: 0.5 },
        ];

        impacts.forEach(({ delay, duration, pitch, level }) => {
            const startTime = now + delay;
            const noise = context.createBufferSource();
            noise.buffer = noiseBuffer;

            const blastFilter = context.createBiquadFilter();
            blastFilter.type = "lowpass";
            blastFilter.frequency.setValueAtTime(3000, startTime);
            blastFilter.frequency.exponentialRampToValueAtTime(100, startTime + duration);
            const blastEnvelope = context.createGain();
            blastEnvelope.gain.setValueAtTime(0.95 * level, startTime);
            blastEnvelope.gain.exponentialRampToValueAtTime(0.01, startTime + duration);
            noise.connect(blastFilter);
            blastFilter.connect(blastEnvelope);
            blastEnvelope.connect(masterGain);

            const crack = context.createBufferSource();
            crack.buffer = noiseBuffer;
            const crackFilter = context.createBiquadFilter();
            crackFilter.type = "highpass";
            crackFilter.frequency.setValueAtTime(5500, startTime);
            crackFilter.frequency.exponentialRampToValueAtTime(900, startTime + 0.14);
            const crackEnvelope = context.createGain();
            crackEnvelope.gain.setValueAtTime(0.85 * level, startTime);
            crackEnvelope.gain.exponentialRampToValueAtTime(0.01, startTime + 0.14);
            crack.connect(crackFilter);
            crackFilter.connect(crackEnvelope);
            crackEnvelope.connect(masterGain);

            const rumble = context.createOscillator();
            rumble.type = "sine";
            rumble.frequency.setValueAtTime(95 * pitch, startTime);
            rumble.frequency.exponentialRampToValueAtTime(27 * pitch, startTime + duration);
            const rumbleEnvelope = context.createGain();
            rumbleEnvelope.gain.setValueAtTime(0.9 * level, startTime);
            rumbleEnvelope.gain.exponentialRampToValueAtTime(0.01, startTime + duration);
            rumble.connect(rumbleEnvelope);
            rumbleEnvelope.connect(masterGain);

            const body = context.createOscillator();
            body.type = "triangle";
            body.frequency.setValueAtTime(145 * pitch, startTime);
            body.frequency.exponentialRampToValueAtTime(70 * pitch, startTime + duration);
            const bodyEnvelope = context.createGain();
            bodyEnvelope.gain.setValueAtTime(0.28 * level, startTime);
            bodyEnvelope.gain.exponentialRampToValueAtTime(0.01, startTime + duration);
            body.connect(bodyEnvelope);
            bodyEnvelope.connect(masterGain);

            noise.start(startTime);
            noise.stop(startTime + duration);
            crack.start(startTime);
            crack.stop(startTime + 0.14);
            rumble.start(startTime);
            rumble.stop(startTime + duration);
            body.start(startTime);
            body.stop(startTime + duration);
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
    selfDestructButton.title = "Playing sharp blast cracks and deep, layered explosion rumbles at a capped volume.";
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
