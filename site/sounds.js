"use strict";

const fredSounds = (() => {
  const button = document.getElementById("sound-toggle");
  const status = document.getElementById("sound-status");
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  // An original, looping little waltz, expressed as MIDI notes and beat lengths.
  const melody = [
    [72, 1], [76, 1], [79, 1], [76, 1], [74, 1], [72, 1],
    [69, 1], [72, 1], [76, 1], [74, 2], [71, 1],
    [72, 1], [76, 1], [79, 1], [81, 1], [79, 1], [76, 1],
    [74, 1], [71, 1], [74, 1], [72, 3]
  ];
  let context;
  let master;
  let enabled = false;
  let busy = false;
  let timer;
  let noteIndex = 0;
  let state;

  function bell(frequency, time, volume, duration = 1.2) {
    [1, 2.76].forEach((partial, index) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(frequency * partial, time);
      gain.gain.setValueAtTime(volume * (index ? 0.18 : 1), time);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);
      oscillator.connect(gain).connect(master);
      oscillator.start(time);
      oscillator.stop(time + duration);
    });
  }

  function playMusic() {
    if (!enabled) return;
    const [note, beats] = melody[noteIndex];
    bell(440 * 2 ** ((note - 69) / 12), context.currentTime, 0.13, 0.8);
    noteIndex = (noteIndex + 1) % melody.length;
    timer = setTimeout(playMusic, beats * 360);
  }

  function squeak(time) {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "triangle";
    oscillator.frequency.setValueAtTime(950, time);
    oscillator.frequency.exponentialRampToValueAtTime(1500, time + 0.08);
    oscillator.frequency.exponentialRampToValueAtTime(680, time + 0.22);
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(0.14, time + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.22);
    oscillator.connect(gain).connect(master);
    oscillator.start(time);
    oscillator.stop(time + 0.22);
  }

  function setState(next) {
    if (state === next) return;
    state = next;
    if (!enabled) return;
    const time = context.currentTime;
    if (next === "panic") {
      bell(165, time, 0.3, 1.5);
      bell(123, time + 0.2, 0.25, 1.5);
      [0.12, 0.42, 0.72].forEach(offset => squeak(time + offset));
    } else {
      bell(880, time, 0.18, 0.7);
      bell(1175, time + 0.12, 0.12, 0.7);
    }
  }

  button.addEventListener("click", async () => {
    if (busy) return;
    busy = true;
    try {
      if (enabled) {
        enabled = false;
        clearTimeout(timer);
        master.gain.setValueAtTime(0, context.currentTime);
        button.textContent = "♫ Activer les sons";
        button.setAttribute("aria-pressed", "false");
        const previousContext = context;
        context = undefined;
        master = undefined;
        await previousContext.close();
      } else {
        if (!AudioContext) throw new Error("Web Audio is not supported");
        if (!context) {
          context = new AudioContext();
          master = context.createGain();
          master.connect(context.destination);
        }
        await context.resume();
        master.gain.setValueAtTime(0.3, context.currentTime);
        enabled = true;
        button.textContent = "♫ Couper les sons";
        button.setAttribute("aria-pressed", "true");
        playMusic();
      }
      status.hidden = true;
    } catch (error) {
      console.error("Could not change the sound state.", error);
      status.textContent = "Le son est indisponible. Veuillez réessayer.";
      status.hidden = false;
    } finally {
      busy = false;
    }
  });

  return { setState };
})();
