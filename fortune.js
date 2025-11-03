// 10 longer motivational quotes with sources (attribution kept general for coursework)
const fortunes = [
  { quote: "The only way to do great work is to love what you do.", source: "Steve Jobs — leadership collections" },
  { quote: "Whether you think you can or you think you can’t, you’re right.", source: "Carol S. Dweck — Mindset" },
  { quote: "Your time is limited, so don’t waste it living someone else’s life.", source: "Eckhart Tolle — The Power of Now" },
  { quote: "The secret of getting ahead is getting started.", source: "Robin Sharma — The Monk Who Sold His Ferrari" },
  { quote: "Success is not final, failure is not fatal: it is the courage to continue that counts.", source: "Winston Churchill — widely quoted" },
  { quote: "What you get by achieving your goals is not as important as what you become by achieving them.", source: "Stephen R. Covey — The 7 Habits" },
  { quote: "Don’t watch the clock; do what it does. Keep going.", source: "Sam Levenson — motivational collections" },
  { quote: "The best way to predict the future is to create it.", source: "Peter Drucker — The Effective Executive" },
  { quote: "You miss 100% of the shots you don’t take.", source: "Wayne Gretzky — widely quoted" },
  { quote: "The biggest risk is not taking any risk in a fast-changing world.", source: "Mark Zuckerberg — innovation talks" }
];

const box = document.getElementById("fortuneBox");
const textEl = document.getElementById("fortuneText");
const sourceEl = document.getElementById("fortuneSource");

let lastIndex = -1;

function pickFortune() {
  if (!fortunes.length) return;
  let i = Math.floor(Math.random() * fortunes.length);
  // avoid immediate repeat
  if (i === lastIndex && fortunes.length > 1) i = (i + 1) % fortunes.length;
  lastIndex = i;
  textEl.textContent = fortunes[i].quote;
  sourceEl.textContent = "— " + fortunes[i].source;
}

function randColor() {
  return "#" + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, "0");
}

// bind after DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  pickFortune();

  document.getElementById("btnNew").addEventListener("click", pickFortune);
  document.getElementById("btnFont").addEventListener("click", () => {
    box.style.color = randColor();
  });
  document.getElementById("btnBg").addEventListener("click", () => {
    box.style.backgroundColor = randColor();
  });
  document.getElementById("btnBorder").addEventListener("click", () => {
    box.style.borderColor = randColor();
  });
  document.getElementById("btnFontStyle").addEventListener("click", () => {
    const fonts = ["Georgia","Verdana","Courier New","Arial","Times New Roman","Trebuchet MS"];
    const sizes = ["1.2rem","1.3rem","1.4rem","1.5rem"];
    textEl.style.fontFamily = fonts[Math.floor(Math.random()*fonts.length)];
    textEl.style.fontSize = sizes[Math.floor(Math.random()*sizes.length)];
  });
});
