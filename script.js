const revealTargets = document.querySelectorAll(
  ".mood-copy, .dish-cutout, .split-section, .visit"
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

revealTargets.forEach((target) => {
  target.classList.add("reveal");
  revealObserver.observe(target);
});

const moodText = document.querySelector("#moodText");
const moods = [
  "feel-good indulgence",
  "crispy buttery comfort",
  "fresh matcha calm",
  "spicy noodle warmth",
  "wholesome plate energy",
];

let moodIndex = 0;

setInterval(() => {
  if (!moodText) return;

  moodText.classList.add("is-changing");

  window.setTimeout(() => {
    moodIndex = (moodIndex + 1) % moods.length;
    moodText.textContent = moods[moodIndex];
    moodText.classList.remove("is-changing");
  }, 260);
}, 2400);
