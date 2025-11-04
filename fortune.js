// ---------------- QUOTES ----------------
const fortunes = [
  { quote: "The only limit to our realization of tomorrow is our doubts of today.", source: "Franklin D. Roosevelt" },
  { quote: "Your time is limited, so don’t waste it living someone else’s life.", source: "Steve Jobs" },
  { quote: "Whether you think you can or think you can’t—you’re right.", source: "Henry Ford" },
  { quote: "The best way to predict the future is to create it.", source: "Peter Drucker" },
  { quote: "Discipline is the bridge between goals and accomplishment.", source: "Jim Rohn" },
  { quote: "We are what we repeatedly do. Excellence, then, is not an act, but a habit.", source: "Will Durant on Aristotle" },
  { quote: "Small daily improvements lead to stunning results.", source: "Robin Sharma" },
  { quote: "Fall seven times, stand up eight.", source: "Japanese Proverb" },
  { quote: "The key to success is consistency.", source: "Anonymous" },
  { quote: "Change your thoughts and you change your world.", source: "Norman Vincent Peale" },
];

// ---------------- THEMES ----------------
const themes = {
  green:  { bg: ["#14532d","#16a34a","#15803d","#22c55e"], font: ["#f0fdf4","#dcfce7","#bbf7d0"], border: ["#166534","#15803d","#22c55e"], fonts: ["Georgia","Garamond","Palatino"], sizes: ["1.4rem","1.5rem","1.6rem"] },
  yellow: { bg: ["#facc15","#eab308","#fef08a","#fde047"], font: ["#1f2937","#0f172a","#78350f"], border: ["#ca8a04","#f59e0b","#d97706"], fonts: ["Verdana","Tahoma","Trebuchet MS"], sizes: ["1.3rem","1.5rem","1.7rem"] },
  blue:   { bg: ["#1e3a8a","#2563eb","#3b82f6","#60a5fa"], font: ["#f8fafc","#e0f2fe","#f0f9ff"], border: ["#1d4ed8","#3b82f6","#60a5fa"], fonts: ["'Segoe UI'","Roboto","Inter"], sizes: ["1.5rem","1.6rem","1.7rem"] },
  orange: { bg: ["#f97316","#ea580c","#fb923c","#fdba74"], font: ["#fff7ed","#1c1917","#431407"], border: ["#c2410c","#ea580c","#f97316"], fonts: ["'Times New Roman'","Georgia","Serif"], sizes: ["1.4rem","1.6rem","1.8rem"] }
};

// ---------------- DOM references ----------------
const box = document.getElementById("fortuneBox");
const fortuneEl = document.getElementById("fortuneText");
const sourceEl  = document.getElementById("fortuneSource");

const btnA = document.getElementById("btnThemeA");
const btnB = document.getElementById("btnThemeB");
const btnC = document.getElementById("btnThemeC");
const btnD = document.getElementById("btnThemeD");

function randFrom(arr){ return arr[Math.floor(Math.random()*arr.length)]; }
let lastQuote = -1;
function pickQuoteIndex() {
  if (fortunes.length <= 1) return 0;
  let i = Math.floor(Math.random()*fortunes.length);
  if (i === lastQuote) i = (i + 1) % fortunes.length;
  lastQuote = i;
  return i;
}

// Apply a full theme: change quote + style + colors
function applyTheme(key){
  const t = themes[key];
  const i = pickQuoteIndex();
  fortuneEl.textContent = fortunes[i].quote;
  sourceEl.textContent  = "— " + fortunes[i].source;

  box.style.backgroundColor = randFrom(t.bg);
  box.style.color = randFrom(t.font);
  box.style.borderColor = randFrom(t.border);
  fortuneEl.style.fontFamily = randFrom(t.fonts);
  fortuneEl.style.fontSize = randFrom(t.sizes);
}

document.addEventListener("DOMContentLoaded", () => {
  applyTheme("green");          // default
  btnA.addEventListener("click", ()=>applyTheme("green"));
  btnB.addEventListener("click", ()=>applyTheme("yellow"));
  btnC.addEventListener("click", ()=>applyTheme("blue"));
  btnD.addEventListener("click", ()=>applyTheme("orange"));
});
