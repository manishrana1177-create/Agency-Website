const header = document.querySelector("[data-elevate]");
const cursorDot = document.querySelector(".cursor-dot");
const cursorGlow = document.querySelector(".cursor-glow");
const revealItems = document.querySelectorAll(".reveal, .reveal-group");
const tiltCards = document.querySelectorAll(".tilt-card");
const magneticItems = document.querySelectorAll(".magnetic");

const setHeaderState = () => {
  header?.classList.toggle("is-elevated", window.scrollY > 8);
};

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

const pointerFine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
let cursorX = 0;
let cursorY = 0;
let glowX = 0;
let glowY = 0;

if (pointerFine && cursorDot && cursorGlow) {
  document.body.classList.add("has-pointer");

  window.addEventListener("mousemove", (event) => {
    document.body.classList.add("pointer-ready");
    cursorX = event.clientX;
    cursorY = event.clientY;
    cursorDot.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
  });

  const animateCursor = () => {
    glowX += (cursorX - glowX) * 0.13;
    glowY += (cursorY - glowY) * 0.13;
    cursorGlow.style.transform = `translate3d(${glowX}px, ${glowY}px, 0) translate(-50%, -50%)`;
    requestAnimationFrame(animateCursor);
  };

  animateCursor();

  document.querySelectorAll("a, button, input, select, .tilt-card").forEach((item) => {
    item.addEventListener("mouseenter", () => document.body.classList.add("cursor-active"));
    item.addEventListener("mouseleave", () => document.body.classList.remove("cursor-active"));
  });
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { rootMargin: "0px 0px -12% 0px", threshold: 0.18 }
);

revealItems.forEach((item) => revealObserver.observe(item));

if (pointerFine) {
  tiltCards.forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${y * -4}deg) rotateY(${x * 5}deg) translateY(-4px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });

  magneticItems.forEach((item) => {
    item.addEventListener("mousemove", (event) => {
      const rect = item.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      item.style.transform = `translate(${x * 0.08}px, ${y * 0.12}px)`;
    });

    item.addEventListener("mouseleave", () => {
      item.style.transform = "";
    });
  });
}

document.querySelector(".contact-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const button = event.currentTarget.querySelector("button");
  button.textContent = "Audit requested";
  button.disabled = true;
});
