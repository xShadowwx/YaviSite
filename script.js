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
  {
    "name": "Architect",
    "bg": "#f4f4f4",
    "surface": "#ffffff",
    "hover": "#e8edf2",
    "text": "#333333",
    "muted": "#68737d",
    "line": "rgba(45,65,80,.18)",
    "accent": "#2879a8",
    "light": "#1e5d83",
    "nav": "rgba(244,244,244,.95)",
    "body": "Arial, sans-serif",
    "heading": "Arial, sans-serif",
    "button": "#ffffff"
  },
  {
    "name": "Cayman",
    "bg": "#eff7f5",
    "surface": "#ffffff",
    "hover": "#e1f0ec",
    "text": "#34495e",
    "muted": "#647b82",
    "line": "rgba(52,73,94,.16)",
    "accent": "#159957",
    "light": "#087a65",
    "nav": "rgba(239,247,245,.95)",
    "body": "Arial, sans-serif",
    "heading": "Arial, sans-serif",
    "button": "#ffffff"
  },
  {
    "name": "Dinky",
    "bg": "#f7f7f7",
    "surface": "#ffffff",
    "hover": "#eeeeee",
    "text": "#333333",
    "muted": "#777777",
    "line": "rgba(0,0,0,.14)",
    "accent": "#4183c4",
    "light": "#286090",
    "nav": "rgba(247,247,247,.95)",
    "body": "Arial, sans-serif",
    "heading": "Arial, sans-serif",
    "button": "#ffffff"
  },
  {
    "name": "Hacker",
    "bg": "#0b0f0b",
    "surface": "#111a11",
    "hover": "#1a281a",
    "text": "#b7f7b7",
    "muted": "#7eae7e",
    "line": "rgba(91,220,91,.25)",
    "accent": "#00ff41",
    "light": "#8cff8c",
    "nav": "rgba(11,15,11,.96)",
    "body": "monospace",
    "heading": "monospace",
    "button": "#071007"
  },
  {
    "name": "Leap Day",
    "bg": "#f4f7fb",
    "surface": "#ffffff",
    "hover": "#e9eef7",
    "text": "#34495e",
    "muted": "#718096",
    "line": "rgba(52,73,94,.16)",
    "accent": "#2879b9",
    "light": "#d64b4b",
    "nav": "rgba(244,247,251,.95)",
    "body": "Arial, sans-serif",
    "heading": "Arial, sans-serif",
    "button": "#ffffff"
  },
  {
    "name": "Merlot",
    "bg": "#24171f",
    "surface": "#33212c",
    "hover": "#452a39",
    "text": "#f6eaf0",
    "muted": "#c4aab7",
    "line": "rgba(246,220,232,.16)",
    "accent": "#b64c70",
    "light": "#e18aa5",
    "nav": "rgba(36,23,31,.96)",
    "body": "Georgia, serif",
    "heading": "Georgia, serif",
    "button": "#fff4f7"
  },
  {
    "name": "Midnight",
    "bg": "#121b2b",
    "surface": "#1b2940",
    "hover": "#263a59",
    "text": "#e7edf8",
    "muted": "#a5b5ce",
    "line": "rgba(190,210,240,.16)",
    "accent": "#4da6d9",
    "light": "#91d5ff",
    "nav": "rgba(18,27,43,.96)",
    "body": "Arial, sans-serif",
    "heading": "Arial, sans-serif",
    "button": "#071522"
  },
  {
    "name": "Minima",
    "bg": "#ffffff",
    "surface": "#f7f7f7",
    "hover": "#eeeeee",
    "text": "#424242",
    "muted": "#777777",
    "line": "rgba(0,0,0,.13)",
    "accent": "#2a7ae2",
    "light": "#1756a9",
    "nav": "rgba(255,255,255,.96)",
    "body": "Georgia, serif",
    "heading": "Arial, sans-serif",
    "button": "#ffffff"
  },
  {
    "name": "Minimal",
    "bg": "#fafafa",
    "surface": "#ffffff",
    "hover": "#f0f0f0",
    "text": "#333333",
    "muted": "#777777",
    "line": "rgba(0,0,0,.14)",
    "accent": "#6b8e73",
    "light": "#42694c",
    "nav": "rgba(250,250,250,.96)",
    "body": "Arial, sans-serif",
    "heading": "Arial, sans-serif",
    "button": "#ffffff"
  },
  {
    "name": "Modernist",
    "bg": "#f2f2f2",
    "surface": "#ffffff",
    "hover": "#e8e8e8",
    "text": "#333333",
    "muted": "#777777",
    "line": "rgba(0,0,0,.14)",
    "accent": "#2879a8",
    "light": "#185b80",
    "nav": "rgba(242,242,242,.96)",
    "body": "Arial, sans-serif",
    "heading": "Arial, sans-serif",
    "button": "#ffffff"
  },
  {
    "name": "Slate",
    "bg": "#272b31",
    "surface": "#343a43",
    "hover": "#414955",
    "text": "#f0f2f5",
    "muted": "#b1bac6",
    "line": "rgba(230,235,245,.16)",
    "accent": "#6b9fc9",
    "light": "#a9d2f2",
    "nav": "rgba(39,43,49,.96)",
    "body": "Arial, sans-serif",
    "heading": "Arial, sans-serif",
    "button": "#15191e"
  },
  {
    "name": "Tactile",
    "bg": "#f3eee5",
    "surface": "#fffaf1",
    "hover": "#eee3d2",
    "text": "#433b32",
    "muted": "#817466",
    "line": "rgba(67,59,50,.18)",
    "accent": "#a66a3f",
    "light": "#754526",
    "nav": "rgba(243,238,229,.96)",
    "body": "Georgia, serif",
    "heading": "Georgia, serif",
    "button": "#fffaf1"
  },
  {
    "name": "Time Machine",
    "bg": "#101b16",
    "surface": "#1b2c22",
    "hover": "#294332",
    "text": "#e2f1e5",
    "muted": "#a4b9a8",
    "line": "rgba(180,230,190,.17)",
    "accent": "#7cbd68",
    "light": "#b1e59b",
    "nav": "rgba(16,27,22,.96)",
    "body": "monospace",
    "heading": "monospace",
    "button": "#101b16"
  }
];
let themeIndex = 0;
const themeButton = document.getElementById("themeButton");

function applyTheme(index) {
  themeIndex = (index + themes.length) % themes.length;
  const theme = themes[themeIndex];
  const root = document.documentElement;
  const variables = {
    "--bg": theme.bg,
    "--surface": theme.surface,
    "--surface-hover": theme.hover,
    "--text": theme.text,
    "--muted": theme.muted,
    "--line": theme.line,
    "--accent": theme.accent,
    "--accent-light": theme.light,
    "--nav-bg": theme.nav,
    "--font-body": theme.body,
    "--font-heading": theme.heading,
    "--button-text": theme.button
  };
  Object.entries(variables).forEach(([name, value]) => root.style.setProperty(name, value));
  themeButton.textContent = "🎨 " + theme.name;
  themeButton.setAttribute("aria-label", "Current theme: " + theme.name + ". Click to change theme.");
  themeButton.title = theme.name + " theme — click for the next theme";
}

themeButton.addEventListener("click", () => applyTheme(themeIndex + 1));
applyTheme(0);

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

requestAnimationFrame(() => {
  document.querySelectorAll(".hero .reveal").forEach(element => element.classList.add("visible"));
});
