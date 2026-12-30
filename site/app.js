"use strict";

const list = document.getElementById("stops-list");
const toggle = document.getElementById("motion-toggle");
const mapError = document.getElementById("map-error");
const adaptiveZoom = document.getElementById("adaptive-zoom");
const radius = document.getElementById("follow-radius");
const radiusValue = document.getElementById("radius-value");
const recenter = document.getElementById("recenter");
const followStatus = document.getElementById("follow-status");

const introduction = {
  chapter: "Introduction · Chapitre I",
  name: "Il était une fois...",
  description: "Découvrez Frédéric, le petit lutin qui travaille avec le Père Noël à l’usine Olfa.",
  link: "https://github.com/FredericOlfa/TutoGithub/blob/main/book/CHAPTER_1.md"
};

// Read the chapters shipped with the site so chapter text is not duplicated.
async function loadChapter(link, container) {
  const file = link.split("/").pop();
  // The deployment copies book/ into the site; local previews use the sibling folder.
  let response = await fetch(`book/${file}`, { cache: "no-cache" });
  if (response.status === 404) response = await fetch(`../book/${file}`, { cache: "no-cache" });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  // Chapters only use a heading, plain paragraphs and *italics*.
  const blocks = (await response.text()).trim().split(/\r?\n\s*\n|^(#.*)$/m);
  container.replaceChildren(...blocks.filter(block => block?.trim()).map(block => {
    const element = document.createElement(block.startsWith("#") ? "h4" : "p");
    // Splitting on a captured group puts the italic text at odd indexes.
    element.append(...block.replace(/^#+\s*/, "").trim().split(/\*([^*]+)\*/).map((text, index) => {
      if (index % 2 === 0) return text;
      const emphasis = document.createElement("em");
      emphasis.textContent = text;
      return emphasis;
    }));
    return element;
  }));
}

[introduction, ...places].forEach((place, index) => {
  const item = document.createElement("li");
  item.className = "stop";
  const number = document.createElement("span");
  number.className = "stop-number";
  number.textContent = String(index + 1).padStart(2, "0");
  const content = document.createElement("div");
  const chapter = document.createElement("p");
  chapter.className = "stop-chapter";
  chapter.textContent = place.chapter;
  const title = document.createElement("h3");
  title.textContent = place.name;
  const description = document.createElement("p");
  description.className = "stop-description";
  description.textContent = place.description;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "stop-toggle";
  button.textContent = "Lire le chapitre ↓";
  const detail = document.createElement("div");
  detail.id = `stop-detail-${index}`;
  detail.className = "stop-detail";
  detail.setAttribute("aria-live", "polite");
  detail.hidden = true;
  button.setAttribute("aria-expanded", "false");
  button.setAttribute("aria-controls", detail.id);
  let loaded = false;
  button.addEventListener("click", async () => {
    const open = detail.hidden;
    detail.hidden = !open;
    item.classList.toggle("is-open", open);
    button.setAttribute("aria-expanded", String(open));
    button.textContent = open ? "Fermer le chapitre ↑" : "Lire le chapitre ↓";
    if (!open || loaded) return;
    loaded = true;
    detail.textContent = "Chargement du chapitre…";
    try {
      await loadChapter(place.link, detail);
    } catch (error) {
      console.error(error);
      loaded = false;
      detail.textContent = "Le chapitre n’a pas pu être chargé. Fermez la carte puis réessayez.";
    }
  });
  content.append(chapter, title, description, button, detail);
  item.append(number, content);
  list.append(item);
});

if (typeof L === "undefined") {
  mapError.hidden = false;
  followStatus.textContent = "Suivi indisponible";
} else {
  const map = L.map("map", { scrollWheelZoom: false, zoomControl: false, zoomSnap: 0 });
  map.createPane("fredPane");
  map.getPane("fredPane").style.zIndex = "651";
  L.control.zoom({ position: "bottomright" }).addTo(map);
  const tileUrl = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
  const attribution = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
  // Keep a low-resolution map underneath while detailed tiles load.
  L.tileLayer(tileUrl, { maxZoom: 19, maxNativeZoom: 2, attribution }).addTo(map);
  const tiles = L.tileLayer(tileUrl, {
    maxZoom: 19,
    attribution
  }).addTo(map);
  tiles.on("tileerror", () => { mapError.hidden = false; });

  const points = places.map(place => L.latLng(place.coordinates));
  const route = L.polyline(points, { color: "#fff9ec", weight: 8, opacity: 0.9, noClip: true }).addTo(map);
  // Keep the dash pattern anchored to the route instead of restarting at the viewport edge.
  L.polyline(points, { color: "#d06445", weight: 4, dashArray: "2 12", lineCap: "round", noClip: true }).addTo(map);
  points.forEach((point, index) => {
    const marker = L.circleMarker(point, {
      radius: 8, color: "#fff9ec", weight: 3, fillColor: "#d06445", fillOpacity: 1
    }).addTo(map);
    marker.bindTooltip(places[index].name, { permanent: true, direction: "top", offset: [0, -9], className: "place-label" });
  });
  map.setView(points[0], 11);

  const elf = L.divIcon({
    className: "fred-marker",
    iconSize: [68, 82],
    iconAnchor: [34, 76],
    html: `<div class="fred-speech" role="status" aria-live="polite"></div>
    <div class="fred-magic" aria-hidden="true">
      <span>✦</span><span>★</span><span>✧</span><span>✦</span><span>★</span><span>✧</span>
    </div>
    <div class="fred-gifts" aria-hidden="true">
      <span>🎁</span><span>🎁</span><span>🎁</span>
    </div>
    <div class="fred-dance" aria-hidden="true">
      <svg viewBox="0 0 68 82" xmlns="http://www.w3.org/2000/svg">
        <g class="fred-front">
          <ellipse cx="34" cy="76" rx="17" ry="4" fill="#263c30" opacity=".2"/>
          <g class="fred-leg fred-leg-left"><path d="M29 56 L25 69 L19 70" fill="none" stroke="#304839" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>
          <g class="fred-leg fred-leg-right"><path d="M39 56 L43 69 L49 70" fill="none" stroke="#304839" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>
          <g class="fred-arm fred-arm-left">
            <path d="M25 42 Q17 45 14 38" fill="none" stroke="#476a4c" stroke-width="6" stroke-linecap="round"/>
            <circle cx="14" cy="38" r="2.5" fill="#f3c9a0"/>
          </g>
          <g class="fred-arm fred-arm-right">
            <path d="M43 42 Q51 45 54 37" fill="none" stroke="#476a4c" stroke-width="6" stroke-linecap="round"/>
            <circle cx="54" cy="37" r="2.5" fill="#f3c9a0"/>
          </g>
          <path d="M24 39 Q34 34 44 39 L47 57 Q34 64 21 57 Z" fill="#567f58" stroke="#304839" stroke-width="2"/>
          <path d="M23 51 Q34 55 45 51" fill="none" stroke="#e9b65d" stroke-width="3"/>
          <circle cx="34" cy="31" r="13" fill="#f3c9a0" stroke="#304839" stroke-width="2"/>
          <circle cx="30" cy="31" r="1.3" fill="#304839"/><circle cx="38" cy="31" r="1.3" fill="#304839"/>
          <path class="fred-mouth-normal" d="M31 36 Q34 39 38 36" fill="none" stroke="#a9574c" stroke-width="1.5" stroke-linecap="round"/>
          <path class="fred-mouth-panic" d="M32 35 Q34 33 36 35 Q38 37 36 39 Q34 41 32 38 Q31 37 32 35Z" fill="#a9574c"/>
          <path d="M20 25 Q20 13 30 7 Q36 3 41 4 Q36 10 40 15 Q43 19 47 23 L47 25 Q34 21 20 26Z" fill="#d16b4b" stroke="#304839" stroke-width="2" stroke-linejoin="round"/>
          <path d="M20 25 Q34 21 47 25" fill="none" stroke="#e9b65d" stroke-width="3" stroke-linecap="round"/>
          <circle cx="41" cy="4" r="3" fill="#e9b65d"/>
          <g class="fred-sweat" fill="#79b9d1" stroke="#487c91" stroke-width="1">
            <!-- Each drop is rotated around the head so it flies away along its own ray. -->
            ${[[-55, 0], [55, .35], [-90, .47], [90, .12], [-125, .23], [125, .58]].map(([angle, delay]) =>
              `<g transform="translate(34 31) rotate(${angle})"><path class="fred-sweat-drop" style="animation-delay: -${delay}s" d="M0 -16 C-2 -20 -6 -27 0 -27 C6 -27 2 -20 0 -16Z"/></g>`
            ).join("")}
          </g>
        </g>
        <g class="fred-running-view">
          <ellipse cx="34" cy="76" rx="17" ry="4" fill="#263c30" opacity=".2"/>
          <g class="fred-run-arm fred-run-arm-back">
            <path d="M34 43 L33 52 L40 50" fill="none" stroke="#385a40" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="40" cy="50" r="2.5" fill="#e7b68d"/>
          </g>
          <g class="fred-run-leg fred-run-leg-back"><path d="M34 55 L40 62 L37 68 L44 68" fill="none" stroke="#304839" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/></g>
          <g class="fred-run-leg fred-run-leg-front"><path d="M34 55 L40 62 L37 68 L44 68" fill="none" stroke="#476a4c" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/></g>
          <path d="M29 41 Q36 38 42 43 L43 57 Q35 61 27 56 Z" fill="#567f58" stroke="#304839" stroke-width="2"/>
          <path d="M28 51 Q35 54 42 51" fill="none" stroke="#e9b65d" stroke-width="3"/>
          <path d="M24 30 Q24 19 35 19 Q44 19 45 28 L49 31 Q50 32 47 33 L45 34 Q43 41 35 41 Q24 41 24 30Z" fill="#f3c9a0" stroke="#304839" stroke-width="2" stroke-linejoin="round"/>
          <circle cx="30" cy="30" r="2.5" fill="#e7b68d"/>
          <circle cx="41" cy="28" r="1.3" fill="#304839"/>
          <g class="fred-run-arm fred-run-arm-front">
            <path d="M34 43 L33 52 L40 50" fill="none" stroke="#476a4c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="40" cy="50" r="2.5" fill="#f3c9a0"/>
          </g>
          <path d="M23 24 Q23 13 32 7 Q37 3 41 4 Q36 10 40 15 Q42 18 45 21 L45 23 Q34 20 23 25Z" fill="#d16b4b" stroke="#304839" stroke-width="2" stroke-linejoin="round"/>
          <path d="M23 24 Q34 20 45 23" fill="none" stroke="#e9b65d" stroke-width="3" stroke-linecap="round"/>
          <circle cx="41" cy="4" r="3" fill="#e9b65d"/>
        </g>
      </svg>
    </div>`
  });
  const fred = L.marker(points[0], {
    icon: elf,
    draggable: true,
    // Scroll the map when Fred is held near an edge; the padding fits his whole body.
    autoPan: true,
    autoPanPadding: [60, 110],
    title: "Attrapez Fred pour le déplacer",
    alt: "Fred le lutin, déplaçable sur la carte",
    pane: "fredPane",
    zIndexOffset: 1000
  }).addTo(map);
  const segments = points.slice(1).map((point, index) => points[index].distanceTo(point));
  const totalDistance = segments.reduce((sum, distance) => sum + distance, 0);
  const segmentWeights = segments.map(distance => Math.sqrt(distance));
  const totalWeight = segmentWeights.reduce((sum, weight) => sum + weight, 0);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let currentSegment = 0;
  let following = true;
  let updatingView = false;
  let zoomTarget;
  let zoomStart;
  let zoomFrom;
  let zooming = false;

  function followFred(time = performance.now(), immediate = false) {
    const position = fred.getLatLng();
    const segmentRadius = Math.max(5, (segments[currentSegment] ?? Infinity) / 2000);
    const followRadius = adaptiveZoom.checked ? segmentRadius : Number(radius.value);
    const bounds = position.toBounds(followRadius * 2000);
    const target = Math.min(Math.floor(map.getBoundsZoom(bounds) * 4) / 4, 19);
    if (target !== zoomTarget) {
      zoomTarget = target;
      zoomFrom = map.getZoom();
      zoomStart = time;
    }
    const progress = reducedMotion.matches || immediate ? 1 : Math.min(Math.max((time - zoomStart) / 1800, 0), 1);
    const easing = progress * progress * (3 - 2 * progress);
    const zoom = zoomFrom + (zoomTarget - zoomFrom) * easing;
    updatingView = true;
    if (zooming && progress === 1) {
      const zoomChanged = map.getZoom() !== zoom;
      map._move(position, zoom);
      if (!zoomChanged) map.fire("zoom");
      map._moveEnd(true);
      zooming = false;
    } else if (map.getZoom() !== zoom && progress < 1) {
      // Use Leaflet's flyTo movement so existing tiles stay visible while Fred moves.
      if (!zooming) {
        map._moveStart(true);
        zooming = true;
      }
      map._move(position, zoom, { flyTo: true });
      // Reproject paths to keep route and stop markers at their normal size.
      map.getRenderer(route)._reset();
    } else if (map.getZoom() !== zoom) {
      map.setView(position, zoom, { animate: false });
    } else {
      const offset = map.latLngToContainerPoint(position).subtract(map.getSize().divideBy(2)).round();
      if (offset.x !== 0 || offset.y !== 0) map.panBy(offset, { animate: false });
    }
    updatingView = false;
  }

  function enableFollowing() {
    following = true;
    zoomTarget = undefined;
    recenter.hidden = true;
    followStatus.textContent = "Suivi de Fred activé";
  }

  function resumeFollowing() {
    enableFollowing();
    followFred();
  }

  function stopZoomTransition() {
    if (!zooming) return;
    updatingView = true;
    map.fire("zoom");
    map._moveEnd(true);
    updatingView = false;
    zooming = false;
  }

  // Camera moves made by the code must not suspend the follow mode.
  function moveCamera(move) {
    updatingView = true;
    move();
    updatingView = false;
  }

  function suspendFollowing() {
    if (!updatingView && following) {
      following = false;
      stopZoomTransition();
      recenter.hidden = false;
      followStatus.textContent = "Suivi suspendu";
    }
  }
  map.on("dragstart zoomstart", suspendFollowing);
  map.getContainer().addEventListener("keydown", event => {
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)) suspendFollowing();
  });
  map.on("resize", () => {
    if (following) followFred();
  });
  radius.addEventListener("input", () => {
    radiusValue.value = `${radius.value} km`;
    resumeFollowing();
  });
  adaptiveZoom.addEventListener("change", () => {
    radius.disabled = adaptiveZoom.checked;
    resumeFollowing();
  });
  recenter.addEventListener("click", resumeFollowing);
  adaptiveZoom.disabled = false;
  radius.disabled = adaptiveZoom.checked;
  followFred(performance.now(), true);

  const duration = Math.max(10000, segments.length * 14000) / 3;
  const travelTimes = segmentWeights.map(weight => weight > 0 ? Math.max(3000, duration * weight / totalWeight) : 0);
  const stopDuration = 2500;
  const giftDuration = 5000;
  const speechPause = 300;
  const jokeDuration = 10000;
  const greetingDuration = place => place.givesGifts ? giftDuration : stopDuration;
  const arrivalDuration = place => greetingDuration(place) + (place.jokes?.length ? speechPause + jokeDuration : 0);
  const arrivalOffsets = [];
  let totalDuration = 0;
  places.forEach((place, index) => {
    arrivalOffsets.push(totalDuration);
    totalDuration += arrivalDuration(place);
    if (index < travelTimes.length) totalDuration += travelTimes[index];
  });
  let playing = !reducedMotion.matches && totalDistance > 0;
  let dragging = false;
  let resumeAfterDrag = false;
  const flightDuration = 1800;
  let flight;
  let landingTimer;
  let elapsed = 0;
  let lastFrame;
  let jokePlace;
  let selectedJoke;
  const speech = fred.getElement().querySelector(".fred-speech");

  function updateSoundState() {
    const classes = fred.getElement().classList;
    const state = classes.contains("is-panicked") ? "panic"
      : classes.contains("is-flying") ? "flying"
      : classes.contains("is-paused") ? "paused"
      : classes.contains("is-running") ? "running"
      : classes.contains("is-giving") ? "giving" : "resting";
    fredSounds.setState(state);
  }

  function updateSpeech(place, joking = false) {
    const message = joking ? selectedJoke : `Je suis à ${place.name}.${place.givesGifts ? " Je distribue des cadeaux par milliers." : ""}`;
    if (speech.textContent !== message) speech.textContent = message;
    speech.classList.toggle("is-joke", joking);
  }

  function speakAtStop(place, time) {
    const greeting = time < greetingDuration(place);
    const joking = place.jokes?.length && !greeting && time >= greetingDuration(place) + speechPause;
    if (greeting) jokePlace = undefined;
    if (joking && jokePlace !== place) {
      jokePlace = place;
      selectedJoke = place.jokes[Math.floor(Math.random() * place.jokes.length)];
    }
    if (greeting || joking) updateSpeech(place, joking);
    return greeting || joking;
  }

  if (!playing) {
    updateSpeech(places[0]);
    fred.getElement().classList.add("is-speaking");
  }

  function updateButton() {
    toggle.setAttribute("aria-pressed", String(playing));
    toggle.innerHTML = playing ? '<span aria-hidden="true">Ⅱ</span> Mettre en pause' : '<span aria-hidden="true">▶</span> Reprendre le voyage';
    toggle.disabled = totalDistance === 0 || Boolean(flight);
    fred.getElement().classList.toggle("is-paused", !playing && !dragging && !flight);
    updateSoundState();
  }

  function addSparkle(position) {
    const spread = () => Math.random() * 36 - 18;
    const sparkle = L.marker(position, {
      icon: L.divIcon({ className: "fred-trail", iconSize: [28, 28], iconAnchor: [14 + spread(), 50 + spread()], html: "<span>✦</span>" }),
      interactive: false,
      keyboard: false,
      pane: "fredPane"
    }).addTo(map);
    sparkle.getElement().style.setProperty("--drift", `${spread() * 2}px`);
    setTimeout(() => sparkle.remove(), 1600);
  }

  function land(index) {
    const place = places[index];
    flight = undefined;
    fred.setLatLng(points[index]);
    elapsed = arrivalOffsets[index];
    lastFrame = undefined;
    playing = resumeAfterDrag;

    const element = fred.getElement();
    element.classList.remove("is-flying");
    element.classList.toggle("is-giving", Boolean(place.givesGifts));
    element.classList.toggle("is-speaking", speakAtStop(place, 0));
    if (!reducedMotion.matches) {
      element.classList.add("is-landed");
      landingTimer = setTimeout(() => element.classList.remove("is-landed"), 900);
    }
    updateButton();
  }

  function fly(time) {
    flight.start ??= time;
    const progress = Math.min((time - flight.start) / flightDuration, 1);
    const easing = progress * progress * (3 - 2 * progress);
    const position = map.unproject(flight.from.add(flight.to.subtract(flight.from).multiplyBy(easing)), 0);
    fred.setLatLng(position);
    if (following) {
      // Slide the view onto Fred, then keep him centred; the trail shows his movement.
      const catchUp = Math.min((time - flight.start) / 600, 1);
      const offset = map.project(position, 0).subtract(flight.viewFrom);
      const center = map.unproject(flight.viewFrom.add(offset.multiplyBy(catchUp * catchUp * (3 - 2 * catchUp))), 0);
      moveCamera(() => map.setView(center, map.getZoom(), { animate: false }));
    }
    if (time - flight.lastSparkle > 40) {
      addSparkle(position);
      flight.lastSparkle = time;
    }
    if (progress === 1) land(flight.index);
  }

  fred.on("dragstart", () => {
    // Catching Fred in mid-air keeps the play state he had before the first grab.
    if (!flight) resumeAfterDrag = playing;
    flight = undefined;
    dragging = true;
    playing = false;
    lastFrame = undefined;
    clearTimeout(landingTimer);
    stopZoomTransition();
    moveCamera(() => map.stop());
    const element = fred.getElement();
    element.classList.remove("is-running", "is-giving", "is-flying", "is-landed");
    element.classList.add("is-panicked", "is-speaking");
    speech.textContent = "Au secours ! Où vais-je atterrir ?";
    speech.classList.remove("is-joke");
    updateButton();
  });

  fred.on("dragend", () => {
    const droppedPosition = fred.getLatLng();
    let nearestIndex = 0;
    let nearestDistance = Infinity;
    points.forEach((point, index) => {
      const distance = droppedPosition.distanceTo(point);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });

    currentSegment = Math.min(nearestIndex, Math.max(0, segments.length - 1));
    dragging = false;
    const element = fred.getElement();
    element.classList.remove("is-panicked");
    enableFollowing();
    if (reducedMotion.matches) {
      land(nearestIndex);
      return;
    }
    flight = {
      index: nearestIndex,
      from: map.project(droppedPosition, 0),
      to: map.project(points[nearestIndex], 0),
      viewFrom: map.project(map.getCenter(), 0),
      lastSparkle: 0
    };
    element.classList.add("is-flying");
    speech.textContent = "Abracadabra !";
    updateButton();
  });

  function frame(time) {
    if (flight) fly(time);
    if (playing) {
      if (lastFrame !== undefined) {
        const nextElapsed = elapsed + time - lastFrame;
        if (nextElapsed >= totalDuration) jokePlace = undefined;
        elapsed = nextElapsed % totalDuration;
      }
      let remaining = elapsed;
      let position = points[points.length - 1];
      let giving = false;
      let running = false;
      let speaking = false;
      const firstPlace = places[0];
      if (remaining < arrivalDuration(firstPlace)) {
        position = points[0];
        giving = Boolean(firstPlace.givesGifts) && remaining < greetingDuration(firstPlace);
        speaking = speakAtStop(firstPlace, remaining);
      } else {
        remaining -= arrivalDuration(firstPlace);
        for (let i = 0; i < segments.length; i++) {
          const travelTime = travelTimes[i];
          if (remaining < travelTime) {
            jokePlace = undefined;
            currentSegment = i;
            const fraction = remaining / travelTime;
            const start = map.project(points[i], 0);
            const end = map.project(points[i + 1], 0);
            position = map.unproject(start.add(end.subtract(start).multiplyBy(fraction)), 0);
            running = true;
            fred.getElement().style.setProperty("--run-direction", end.x < start.x ? "-1" : "1");
            break;
          }
          remaining -= travelTime;
          const place = places[i + 1];
          if (remaining < arrivalDuration(place)) {
            position = points[i + 1];
            currentSegment = i;
            giving = Boolean(place.givesGifts) && remaining < greetingDuration(place);
            speaking = speakAtStop(place, remaining);
            break;
          }
          remaining -= arrivalDuration(place);
        }
      }
      fred.setLatLng(position);
      fred.getElement().classList.toggle("is-giving", giving);
      fred.getElement().classList.toggle("is-running", running);
      fred.getElement().classList.toggle("is-speaking", speaking);
      updateSoundState();
    }
    // Following Fred while he is held would pull him away from the pointer; fly() handles flights.
    if (following && !dragging && !flight) followFred(time);
    lastFrame = time;
    requestAnimationFrame(frame);
  }

  toggle.disabled = totalDistance === 0;
  toggle.addEventListener("click", () => {
    playing = !playing;
    lastFrame = undefined;
    updateButton();
  });
  updateButton();
  requestAnimationFrame(frame);
}
