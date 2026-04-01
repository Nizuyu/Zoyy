// ── Page navigation ──────────────────────────
function showPage(id) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

function goBack() {
  stopMusic();
  showPage("page-gifts");
}

// ── Kitty / Yes-No game ───────────────────────
let noCount = 0;
let yesScale = 1;

const questions = CONFIG.questions;

function clickNo() {
  noCount++;
  yesScale += 0.35;

  const btnYes = document.getElementById("btn-yes");
  const btnNo  = document.getElementById("btn-no");
  const qText  = document.getElementById("question-text");
  const kitty  = document.getElementById("kitty");

  // Grow yes button
  btnYes.style.transform = `scale(${yesScale})`;

  // Update question
  const q = questions[Math.min(noCount, questions.length - 1)];
  qText.textContent = q;

  // Kitty sad animation
  kitty.classList.remove("wiggle");
  void kitty.offsetWidth;
  kitty.classList.add("wiggle");

  // Show tears and sad mouth
  const tears = document.getElementById("tears");
  const mouthNormal = document.getElementById("mouth-normal");
  const mouthSad = document.getElementById("mouth-sad");
  const sparkles = document.getElementById("sparkles");

  tears.style.opacity = "1";
  mouthNormal.style.opacity = "0";
  mouthSad.style.opacity = "1";
  sparkles.style.opacity = "0.5";

  // Reset after animation
  setTimeout(() => {
    tears.style.opacity = "0";
    mouthNormal.style.opacity = "1";
    mouthSad.style.opacity = "0";
    sparkles.style.opacity = "1";
  }, 800);

  // After 4 No clicks, hide No button
  if (noCount >= 4) {
    btnNo.style.opacity = "0";
    btnNo.style.pointerEvents = "none";
  }
}

function clickYes() {
  const kitty = document.getElementById("kitty");
  const mouthNormal = document.getElementById("mouth-normal");
  const mouthHappy = document.getElementById("mouth-happy");
  const sparkles = document.getElementById("sparkles");

  // Happy kitty
  kitty.classList.add("happy");
  mouthNormal.style.opacity = "0";
  mouthHappy.style.opacity = "1";
  sparkles.style.opacity = "1";

  document.getElementById("speech-bubble").innerHTML = "Yay!! I knew it! 🎉💕";
  document.getElementById("btn-group").style.display = "none";

  setTimeout(() => {
    showPage("page-gifts");
    spawnPetals();
  }, 1200);
}

// ── Gift selection ────────────────────────────
function openGift(type) {
  if (type === "flowers") {
    document.getElementById("flower-title").textContent = CONFIG.flowerTitle;
    document.getElementById("flower-msg").textContent   = CONFIG.flowerMessage;
    showPage("page-flowers");
    animateBouquet();
  } else if (type === "music") {
    document.getElementById("music-title-big").textContent = CONFIG.songTitle;
    document.getElementById("music-msg").textContent       = CONFIG.songMessage;
    document.getElementById("player-song-name").textContent = CONFIG.songTitle;
    const src = document.querySelector("#bg-music source");
    if (CONFIG.songFile) src.src = CONFIG.songFile;
    document.getElementById("bg-music").load();
    showPage("page-music");
  } else if (type === "letter") {
    document.getElementById("letter-text").textContent      = CONFIG.letter;
    document.getElementById("letter-signature").textContent = CONFIG.signature;
    document.getElementById("closing-text").textContent     = CONFIG.closingMessage;
    // reset envelope state
    document.getElementById("envelope").classList.remove("open");
    document.getElementById("envelope-intro").classList.remove("hidden");
    document.getElementById("letter-content").classList.add("hidden");
    showPage("page-letter");
  }
}

// ── Flowers animation ─────────────────────────
function animateBouquet() {
  const flowers = document.querySelectorAll(".flower");
  flowers.forEach((f, i) => {
    f.style.animationDelay = `${i * 0.12}s`;
    f.classList.remove("bloom");
    void f.offsetWidth;
    f.classList.add("bloom");
  });
}

// ── Music player ──────────────────────────────
function toggleMusic() {
  const audio = document.getElementById("bg-music");
  const btn   = document.getElementById("player-btn");
  const vinyl = document.getElementById("vinyl");
  if (audio.paused) {
    audio.play().catch(() => {});
    btn.textContent = "⏸";
    vinyl.classList.add("spinning");
  } else {
    audio.pause();
    btn.textContent = "▶";
    vinyl.classList.remove("spinning");
  }
}

function stopMusic() {
  const audio = document.getElementById("bg-music");
  audio.pause();
  audio.currentTime = 0;
  const btn = document.getElementById("player-btn");
  if (btn) btn.textContent = "▶";
  const vinyl = document.getElementById("vinyl");
  if (vinyl) vinyl.classList.remove("spinning");
}

// ── Envelope / Letter ─────────────────────────
function openEnvelope() {
  const env = document.getElementById("envelope");
  env.classList.add("open");
  setTimeout(() => {
    document.getElementById("envelope-intro").classList.add("hidden");
    document.getElementById("letter-content").classList.remove("hidden");
    document.getElementById("letter-content").classList.add("fade-in");
  }, 800);
}

// ── Floating petals ───────────────────────────
function spawnPetals() {
  const container = document.getElementById("petals");
  if (!container) return;
  container.innerHTML = "";
  const symbols = ["🌸", "🌹", "💕", "✨", "🌷", "💖"];
  for (let i = 0; i < 20; i++) {
    const p = document.createElement("span");
    p.className = "petal";
    p.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    p.style.left = Math.random() * 100 + "vw";
    p.style.animationDuration = (4 + Math.random() * 6) + "s";
    p.style.animationDelay    = (Math.random() * 6) + "s";
    p.style.fontSize = (14 + Math.random() * 14) + "px";
    container.appendChild(p);
  }
}
