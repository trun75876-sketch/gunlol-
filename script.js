const themeToggle = document.getElementById("themeToggle");
const copyButton = document.getElementById("copyButton");
const copyText = document.getElementById("copyText");
const toast = document.getElementById("toast");

themeToggle?.addEventListener("click", () => {
  document.body.classList.toggle("light");
  themeToggle.textContent = document.body.classList.contains("light") ? "☾" : "◐";
});

copyButton?.addEventListener("click", async () => {
  const text = window.location.href;
  try {
    await navigator.clipboard.writeText(text);
    copyText.textContent = "COPIED!";
    toast.textContent = "Profile link copied";
  } catch {
    toast.textContent = "Copy is unavailable in this browser";
  }
  toast.classList.add("show");
  window.setTimeout(() => {
    toast.classList.remove("show");
    copyText.textContent = "COPY PROFILE LINK";
  }, 1800);
});


// Entry screen: clicking the button or pressing Enter starts the experience.
// Starting audio inside this user gesture is allowed by browser autoplay rules.
const introScreen = document.getElementById("introScreen");
const enterButton = document.getElementById("enterButton");
const backgroundAudio = document.getElementById("backgroundAudio");
const audioToggle = document.getElementById("audioToggle");
const audioLabel = document.getElementById("audioLabel");
const audioControl = document.getElementById("audioControl");

let entered = false;
async function enterWebsite() {
  if (entered) return;
  entered = true;
  introScreen.classList.add("intro-hidden");
  document.body.classList.add("entered");
  try {
    await backgroundAudio.play();
    audioToggle.setAttribute("aria-pressed", "true");
    audioToggle.setAttribute("aria-label", "Pause background audio");
    audioLabel.textContent = "MUSIC ON";
    audioControl.classList.add("is-playing");
  } catch {
    audioLabel.textContent = "TAP TO PLAY";
    audioToggle.setAttribute("aria-pressed", "false");
  }
}
enterButton?.addEventListener("click", enterWebsite);
window.addEventListener("keydown", (event) => {
  if (!entered && (event.key === "Enter" || event.code === "NumpadEnter")) {
    event.preventDefault();
    enterWebsite();
  }
});

audioToggle?.addEventListener("click", async () => {
  if (backgroundAudio.paused) {
    try {
      await backgroundAudio.play();
      audioLabel.textContent = "MUSIC ON";
      audioToggle.firstChild.textContent = "Ⅱ ";
      audioToggle.setAttribute("aria-pressed", "true");
      audioToggle.setAttribute("aria-label", "Pause background audio");
      audioControl.classList.add("is-playing");
    } catch {
      audioLabel.textContent = "AUDIO UNAVAILABLE";
    }
  } else {
    backgroundAudio.pause();
    audioLabel.textContent = "MUSIC OFF";
    audioToggle.firstChild.textContent = "▶ ";
    audioToggle.setAttribute("aria-pressed", "false");
    audioToggle.setAttribute("aria-label", "Play background audio");
    audioControl.classList.remove("is-playing");
  }
});

// Smooth glowing cursor on mouse/trackpad devices.
const cursorDot = document.querySelector(".cursor-dot");
const cursorGlow = document.querySelector(".cursor-glow");
if (window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let x = innerWidth / 2, y = innerHeight / 2, gx = x, gy = y;
  window.addEventListener("pointermove", (event) => {
    x = event.clientX; y = event.clientY;
    cursorDot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }, { passive: true });
  const moveGlow = () => {
    gx += (x - gx) * .16; gy += (y - gy) * .16;
    cursorGlow.style.transform = `translate3d(${gx}px, ${gy}px, 0)`;
    requestAnimationFrame(moveGlow);
  };
  moveGlow();
  document.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("pointerenter", () => cursorGlow.classList.add("cursor-hover"));
    el.addEventListener("pointerleave", () => cursorGlow.classList.remove("cursor-hover"));
  });
}
