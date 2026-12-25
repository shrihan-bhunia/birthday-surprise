// Change the password here if you want a different one.
const SECRET_PASSWORD = "08022027";

document.addEventListener("DOMContentLoaded", () => {
  createFloatingHearts();

  const page = document.body.dataset.page;

  if (page === "welcome") {
    const form = document.getElementById("password-form");
    const input = document.getElementById("password");
    const message = document.getElementById("password-message");

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (input.value.trim() === SECRET_PASSWORD) {
        message.textContent = "A little magic is on its way… 💗";
        sessionStorage.setItem("birthdayUnlocked", "yes");
        window.location.href = "birthday.html";
      } else {
        message.textContent = "That isn't the secret password. Try again, sweetheart. ♡";
        input.value = "";
        input.focus();
      }
    });
  }

  if (page === "letter") {
    const scene = document.getElementById("envelope-scene");
    const openButton = document.getElementById("open-envelope");
    const letter = document.getElementById("birthday-letter");
    const caption = document.getElementById("envelope-caption");
    const readAgain = document.getElementById("read-again");
    const youtubePlayer = document.getElementById("birthday-youtube");

    // Attempt to start the song as soon as the letter page loads.
    // Some browsers block autoplay with sound; the visible YouTube player
    // remains available so the visitor can press Play if needed.
    if (youtubePlayer && youtubePlayer.dataset.embedUrl) {
      youtubePlayer.src = youtubePlayer.dataset.embedUrl;
    }

    openButton.addEventListener("click", () => {
      if (scene.classList.contains("opening")) return;
      scene.classList.add("opening");
      caption.textContent = "A little message, from my heart to yours…";
      openButton.disabled = true;

      window.setTimeout(() => {
        scene.classList.add("fade-away");
        letter.classList.remove("hidden");
        requestAnimationFrame(() => letter.classList.add("revealed"));
        burstHearts();
        window.setTimeout(() => scene.classList.add("hidden"), 500);
      }, 1150);
    });

    readAgain.addEventListener("click", () => {
      letter.classList.remove("revealed");
      window.setTimeout(() => {
        letter.classList.add("hidden");
        scene.classList.remove("hidden", "opening", "fade-away");
        openButton.disabled = false;
        caption.textContent = "Made with love. Open when you're ready. 💗";
      }, 350);
    });
  }

  if (page === "birthday") {
    const cutButton = document.getElementById("cut-ribbon");
    const giftBox = document.getElementById("gift-box");
    const caption = document.getElementById("ribbon-caption");
    const letterLink = document.getElementById("letter-link");

    cutButton.addEventListener("click", () => {
      giftBox.classList.add("open");
      caption.textContent = "Surprise! There's something from my heart for you. 💕";
      cutButton.classList.add("hidden");
      letterLink.classList.remove("hidden");
      burstHearts();
    });
  }
});

function createFloatingHearts() {
  const field = document.querySelector(".heart-field");
  if (!field) return;
  const symbols = ["♡", "♥", "ღ", "💕"];
  for (let i = 0; i < 18; i++) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${14 + Math.random() * 24}px`;
    heart.style.animationDuration = `${9 + Math.random() * 12}s`;
    heart.style.animationDelay = `${Math.random() * 12}s`;
    field.appendChild(heart);
  }
}

function burstHearts() {
  const field = document.querySelector(".heart-field");
  if (!field) return;
  for (let i = 0; i < 22; i++) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = "♥";
    heart.style.left = `${10 + Math.random() * 80}%`;
    heart.style.bottom = "35%";
    heart.style.fontSize = `${16 + Math.random() * 20}px`;
    heart.style.animationDuration = `${2 + Math.random() * 2}s`;
    field.appendChild(heart);
    setTimeout(() => heart.remove(), 4500);
  }
}
