"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

function setup(randomValues = [0]) {
  const callbacks = [];
  const randomCalls = [];
  const elements = new Map();
  const reducedMotion = { matches: false };
  const speech = { textContent: "", classList: classList() };

  function classList() {
    const classes = new Set();
    return {
      add: (...names) => names.forEach(name => classes.add(name)),
      remove: (...names) => names.forEach(name => classes.delete(name)),
      contains: name => classes.has(name),
      toggle(name, force) {
        const enabled = force === undefined ? !classes.has(name) : force;
        if (enabled) classes.add(name);
        else classes.delete(name);
        return enabled;
      }
    };
  }

  function element() {
    const listeners = {};
    return {
      classList: classList(),
      style: { setProperty() {} },
      checked: true,
      value: "100",
      addEventListener(type, handler) { listeners[type] = handler; },
      setAttribute() {},
      append() {},
      querySelector() { return speech; },
      dispatch(type) { listeners[type](); }
    };
  }

  const point = coordinates => ({
    coordinates,
    distanceTo: other => coordinates[0] === other.coordinates[0] && coordinates[1] === other.coordinates[1] ? 0 : 1000,
    toBounds: () => ({})
  });
  const map = {
    createPane() {},
    getPane: () => ({ style: {} }),
    setView() {},
    on() {},
    getContainer: () => element(),
    getBoundsZoom: () => 11,
    getZoom: () => 11,
    latLngToContainerPoint: () => ({ subtract: () => ({ round: () => ({ x: 0, y: 0 }) }) }),
    getSize: () => ({ divideBy: () => ({}) }),
    stop() {},
    project: position => ({
      x: position.coordinates[1],
      add: () => ({}),
      subtract: () => ({ multiplyBy: () => ({}) })
    }),
    unproject: () => point([0, 0])
  };
  let fred;
  const leaflet = {
    map: () => map,
    control: { zoom: () => ({ addTo() {} }) },
    tileLayer: () => ({ addTo: () => ({ on() {} }) }),
    latLng: point,
    polyline: () => ({ addTo: () => ({}) }),
    circleMarker: () => ({ addTo: () => ({ bindTooltip() {} }) }),
    divIcon: options => options,
    marker(position) {
      const markerElement = element();
      const handlers = {};
      fred = {
        position,
        addTo() { return this; },
        getElement: () => markerElement,
        getLatLng() { return this.position; },
        setLatLng(next) { this.position = next; },
        on(type, handler) { handlers[type] = handler; },
        dispatch(type) { handlers[type](); }
      };
      return fred;
    }
  };
  const math = Object.create(Math);
  math.random = () => {
    const value = randomValues[randomCalls.length % randomValues.length];
    randomCalls.push(value);
    return value;
  };
  const sandbox = {
    document: {
      getElementById(id) {
        if (!elements.has(id)) elements.set(id, element());
        return elements.get(id);
      },
      createElement: element
    },
    window: { matchMedia: () => reducedMotion },
    performance: { now: () => 0 },
    requestAnimationFrame: callback => callbacks.push(callback),
    setTimeout() {},
    clearTimeout() {},
    Math: math,
    L: leaflet,
    fredSounds: { setState() {} },
    console
  };
  vm.createContext(sandbox);
  for (const file of ["places.js", "app.js"]) {
    vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "site", file), "utf8"), sandbox);
  }
  return {
    places: vm.runInContext("places", sandbox),
    speech,
    fred,
    randomCalls,
    reducedMotion,
    toggle: elements.get("motion-toggle"),
    frame(time) { callbacks.shift()(time); }
  };
}

test("each stop has ten distinct, non-empty local jokes", () => {
  const { places } = setup();
  assert.equal(places.length, 7);
  for (const place of places) {
    assert.equal(place.jokes.length, 10, place.name);
    assert.equal(new Set(place.jokes).size, 10, place.name);
    assert.ok(place.jokes.every(joke => typeof joke === "string" && joke.trim()), place.name);
  }
});

test("a random joke stays stable during a stop and is redrawn on arrival", () => {
  const { places, speech, fred, randomCalls, reducedMotion, toggle, frame } = setup([0, 0.999]);
  frame(0);
  frame(2800);
  assert.equal(speech.textContent, places[0].jokes[0]);
  frame(3000);
  toggle.dispatch("click");
  frame(4000);
  toggle.dispatch("click");
  frame(5000);
  assert.equal(speech.textContent, places[0].jokes[0]);
  assert.equal(randomCalls.length, 1);

  reducedMotion.matches = true;
  fred.dispatch("dragstart");
  fred.dispatch("dragend");
  frame(6000);
  frame(8800);
  assert.equal(speech.textContent, places[0].jokes[9]);
  assert.equal(randomCalls.length, 2);

  frame(30000);
  assert.ok(places[1].jokes.includes(speech.textContent));
  assert.equal(randomCalls.length, 3);
});

test("a new journey draws a new joke even when frames skip the other stops", () => {
  const { places, speech, randomCalls, frame } = setup([0, 0.999]);
  frame(0);
  frame(2800);
  assert.equal(speech.textContent, places[0].jokes[0]);
  // With the mocked distances, the full journey lasts 132600 ms.
  frame(135400);
  assert.equal(speech.textContent, places[0].jokes[9]);
  assert.equal(randomCalls.length, 2);
});
