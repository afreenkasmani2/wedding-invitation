


const revealButton = document.getElementById("revealDate");
const dateCard = document.getElementById("dateCard");
const dateText = dateCard?.querySelector("strong");

if (revealButton && dateCard && dateText) {
  revealButton.addEventListener("click", () => {
    if (!dateCard.hidden) return;

    revealButton.classList.add("revealed");
    revealButton.setAttribute(
      "aria-label",
      "Wedding date revealed: 2nd January 2027"
    );

    window.setTimeout(() => {
      dateCard.hidden = false;

      const fullDate = "2nd January 2027";
      dateText.textContent = "";
      dateText.style.width = "0";
      dateText.style.overflow = "hidden";
      dateText.style.whiteSpace = "nowrap";

      let index = 0;
      const typing = window.setInterval(() => {
        dateText.textContent += fullDate[index];
        index++;

        if (index >= fullDate.length) {
          window.clearInterval(typing);
          dateText.style.width = "auto";
          dateText.style.overflow = "visible";
        }
      }, 75);
    }, 350);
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
    }, 5700);
  }, { once: true });
}
