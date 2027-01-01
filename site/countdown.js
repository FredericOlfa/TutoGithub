"use strict";

const daysLeft = document.getElementById("days-left");
const secondsPerDay = 24 * 60 * 60;
const secondsPerHour = 60 * 60;
const returnDate = new Date(2027, 11, 24).getTime();

function updateCountdown() {
  let remainingSeconds = Math.max(0, Math.ceil((returnDate - Date.now()) / 1000));
  const days = Math.floor(remainingSeconds / secondsPerDay);
  remainingSeconds %= secondsPerDay;
  const hours = Math.floor(remainingSeconds / secondsPerHour);
  remainingSeconds %= secondsPerHour;
  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;

  const formatUnit = (value, singular, plural) => `${value} ${value > 1 ? plural : singular}`;
  daysLeft.textContent = [
    formatUnit(days, "jour", "jours"),
    formatUnit(hours, "heure", "heures"),
    formatUnit(minutes, "minute", "minutes"),
    formatUnit(seconds, "seconde", "secondes")
  ].join(", ");
}

updateCountdown();
window.setInterval(updateCountdown, 1000);
