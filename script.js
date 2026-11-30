function openBox(id) {
  document.getElementById(id).style.display = "block";
  document.getElementById("overlay").style.display = "block";
}

function closeBox(id) {
  document.getElementById(id).style.display = "none";
  document.getElementById("overlay").style.display = "none";
}

function closeAll() {
  var popups = document.getElementsByClassName("popup");
  for (var i = 0; i < popups.length; i++) {
    popups[i].style.display = "none";
  }
  document.getElementById("overlay").style.display = "none";
}

var themes = [
  { bg: "#cfeaff", main: "#1b3a8a" },
  { bg: "#ffd6e8", main: "#a1245f" },
  { bg: "#d4f5d4", main: "#1f6b2e" },
  { bg: "#e6dcff", main: "#5a2ea6" },
  { bg: "#ffe9b8", main: "#a85a00" }
];
var themeNumber = 0;

function changeColor() {
  themeNumber = themeNumber + 1;
  if (themeNumber >= themes.length) {
    themeNumber = 0;
  }
  var root = document.documentElement;
  root.style.setProperty("--bg", themes[themeNumber].bg);
  root.style.setProperty("--main", themes[themeNumber].main);
}

var likes = 0;

function addLike() {
  likes = likes + 1;
  document.getElementById("likeCount").textContent = likes;
}
