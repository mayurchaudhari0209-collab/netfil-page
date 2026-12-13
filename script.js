const modal = document.getElementById("info-modal");
const toast = document.getElementById("toast");
let toastTimer;
function notify(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}
function openModal() { modal.classList.add("show"); modal.setAttribute("aria-hidden", "false"); }
function closeModal() { modal.classList.remove("show"); modal.setAttribute("aria-hidden", "true"); }
document.getElementById("more-info").addEventListener("click", openModal);
document.getElementById("modal-close").addEventListener("click", closeModal);
document.getElementById("modal-play").addEventListener("click", () => { closeModal(); notify("Demo player: connect your licensed video source to stream."); });
document.getElementById("play-feature").addEventListener("click", () => notify("Demo player: connect your licensed video source to stream."));
document.querySelectorAll(".title-card").forEach(card => card.addEventListener("click", () => notify(`${card.dataset.title} selected — demo title details.`)));
document.getElementById("search-toggle").addEventListener("click", () => {
  const input = document.getElementById("search-input");
  input.classList.toggle("open");
  if (input.classList.contains("open")) input.focus();
});
document.getElementById("search-input").addEventListener("input", event => {
  const query = event.target.value.toLowerCase().trim();
  document.querySelectorAll(".title-card").forEach(card => {
    card.style.display = !query || card.dataset.title.toLowerCase().includes(query) ? "" : "none";
  });
});
modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });