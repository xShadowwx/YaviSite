const topics = {
  badminton: { emoji: "🏸", title: "Badminton", text: "Badminton is one of my favourite sports. I like the quick rallies, the challenge of improving, and getting a good game going." },
  gaming: { emoji: "🎮", title: "Gaming", text: "I enjoy video games because there is always something new to explore, build, or get better at. It's also a fun way to hang out with friends." },
  music: { emoji: "🎵", title: "Music", text: "Music fits pretty much every mood. Whether I'm relaxing or doing something else, having a good playlist makes it better." },
  friends: { emoji: "🫶", title: "Friends", text: "Spending time with friends is always a good time. The random conversations and funny memories are the best part." },
  piano: { emoji: "🎹", title: "Keyboard", text: "I'm learning songs on the keyboard, practising a little at a time, and working on getting smoother with both hands." },
  creative: { emoji: "💻", title: "Creating", text: "I like making things and turning ideas into real projects. This website is one example—and there's always something new to try." }
};

const backdrop = document.getElementById("modalBackdrop");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
const modalEmoji = document.getElementById("modalEmoji");

function openTopic(topic) {
  const item = topics[topic];
  if (!item) return;
  modalTitle.textContent = item.title;
  modalText.textContent = item.text;
  modalEmoji.textContent = item.emoji;
  backdrop.hidden = false;
  document.getElementById("modalClose").focus();
}
function closeModal() {
  backdrop.hidden = true;
}
document.querySelectorAll(".interest-card").forEach(card => {
  card.addEventListener("click", () => openTopic(card.dataset.topic));
});
document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("modalDone").addEventListener("click", closeModal);
backdrop.addEventListener("click", event => {
  if (event.target === backdrop) closeModal();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeModal();
});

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
    menuToggle.textContent = "☰";
  });
});

document.getElementById("themeButton").addEventListener("click", () => {
  document.body.classList.toggle("alt-theme");
  showToast(document.body.classList.contains("alt-theme") ? "✨ New vibe unlocked!" : "Back to the original vibe.");
});

const facts = [
  "Fun fact: this whole website is made with HTML, CSS and JavaScript. 💻",
  "Reminder: getting better at something takes practice. Keep going! 🚀",
  "Today's mission: learn something new and have fun doing it. ✨",
  "A good playlist can make almost anything better. 🎧",
  "You made it to the fun zone. That's pretty cool. 🪩"
];
document.getElementById("surpriseButton").addEventListener("click", () => {
  const fact = facts[Math.floor(Math.random() * facts.length)];
  showToast(fact);
});

let likes = 0;
document.getElementById("likeButton").addEventListener("click", () => {
  likes += 1;
  document.getElementById("likeCount").textContent = likes;
  document.getElementById("likeNote").textContent = likes === 1 ? "Thanks for the like! ✨" : "You're making this page popular! 💜";
  document.getElementById("likeButton").firstChild.textContent = "♥ Liked ";
});

let toastTimeout;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("show"), 2800);
}

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

const progress = document.getElementById("scrollProgress");
window.addEventListener("scroll", () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const amount = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progress.style.width = amount + "%";
}, { passive: true });

document.getElementById("year").textContent = new Date().getFullYear();