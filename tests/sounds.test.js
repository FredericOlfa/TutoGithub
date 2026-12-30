"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

function setup({ unsupported = false } = {}) {
  const button = {
    attributes: {},
    addEventListener(_type, listener) { this.click = listener; },
    setAttribute(name, value) { this.attributes[name] = value; }
  };
  const status = { hidden: true };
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
      contexts.push(this);
    }
    createGain() {
      return { gain: audioParameter(), connect: target => target };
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
    async resume() {}
    async close() { this.closed = true; }
  }
  const sandbox = {
    document: { getElementById: id => id === "sound-toggle" ? button : status },
    window: unsupported ? {} : { AudioContext },
    console: { error() {} },
    setTimeout: callback => { const id = ++nextTimer; timers.set(id, callback); return id; },
    clearTimeout: id => timers.delete(id)
  };
  vm.createContext(sandbox);
  const script = fs.readFileSync(path.join(__dirname, "..", "site", "sounds.js"), "utf8");
  vm.runInContext(script, sandbox);
  return { button, status, contexts, timers, sounds: vm.runInContext("fredSounds", sandbox) };
}

test("sound requires activation and reacts once per state transition", async () => {
  const { button, contexts, timers, sounds } = setup();
  sounds.setState("resting");
  assert.equal(contexts.length, 0);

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

test("an unsupported browser reports the error without enabling sound", async () => {
  const { button, status, timers } = setup({ unsupported: true });
  await button.click();
  assert.equal(status.hidden, false);
  assert.match(status.textContent, /indisponible/);
  assert.notEqual(button.attributes["aria-pressed"], "true");
  assert.equal(timers.size, 0);
});
