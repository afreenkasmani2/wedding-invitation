// Wedding date reveal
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

// Flower and petal shower
const doorStage = document.getElementById("doorStage");
const petalLayer = document.getElementById("petalLayer");

if (
  petalLayer &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const petalCount = 84;

  const flowerColors = [
    ["#D9EEFF", "#78B8EA"],
    ["#E8D9FF", "#A887E8"],
    ["#BBDFFF", "#659BD8"],
    ["#F0E5FF", "#B99AE8"]
  ];

  for (let i = 0; i < petalCount; i++) {
    const isFlower = i % 5 === 0;
    const element = document.createElement("span");

    element.className = isFlower ? "flower" : "petal";

    const color = flowerColors[i % flowerColors.length];

    element.style.setProperty("--petal-light", color[0]);
    element.style.setProperty("--petal-dark", color[1]);
    element.style.setProperty("--left", `${(i * 37 + 8) % 100}%`);
    element.style.setProperty(
      "--size",
      `${isFlower ? 17 + (i % 3) * 5 : 9 + (i % 5) * 3}px`
    );
    element.style.setProperty("--duration", `${5.8 + (i % 5) * 1.15}s`);
    element.style.setProperty("--delay", `${(i % 9) * 0.42}s`);
    element.style.setProperty("--turn", `${i * 31}deg`);
    element.style.setProperty(
      "--drift",
      `${((i % 2) ? 1 : -1) * (24 + (i % 5) * 12)}px`
    );

    petalLayer.appendChild(element);
  }
}

// Opening the wedding invitation
const openDoorsButton = document.getElementById("openDoors");

if (doorStage && openDoorsButton) {
  let opened = false;

  openDoorsButton.addEventListener("click", () => {
    if (opened) return;

    opened = true;
    openDoorsButton.disabled = true;
    openDoorsButton.setAttribute(
      "aria-label",
      "Opening the wedding invitation"
    );

    doorStage.classList.add("is-opening");

    // Show the scroll cue as soon as the welcome artwork is revealed.
window.setTimeout(() => {
  document.body.classList.add("scroll-cue-visible");
}, 2800);

// Unlock the rest of the invitation after the doors finish opening.
window.setTimeout(() => {
  document.body.classList.remove("invitation-locked");
  document.body.classList.add("invitation-unlocked");
}, 5700);
  }, { once: true });
}
