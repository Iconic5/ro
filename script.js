/* Stars */
function createStars() {
  for (let i = 0; i < 120; i++) {
    let star = document.createElement("div");
    star.className = "star";
    star.style.top = Math.random() * 100 + "%";
    star.style.left = Math.random() * 100 + "%";
    document.querySelector(".stars").appendChild(star);
  }
}

/* Confetti */
function confetti() {
  for (let i = 0; i < 100; i++) {
    let c = document.createElement("div");
    c.className = "confetti";
    c.style.left = Math.random() * 100 + "%";
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 3000);
  }
}
