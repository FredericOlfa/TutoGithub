"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

test("the fictional promotion opens as a modal on arrival", () => {
  let opened = false;
  const dialog = {
    showModal() {
      opened = true;
    }
  };
  const document = {
    getElementById(id) {
      assert.equal(id, "promo-dialog");
      return dialog;
    }
  };

  vm.runInNewContext(fs.readFileSync(path.join(__dirname, "..", "site", "promo.js"), "utf8"), { document });

  assert.equal(opened, true);
});
