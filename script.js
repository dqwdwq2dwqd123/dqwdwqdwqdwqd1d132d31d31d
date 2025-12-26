// Your 3-letter heart:
const HEART = "🤍";

function setHearts() {
  document.querySelectorAll("[data-heart]").forEach(el => {
    el.textContent = HEART;
  });
}

function toggleCard(card, forceOpen = null) {
  const btn = card.querySelector(".envBtn");
  const isOpen = card.classList.contains("open");
  const next = forceOpen === null ? !isOpen : forceOpen;

  card.classList.toggle("open", next);
  btn.setAttribute("aria-expanded", String(next));
}

function closeOthers(current) {
  document.querySelectorAll(".envelopeCard").forEach(c => {
    if (c !== current) toggleCard(c, false);
  });
}

function init() {
  setHearts();

  const cards = Array.from(document.querySelectorAll(".envelopeCard"));

  cards.forEach(card => {
    const btn = card.querySelector(".envBtn");
    btn.addEventListener("click", () => {
      closeOthers(card);   
      toggleCard(card);
    });
  });

  document.getElementById("showAllBtn").addEventListener("click", () => {
    cards.forEach(c => toggleCard(c, true));
  });

  document.getElementById("closeAllBtn").addEventListener("click", () => {
    cards.forEach(c => toggleCard(c, false));
  });

  if (!window.matchMedia("(max-width: 860px)").matches) toggleCard(cards[0], true);
}

init();
