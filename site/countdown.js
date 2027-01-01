"use strict";

const daysLeft = document.getElementById("days-left");
const dayInMilliseconds = 24 * 60 * 60 * 1000;
const returnDate = Date.UTC(2027, 11, 24);

function updateCountdown() {
  const today = new Date();
  const todayAtUtcMidnight = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  const remainingDays = Math.max(0, Math.ceil((returnDate - todayAtUtcMidnight) / dayInMilliseconds));
  daysLeft.textContent = `${remainingDays} ${remainingDays === 1 ? "jour" : "jours"}`;
}

function updateAtNextMidnight() {
  const now = new Date();
  const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);

  window.setTimeout(() => {
    updateCountdown();
    updateAtNextMidnight();
  }, nextMidnight.getTime() - now.getTime());
}

updateCountdown();
updateAtNextMidnight();
