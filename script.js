const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuToggle.textContent = isOpen ? "×" : "☰";
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    menuToggle.textContent = "☰";
  });
});

const themes = [
  {bg:"#0d1224",surface:"#151d35",hover:"#1b2745",accent:"#9b8aff",light:"#b9adff",nav:"rgba(13,18,36,.94)"},
  {bg:"#111827",surface:"#1d293b",hover:"#29384f",accent:"#5e9cff",light:"#9bc5ff",nav:"rgba(17,24,39,.94)"},
  {bg:"#171321",surface:"#261d32",hover:"#362746",accent:"#bd8cff",light:"#d4b5ff",nav:"rgba(23,19,33,.94)"},
  {bg:"#101b19",surface:"#1b2c27",hover:"#294038",accent:"#5ebd91",light:"#9be0bd",nav:"rgba(16,27,25,.94)"},
  {bg:"#20151b",surface:"#322129",hover:"#482c39",accent:"#e58ab1",light:"#ffc0d9",nav:"rgba(32,21,27,.94)"}
];
let themeIndex = 0;
document.getElementById("themeButton").addEventListener("click", () => {
  themeIndex = (themeIndex + 1) % themes.length;
  const theme = themes[themeIndex];
  const root = document.documentElement;
  root.style.setProperty("--bg", theme.bg);
  root.style.setProperty("--surface", theme.surface);
  root.style.setProperty("--surface-hover", theme.hover);
  root.style.setProperty("--accent", theme.accent);
  root.style.setProperty("--accent-light", theme.light);
  root.style.setProperty("--nav-bg", theme.nav);
});

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  revealItems.forEach(element => observer.observe(element));
} else {
  revealItems.forEach(element => element.classList.add("visible"));
}
// Make sure the top of the page is visible immediately.
requestAnimationFrame(() => {
  document.querySelectorAll(".hero .reveal").forEach(element => element.classList.add("visible"));
});