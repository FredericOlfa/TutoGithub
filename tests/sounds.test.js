"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

function setup({ unsupported = false, initialState = "suspended" } = {}) {
  const button = {
    attributes: {},
    addEventListener(_type, listener) { this.click = listener; },
    setAttribute(name, value) { this.attributes[name] = value; },
    contains(target) { return target === this; }
  };
  const status = { hidden: true };
  const listeners = {};
  const contexts = [];
  const timers = new Map();
  let nextTimer = 0;
  const audioParameter = () => ({
    setValueAtTime(value) { this.value = value; },
    exponentialRampToValueAtTime() {}
  });
  class AudioContext {
    constructor() {
      this.currentTime = 0;
      this.destination = {};
      this.oscillators = [];
      this.gains = [];
      this.state = initialState;
      contexts.push(this);
    }
    addEventListener() {}
    createGain() {
      const gain = { gain: audioParameter(), connect: target => target };
      this.gains.push(gain);
      return gain;
    }
    createOscillator() {
      const oscillator = {
        frequency: audioParameter(),
        connect: target => target,
        start() {},
        stop() {}
      };
      this.oscillators.push(oscillator);
      return oscillator;
    }
    async resume() { this.state = "running"; }
    async close() { this.closed = true; }
  }
  const sandbox = {
    document: {
      getElementById: id => id === "sound-toggle" ? button : status,
      addEventListener: (type, listener) => { listeners[type] = listener; }
    },
    window: unsupported ? {} : { AudioContext },
    console: { error() {} },
    setTimeout: (callback, delay) => { const id = ++nextTimer; timers.set(id, { callback, delay }); return id; },
    clearTimeout: id => timers.delete(id)
  };
  vm.createContext(sandbox);
  const script = fs.readFileSync(path.join(__dirname, "..", "site", "sounds.js"), "utf8");
  vm.runInContext(script, sandbox);
  return { button, status, contexts, timers, listeners, sounds: vm.runInContext("fredSounds", sandbox) };
}

test("sound reacts once per state transition", async () => {
  const { button, contexts, timers, sounds } = setup();
  sounds.setState("resting");
  assert.equal(contexts[0].oscillators.length, 0);

  await button.click();
  const audio = contexts[0];
  assert.equal(button.attributes["aria-pressed"], "true");
  assert.equal(audio.oscillators.length, 2);
  assert.equal(timers.size, 1);

  sounds.setState("panic");
  assert.equal(audio.oscillators.length, 9);
  assert.deepEqual(audio.oscillators.slice(2).map(oscillator => oscillator.frequency.value),
    [165, 165 * 2.76, 123, 123 * 2.76, 950, 950, 950]);
  sounds.setState("panic");
  assert.equal(audio.oscillators.length, 9);
  sounds.setState("flying");
  assert.equal(audio.oscillators.length, 13);

  await button.click();
  assert.equal(button.attributes["aria-pressed"], "false");
  assert.equal(audio.closed, true);
  assert.equal(timers.size, 0);
  sounds.setState("running");
  assert.equal(audio.oscillators.length, 13);

  await button.click();
  assert.equal(contexts.length, 2);
  assert.equal(timers.size, 1);
});

test("sounds start by default if autoplay is allowed and stay muted when switched off", async () => {
  const { button, contexts, timers, listeners } = setup({ initialState: "running" });
  assert.equal(button.attributes["aria-pressed"], "true");
  assert.equal(contexts[0].oscillators.length, 2);
  await button.click();
  listeners.pointerdown({ target: {} });
  assert.equal(timers.size, 0);
  assert.equal(contexts.length, 1);
});

test("blocked autoplay starts at the first interaction or via the sound button", async () => {
  const first = setup();
  assert.equal(first.status.hidden, false);
  await first.listeners.pointerdown({ target: {} });
  assert.equal(first.button.attributes["aria-pressed"], "true");
  assert.equal(first.timers.size, 1);
  assert.equal(first.status.hidden, true);

  const second = setup();
  second.listeners.pointerdown({ target: second.button });
  await second.button.click();
  assert.equal(second.button.attributes["aria-pressed"], "true");
  assert.equal(second.timers.size, 1);
});

test("the quieter background music plays the opening of Jingle Bells", async () => {
  const { button, contexts, timers } = setup();
  await button.click();
  const audio = contexts[0];
  const notes = [audio.oscillators[0].frequency.value];
  const delays = [];
  for (let i = 0; i < 9; i++) {
    const [id, timer] = timers.entries().next().value;
    timers.delete(id);
    delays.push(timer.delay);
    timer.callback();
    notes.push(audio.oscillators.at(-2).frequency.value);
  }
  const frequency = note => 440 * 2 ** ((note - 69) / 12);
  assert.deepEqual(notes, [76, 76, 76, 76, 76, 76, 76, 79, 72, 74].map(frequency));
  assert.deepEqual(delays.slice(0, 4), [360, 360, 720, 360]);
  assert.ok(audio.gains[1].gain.value <= 0.065);
});

test("panic sounds repeat only while Fred is panicking and sound is enabled", async () => {
  const { button, contexts, timers, sounds } = setup();
  sounds.setState("panic");
  await button.click();
  const audio = contexts[0];
  assert.equal(audio.oscillators.length, 9);
  const [id, loop] = [...timers.entries()].find(([, timer]) => timer.delay === 1800);
  timers.delete(id);
  loop.callback();
  assert.equal(audio.oscillators.length, 16);

  sounds.setState("flying");
  assert.equal(audio.gains[3].gain.value, 0);
  assert.equal([...timers.values()].some(timer => timer.delay === 1800), false);
  sounds.setState("panic");
  assert.equal([...timers.values()].some(timer => timer.delay === 1800), true);
  await button.click();
  assert.equal(timers.size, 0);

  await button.click();
  assert.equal([...timers.values()].some(timer => timer.delay === 1800), true);
  await button.click();
  assert.equal(timers.size, 0);
});

test("an unsupported browser reports the error without enabling sound", async () => {
  const { button, status, timers } = setup({ unsupported: true });
  await button.click();
  assert.equal(status.hidden, false);
  assert.match(status.textContent, /indisponible/);
  assert.notEqual(button.attributes["aria-pressed"], "true");
  assert.equal(timers.size, 0);
});
