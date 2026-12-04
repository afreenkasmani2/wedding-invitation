


const revealButton = document.getElementById("revealDate");
const dateCard = document.getElementById("dateCard");
const dateText = dateCard?.querySelector("strong");

if (revealButton && dateCard && dateText) {
  revealButton.addEventListener("click", () => {
    if (!dateCard.hidden) return;

    revealButton.classList.add("revealed");
    revealButton.disabled = true;

    window.setTimeout(() => {
      dateCard.hidden = false;
      dateText.textContent = "2nd January 2027";
      dateCard.classList.add("date-visible");
    }, 400);
  }, { once: true });
}


const doorStage = document.getElementById("doorStage");
const petalLayer = document.getElementById("petalLayer");

// Add a restrained shower of ivory and champagne-blush petals over the welcome artwork.
if (petalLayer && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const petalCount = 84;
  for (let i = 0; i < petalCount; i++) {
    const petal = document.createElement("span");
    petal.className = "petal";
    const petalColors = [
  ["#A9D9FF", "#398BD4"], // sky blue
  ["#FFC18A", "#E87532"], // orange
  ["#FFB6D0", "#E45B91"], // pink
  ["#B9E6B0", "#55A66A"], // green
  ["#FFF0A0", "#E5BB35"], // yellow
  ["#D8B8FF", "#9561CF"]  // purple
];

const color = petalColors[i % petalColors.length];
petal.style.setProperty("--petal-light", color[0]);
petal.style.setProperty("--petal-dark", color[1]);

const petalShapes = [
  "85% 10% 85% 10%",
  "70% 20% 90% 30%",
  "90% 15% 70% 25%",
  "75% 25% 85% 15%"
];
petal.style.borderRadius = petalShapes[i % petalShapes.length];
    petal.style.setProperty("--left", `${(i * 37 + 8) % 100}%`);
    petal.style.setProperty("--size", `${9 + (i % 5) * 3}px`);
    petal.style.setProperty("--duration", `${5.8 + (i % 5) * 1.15}s`);
    petal.style.setProperty("--delay", `${(i % 9) * 0.42}s`);
    petal.style.setProperty("--turn", `${i * 31}deg`);
    petal.style.setProperty("--drift", `${((i % 2) ? 1 : -1) * (24 + (i % 5) * 12)}px`);
    petalLayer.appendChild(petal);
  }
}

const openDoorsButton = document.getElementById("openDoors");

if (doorStage && openDoorsButton) {
  let opened = false;

  openDoorsButton.addEventListener("click", () => {
    if (opened) return;
    opened = true;
    openDoorsButton.disabled = true;
    openDoorsButton.setAttribute("aria-label", "Opening the wedding invitation");

   // Open the original split-image doors immediately on tap.
doorStage.classList.add("is-opening");

    // Unlock the rest of the invitation after the door transition completes.
    window.setTimeout(() => {
      document.body.classList.remove("invitation-locked");
      document.body.classList.add("invitation-unlocked");
    }, 5700);
  }, { once: true });
}
