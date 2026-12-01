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
  {    "bg": "#f4f4f4",
    "surface": "#ffffff",
    "hover": "#e8edf2",
    "text": "#333333",
    "muted": "#68737d",
    "line": "rgba(45,65,80,.18)",
    "accent": "#2879a8",
    "light": "#1e5d83",
    "nav": "rgba(244,244,244,.95)",
    "body": "'DM Sans', sans-serif",
    "heading": "'Space Grotesk', sans-serif",
    "button": "#ffffff"
  },
  {    "bg": "#eff7f5",
    "surface": "#ffffff",
    "hover": "#e1f0ec",
    "text": "#34495e",
    "muted": "#647b82",
    "line": "rgba(52,73,94,.16)",
    "accent": "#159957",
    "light": "#087a65",
    "nav": "rgba(239,247,245,.95)",
    "body": "'Nunito', sans-serif",
    "heading": "'Lato', sans-serif",
    "button": "#ffffff"
  },
  {    "bg": "#f7f7f7",
    "surface": "#ffffff",
    "hover": "#eeeeee",
    "text": "#333333",
    "muted": "#777777",
    "line": "rgba(0,0,0,.14)",
    "accent": "#4183c4",
    "light": "#286090",
    "nav": "rgba(247,247,247,.95)",
    "body": "'Lato', sans-serif",
    "heading": "'Nunito', sans-serif",
    "button": "#ffffff"
  },
  {    "bg": "#0b0f0b",
    "surface": "#111a11",
    "hover": "#1a281a",
    "text": "#b7f7b7",
    "muted": "#7eae7e",
    "line": "rgba(91,220,91,.25)",
    "accent": "#00ff41",
    "light": "#8cff8c",
    "nav": "rgba(11,15,11,.96)",
    "body": "'IBM Plex Mono', monospace",
    "heading": "'Courier Prime', monospace",
    "button": "#071007"
  },
  {    "bg": "#f4f7fb",
    "surface": "#ffffff",
    "hover": "#e9eef7",
    "text": "#34495e",
    "muted": "#718096",
    "line": "rgba(52,73,94,.16)",
    "accent": "#2879b9",
    "light": "#d64b4b",
    "nav": "rgba(244,247,251,.95)",
    "body": "'Poppins', sans-serif",
    "heading": "'Montserrat', sans-serif",
    "button": "#ffffff"
  },
  {    "bg": "#24171f",
    "surface": "#33212c",
    "hover": "#452a39",
    "text": "#f6eaf0",
    "muted": "#c4aab7",
    "line": "rgba(246,220,232,.16)",
    "accent": "#b64c70",
    "light": "#e18aa5",
    "nav": "rgba(36,23,31,.96)",
    "body": "'Playfair Display', serif",
    "heading": "'Lora', serif",
    "button": "#fff4f7"
  },
  {    "bg": "#121b2b",
    "surface": "#1b2940",
    "hover": "#263a59",
    "text": "#e7edf8",
    "muted": "#a5b5ce",
    "line": "rgba(190,210,240,.16)",
    "accent": "#4da6d9",
    "light": "#91d5ff",
    "nav": "rgba(18,27,43,.96)",
    "body": "'Outfit', sans-serif",
    "heading": "'DM Sans', sans-serif",
    "button": "#071522"
  },
  {    "bg": "#ffffff",
    "surface": "#f7f7f7",
    "hover": "#eeeeee",
    "text": "#424242",
    "muted": "#777777",
    "line": "rgba(0,0,0,.13)",
    "accent": "#2a7ae2",
    "light": "#1756a9",
    "nav": "rgba(255,255,255,.96)",
    "body": "'Lora', serif",
    "heading": "'Merriweather', serif",
    "button": "#ffffff"
  },
  {    "bg": "#fafafa",
    "surface": "#ffffff",
    "hover": "#f0f0f0",
    "text": "#333333",
    "muted": "#777777",
    "line": "rgba(0,0,0,.14)",
    "accent": "#6b8e73",
    "light": "#42694c",
    "nav": "rgba(250,250,250,.96)",
    "body": "'Montserrat', sans-serif",
    "heading": "'Raleway', sans-serif",
    "button": "#ffffff"
  },
  {    "bg": "#f2f2f2",
    "surface": "#ffffff",
    "hover": "#e8e8e8",
    "text": "#333333",
    "muted": "#777777",
    "line": "rgba(0,0,0,.14)",
    "accent": "#2879a8",
    "light": "#185b80",
    "nav": "rgba(242,242,242,.96)",
    "body": "'Raleway', sans-serif",
    "heading": "'Poppins', sans-serif",
    "button": "#ffffff"
  },
  {    "bg": "#272b31",
    "surface": "#343a43",
    "hover": "#414955",
    "text": "#f0f2f5",
    "muted": "#b1bac6",
    "line": "rgba(230,235,245,.16)",
    "accent": "#6b9fc9",
    "light": "#a9d2f2",
    "nav": "rgba(39,43,49,.96)",
    "body": "'Roboto Slab', serif",
    "heading": "'Lato', sans-serif",
    "button": "#15191e"
  },
  {    "bg": "#f3eee5",
    "surface": "#fffaf1",
    "hover": "#eee3d2",
    "text": "#433b32",
    "muted": "#817466",
    "line": "rgba(67,59,50,.18)",
    "accent": "#a66a3f",
    "light": "#754526",
    "nav": "rgba(243,238,229,.96)",
    "body": "'Merriweather', serif",
    "heading": "'Playfair Display', serif",
    "button": "#fffaf1"
  },
  {    "bg": "#101b16",
    "surface": "#1b2c22",
    "hover": "#294332",
    "text": "#e2f1e5",
    "muted": "#a4b9a8",
    "line": "rgba(180,230,190,.17)",
    "accent": "#7cbd68",
    "light": "#b1e59b",
    "nav": "rgba(16,27,22,.96)",
    "body": "'Courier Prime', monospace",
    "heading": "'IBM Plex Mono', monospace",
    "button": "#101b16"
  },
  {
      "bg": "#fff0f6",
      "surface": "#fffafd",
      "hover": "#ffe0ed",
      "text": "#54243d",
      "muted": "#9b6680",
      "line": "rgba(140,50,100,.16)",
      "accent": "#ff69a6",
      "light": "#d92e7b",
      "nav": "rgba(255,240,246,.96)",
      "body": "'Fredoka', sans-serif",
      "heading": "'Bubblegum Sans', cursive",
      "button": "#ffffff"
  },
  {
      "bg": "#fff4df",
      "surface": "#fffaf0",
      "hover": "#ffe8bd",
      "text": "#563b20",
      "muted": "#94734a",
      "line": "rgba(120,80,30,.17)",
      "accent": "#ff9f1c",
      "light": "#c96c00",
      "nav": "rgba(255,244,223,.96)",
      "body": "'Baloo 2', cursive",
      "heading": "'Lilita One', cursive",
      "button": "#ffffff"
  },
  {
      "bg": "#eafaff",
      "surface": "#f8fdff",
      "hover": "#d9f5ff",
      "text": "#173e59",
      "muted": "#5f8298",
      "line": "rgba(25,100,140,.16)",
      "accent": "#00a6d6",
      "light": "#087ca5",
      "nav": "rgba(234,250,255,.96)",
      "body": "'Bubblegum Sans', cursive",
      "heading": "'Fredoka', sans-serif",
      "button": "#ffffff"
  },
  {
      "bg": "#171329",
      "surface": "#241d3d",
      "hover": "#342955",
      "text": "#f4edff",
      "muted": "#b9a9d8",
      "line": "rgba(220,200,255,.17)",
      "accent": "#bd75ff",
      "light": "#e0b4ff",
      "nav": "rgba(23,19,41,.96)",
      "body": "'Chewy', cursive",
      "heading": "'Audiowide', sans-serif",
      "button": "#171329"
  },
  {
      "bg": "#f1f0ff",
      "surface": "#ffffff",
      "hover": "#e3e0ff",
      "text": "#29234f",
      "muted": "#7770a7",
      "line": "rgba(80,60,150,.16)",
      "accent": "#7562ed",
      "light": "#4e3bc2",
      "nav": "rgba(241,240,255,.96)",
      "body": "'Lilita One', cursive",
      "heading": "'Baloo 2', cursive",
      "button": "#ffffff"
  },
  {
      "bg": "#111827",
      "surface": "#1d293b",
      "hover": "#29384f",
      "text": "#f3f7ff",
      "muted": "#aab8ce",
      "line": "rgba(200,220,255,.16)",
      "accent": "#29d3c2",
      "light": "#8af7e8",
      "nav": "rgba(17,24,39,.96)",
      "body": "'Bungee', cursive",
      "heading": "'Orbitron', sans-serif",
      "button": "#111827"
  },
  {
      "bg": "#f4f0e8",
      "surface": "#fffdf7",
      "hover": "#e9e0d1",
      "text": "#302c27",
      "muted": "#80766a",
      "line": "rgba(70,60,45,.16)",
      "accent": "#e05b38",
      "light": "#a93620",
      "nav": "rgba(244,240,232,.96)",
      "body": "'Bebas Neue', sans-serif",
      "heading": "'Righteous', cursive",
      "button": "#ffffff"
  },
  {
      "bg": "#101820",
      "surface": "#1b2a36",
      "hover": "#293e4d",
      "text": "#f2f7fa",
      "muted": "#a7bbc8",
      "line": "rgba(180,220,240,.16)",
      "accent": "#00d1ff",
      "light": "#8beaff",
      "nav": "rgba(16,24,32,.96)",
      "body": "'Orbitron', sans-serif",
      "heading": "'Audiowide', sans-serif",
      "button": "#101820"
  },
  {
      "bg": "#fff5f0",
      "surface": "#fffdfb",
      "hover": "#ffe6dc",
      "text": "#56352e",
      "muted": "#98756c",
      "line": "rgba(120,70,55,.16)",
      "accent": "#f07855",
      "light": "#c84e31",
      "nav": "rgba(255,245,240,.96)",
      "body": "'Pacifico', cursive",
      "heading": "'Fredoka', sans-serif",
      "button": "#ffffff"
  },
  {
      "bg": "#151515",
      "surface": "#222222",
      "hover": "#333333",
      "text": "#f7f7f7",
      "muted": "#b5b5b5",
      "line": "rgba(255,255,255,.15)",
      "accent": "#ffdf00",
      "light": "#ffef80",
      "nav": "rgba(21,21,21,.97)",
      "body": "'Press Start 2P', cursive",
      "heading": "'Bebas Neue', sans-serif",
      "button": "#151515"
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
  themeButton.textContent = "🎨 Change theme";
  themeButton.setAttribute("aria-label", "Change website theme");
  themeButton.title = "Click to switch to the next theme";
}

const cycleThemesButton = document.getElementById("cycleThemesButton");

themeButton.addEventListener("click", () => applyTheme(themeIndex + 1));

cycleThemesButton.addEventListener("click", () => {
  if (cycleThemesButton.disabled) return;

  const totalChanges = themes.length * 5;
  let changesMade = 0;

  cycleThemesButton.disabled = true;
  themeButton.disabled = true;
  cycleThemesButton.textContent = "✨ Cycling...";

  const cycleTimer = setInterval(() => {
    applyTheme(themeIndex + 1);
    changesMade += 1;

    if (changesMade >= totalChanges) {
      clearInterval(cycleTimer);
      cycleThemesButton.disabled = false;
      themeButton.disabled = false;
      cycleThemesButton.textContent = "✨ Cycle 5x";
    }
  }, 180);
});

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
