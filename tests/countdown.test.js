"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

function runCountdown(now) {
  const element = { textContent: "" };
  let intervalDelay;
  class FixedDate extends Date {
    constructor(...args) {
      super(...(args.length ? args : [now]));
    }

    static now() {
      return now;
    }
  }

  const context = {
    Date: FixedDate,
    document: {
      getElementById(id) {
        assert.equal(id, "days-left");
        return element;
      }
    },
    window: {
      setInterval(callback, delay) {
        intervalDelay = delay;
      }
    }
  };

  vm.runInNewContext(fs.readFileSync(path.join(__dirname, "..", "site", "countdown.js"), "utf8"), context);
  return { text: element.textContent, intervalDelay };
}

test("the countdown shows days, hours, minutes and seconds until Fred returns", () => {
  const { text } = runCountdown(new Date(2027, 0, 1, 12).getTime());

  assert.equal(text, "356 jours, 12 heures, 0 minute, 0 seconde");
});

test("the countdown formats singular units and never goes below zero", () => {
  assert.equal(runCountdown(new Date(2027, 11, 23, 23, 59, 59).getTime()).text, "0 jour, 0 heure, 0 minute, 1 seconde");
  assert.equal(runCountdown(new Date(2027, 11, 25).getTime()).text, "0 jour, 0 heure, 0 minute, 0 seconde");
});

test("the countdown refreshes every second", () => {
  const { intervalDelay } = runCountdown(new Date(2027, 0, 1, 12).getTime());

  assert.equal(intervalDelay, 1000);
});
