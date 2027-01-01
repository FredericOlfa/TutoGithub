"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

function runCountdown(now) {
  const element = { textContent: "" };
  let scheduledDelay;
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
      setTimeout(callback, delay) {
        scheduledDelay = delay;
      }
    }
  };

  vm.runInNewContext(fs.readFileSync(path.join(__dirname, "..", "site", "countdown.js"), "utf8"), context);
  return { text: element.textContent, scheduledDelay };
}

test("the countdown shows calendar days until Fred returns", () => {
  const { text } = runCountdown(new Date(2027, 0, 1, 12).getTime());

  assert.equal(text, "357 jours");
});

test("the countdown uses the singular and never goes below zero", () => {
  assert.equal(runCountdown(new Date(2027, 11, 23, 12).getTime()).text, "1 jour");
  assert.equal(runCountdown(new Date(2027, 11, 25, 12).getTime()).text, "0 jours");
});

test("the countdown schedules a refresh for the next midnight", () => {
  const { scheduledDelay } = runCountdown(new Date(2027, 0, 1, 12).getTime());

  assert.ok(scheduledDelay > 0 && scheduledDelay <= 24 * 60 * 60 * 1000);
});
