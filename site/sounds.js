"use strict";

const fredSounds = (() => {
  const button = document.getElementById("sound-toggle");
  const status = document.getElementById("sound-status");
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  // Jingle Bells, expressed as MIDI notes and beat lengths.
  const melody = [
    [76, 1], [76, 1], [76, 2], [76, 1], [76, 1], [76, 2],
    [76, 1], [79, 1], [72, 1.5], [74, 0.5], [76, 4],
    [77, 1], [77, 1], [77, 1.5], [77, 0.5], [77, 1],
    [76, 1], [76, 1], [76, 0.5], [76, 0.5], [76, 1],
    [74, 1], [74, 1], [76, 1], [74, 2], [79, 2],
    [76, 1], [76, 1], [76, 2], [76, 1], [76, 1], [76, 2],
    [76, 1], [79, 1], [72, 1.5], [74, 0.5], [76, 4],
    [77, 1], [77, 1], [77, 1.5], [77, 0.5], [77, 1],
    [76, 1], [76, 1], [76, 0.5], [76, 0.5], [79, 1],
    [79, 1], [77, 1], [74, 1], [72, 4]
  ];
  let context;
  let master;
  let enabled = false;
  let busy = false;
  let autoPending = true;
  let timer;
  let panicTimer;
  let panicGain;
  let noteIndex = 0;
  let state;

  function bell(frequency, time, volume, duration = 1.2, output = master) {
    [1, 2.76].forEach((partial, index) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(frequency * partial, time);
      gain.gain.setValueAtTime(volume * (index ? 0.18 : 1), time);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);
      oscillator.connect(gain).connect(output);
      oscillator.start(time);
      oscillator.stop(time + duration);
    });
  }

  function playMusic() {
    if (!enabled) return;
    const [note, beats] = melody[noteIndex];
    bell(440 * 2 ** ((note - 69) / 12), context.currentTime, 0.035, 0.8);
    noteIndex = (noteIndex + 1) % melody.length;
    timer = setTimeout(playMusic, beats * 360);
  }

  function squeak(time, output) {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "triangle";
    oscillator.frequency.setValueAtTime(950, time);
    oscillator.frequency.exponentialRampToValueAtTime(1500, time + 0.08);
    oscillator.frequency.exponentialRampToValueAtTime(680, time + 0.22);
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(0.14, time + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.22);
    oscillator.connect(gain).connect(output);
    oscillator.start(time);
    oscillator.stop(time + 0.22);
  }

  function playPanic() {
    const time = context.currentTime;
    bell(165, time, 0.3, 1.5, panicGain);
    bell(123, time + 0.2, 0.25, 1.5, panicGain);
    [0.12, 0.42, 0.72].forEach(offset => squeak(time + offset, panicGain));
    panicTimer = setTimeout(playPanic, 1800);
  }

  function startPanic() {
    panicGain = context.createGain();
    panicGain.connect(master);
    playPanic();
  }

  function stopPanic() {
    clearTimeout(panicTimer);
    if (panicGain) {
      panicGain.gain.setValueAtTime(0, context.currentTime);
      panicGain = undefined;
    }
  }

  function setState(next) {
    if (state === next) return;
    state = next;
    if (!enabled) return;
    stopPanic();
    if (next === "panic") {
      startPanic();
    } else {
      const time = context.currentTime;
      bell(880, time, 0.18, 0.7);
      bell(1175, time + 0.12, 0.12, 0.7);
    }
  }

  function prepareAudio() {
    if (!AudioContext) throw new Error("Web Audio is not supported");
    if (!context) {
      context = new AudioContext();
      master = context.createGain();
      master.connect(context.destination);
    }
  }

  function finishStart() {
    if (enabled) return;
    master.gain.setValueAtTime(0.3, context.currentTime);
    enabled = true;
    autoPending = false;
    button.textContent = "♫ Couper les sons";
    button.setAttribute("aria-pressed", "true");
    status.hidden = true;
    playMusic();
    if (state === "panic") startPanic();
  }

  function reportError(error) {
    console.error("Could not change the sound state.", error);
    status.textContent = "Le son est indisponible. Veuillez réessayer.";
    status.hidden = false;
  }

  async function startSound() {
    if (busy) return;
    busy = true;
    try {
      prepareAudio();
      await context.resume();
      finishStart();
    } catch (error) {
      reportError(error);
    } finally {
      busy = false;
    }
  }

  button.addEventListener("click", async () => {
    if (busy) return;
    if (!enabled) {
      await startSound();
      return;
    }
    busy = true;
    autoPending = false;
    enabled = false;
    clearTimeout(timer);
    stopPanic();
    master.gain.setValueAtTime(0, context.currentTime);
    button.textContent = "♫ Activer les sons";
    button.setAttribute("aria-pressed", "false");
    const previousContext = context;
    context = undefined;
    master = undefined;
    try {
      await previousContext.close();
      status.hidden = true;
    } catch (error) {
      reportError(error);
    } finally {
      busy = false;
    }
  });

  function startOnInteraction(event) {
    if (autoPending && !button.contains(event.target)) return startSound();
  }
  document.addEventListener("pointerdown", startOnInteraction);
  document.addEventListener("keydown", startOnInteraction);

  try {
    prepareAudio();
    if (context.state === "running") {
      finishStart();
    } else {
      status.textContent = "Les sons démarreront après votre première interaction.";
      status.hidden = false;
      context.addEventListener("statechange", () => {
        if (autoPending && context?.state === "running") finishStart();
      });
    }
  } catch (error) {
    autoPending = false;
    reportError(error);
  }

  return { setState };
})();
