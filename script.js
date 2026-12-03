
const revealButton = document.getElementById("revealDate");
const dateCard = document.getElementById("dateCard");
const dateEnvelope = document.getElementById("dateEnvelope");

if (revealButton && dateCard && dateEnvelope) {
  revealButton.addEventListener("click", () => {
    if (dateEnvelope.classList.contains("is-open")) return;

    dateEnvelope.classList.add("is-open");

    // Let the envelope flap lift before the date card emerges.
    window.setTimeout(() => {
      dateCard.hidden = false;
      revealButton.setAttribute(
        "aria-label",
        "Wedding date revealed: 2nd January 2027"
      );
    }, 650);
  }, { once: true });
}


const doorStage = document.getElementById("doorStage");
const petalLayer = document.getElementById("petalLayer");

// Add a restrained shower of ivory and champagne-blush petals over the welcome artwork.
if (petalLayer && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const petalCount = 42;
  for (let i = 0; i < petalCount; i++) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.style.setProperty("--left", `${(i * 37 + 8) % 100}%`);
    petal.style.setProperty("--size", `${9 + (i % 5) * 3}px`);
    petal.style.setProperty("--duration", `${7 + (i % 5) * 1.4}s`);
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
    }, 6450);
  }, { once: true });
}
