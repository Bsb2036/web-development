const playButton = document.querySelector("#play-vikings-call");
const statusMessage = document.querySelector("#vikings-audio-status");
let audioContext = null;
let loopTimer = null;
let startInProgress = false;

if (!playButton || !statusMessage) {
    throw new Error("The Vikings call audio control is missing required HTML elements.");
}

async function playVikingsCall(automatic = false) {
    if (startInProgress || audioContext) {
        return;
    }

    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;

    if (!AudioContextConstructor) {
        statusMessage.textContent = "Audio playback is not supported in this browser.";
        return;
    }

    startInProgress = true;
    playButton.disabled = true;
    let context;
    try {
        context = new AudioContextConstructor();
        const resumePromise = context.resume();
        if (automatic) {
            await Promise.race([
                resumePromise,
                new Promise((resolve) => window.setTimeout(resolve, 300)),
            ]);
        } else {
            await resumePromise;
        }

        if (context.state !== "running") {
            await context.close();
            throw new Error("Your browser requires a click before it can play audio.");
        }

        audioContext = context;
        let nextSequenceStart = context.currentTime + 0.04;
        const scheduleUpcomingSequence = () => {
            const scheduleBefore = context.currentTime + 0.6;
            while (nextSequenceStart < scheduleBefore) {
                nextSequenceStart += scheduleWarCall(context, nextSequenceStart);
            }
        };

        scheduleUpcomingSequence();
        loopTimer = window.setInterval(scheduleUpcomingSequence, 100);
        playButton.textContent = "Stop Vikings call";
        statusMessage.textContent = "The Viking war horn is playing in a loop.";
    } catch (error) {
        if (context && context.state !== "closed") {
            await context.close();
        }
        startInProgress = false;
        playButton.disabled = false;
        statusMessage.textContent = automatic
            ? "Your browser blocked automatic audio. Press Play Vikings call to start it."
            : `Audio playback failed: ${error.message}`;
        return;
    }

    startInProgress = false;
    playButton.disabled = false;
}

async function stopVikingsCall() {
    if (!audioContext) {
        return;
    }

    window.clearInterval(loopTimer);
    loopTimer = null;
    const context = audioContext;
    audioContext = null;
    await context.close();
    playButton.textContent = "Play Vikings call";
    statusMessage.textContent = "The Viking war horn has stopped.";
}

function scheduleWarCall(context, sequenceStartTime) {
    const tones = [
        { frequency: 73.42, duration: 0.95 },
        { frequency: 55, duration: 0.72 },
        { frequency: 73.42, duration: 0.72 },
        { frequency: 82.41, duration: 1.15 },
    ];
    let toneStartTime = sequenceStartTime + 0.28;

    [0, 1.22, 2.45, 3.55].forEach((offset, index) => {
        scheduleWarDrum(context, sequenceStartTime + offset, index === 3 ? 0.2 : 0.15);
    });

    tones.forEach(({ frequency, duration }) => {
        scheduleWarHornTone(context, frequency, toneStartTime, duration);
        toneStartTime += duration + 0.12;
    });

    return toneStartTime - sequenceStartTime + 0.18;
}

function scheduleWarHornTone(audioContext, frequency, startTime, duration) {
    const partials = [
        { ratio: 1, level: 0.2, type: "triangle", detune: 0 },
        { ratio: 2, level: 0.065, type: "sawtooth", detune: -5 },
        { ratio: 3, level: 0.035, type: "sawtooth", detune: 5 },
        { ratio: 4, level: 0.018, type: "triangle", detune: 0 },
    ];
    const toneEnd = startTime + duration;

    partials.forEach(({ ratio, level, type, detune }) => {
        const oscillator = audioContext.createOscillator();
        const envelope = audioContext.createGain();

        oscillator.type = type;
        oscillator.detune.setValueAtTime(detune, startTime);
        oscillator.frequency.setValueAtTime(frequency * ratio, startTime);
        oscillator.frequency.exponentialRampToValueAtTime(
            frequency * ratio * 0.96,
            toneEnd,
        );
        envelope.gain.setValueAtTime(0.001, startTime);
        envelope.gain.exponentialRampToValueAtTime(level, startTime + 0.14);
        envelope.gain.setValueAtTime(level, toneEnd - 0.16);
        envelope.gain.exponentialRampToValueAtTime(0.001, toneEnd);
        oscillator.connect(envelope);
        envelope.connect(audioContext.destination);
        oscillator.start(startTime);
        oscillator.stop(toneEnd + 0.03);
    });
}

function scheduleWarDrum(audioContext, startTime, level) {
    const drum = audioContext.createOscillator();
    const drumEnvelope = audioContext.createGain();
    const drumFilter = audioContext.createBiquadFilter();

    drum.type = "sine";
    drum.frequency.setValueAtTime(92, startTime);
    drum.frequency.exponentialRampToValueAtTime(38, startTime + 0.28);
    drumEnvelope.gain.setValueAtTime(0.001, startTime);
    drumEnvelope.gain.exponentialRampToValueAtTime(level, startTime + 0.012);
    drumEnvelope.gain.exponentialRampToValueAtTime(0.001, startTime + 0.32);
    drumFilter.type = "lowpass";
    drumFilter.frequency.setValueAtTime(180, startTime);
    drum.connect(drumFilter);
    drumFilter.connect(drumEnvelope);
    drumEnvelope.connect(audioContext.destination);
    drum.start(startTime);
    drum.stop(startTime + 0.34);
}

playButton.addEventListener("click", async () => {
    if (audioContext) {
        await stopVikingsCall();
    } else {
        await playVikingsCall();
    }
});

playVikingsCall(true);
