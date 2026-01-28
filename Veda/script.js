const rememberMusic = document.getElementById("rememberMusic");
const buttons = document.querySelectorAll(".choices button");
const gate = document.getElementById("gate");
const site = document.getElementById("site");
const rememberExtra = document.getElementById("remember-extra");
const contents = document.querySelectorAll(".content");
const timelineItems = document.querySelectorAll(".time-item");
const finalLine = document.getElementById("final-line");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const choice = btn.dataset.choice;
    gate.style.display = "none";
    site.classList.remove("hidden");
    document.body.classList.add(choice);

    if (choice === "remember") {
  rememberExtra.classList.remove("hidden");

  rememberMusic.volume = 0;
  rememberMusic.play();

  let vol = 0;
  const fadeIn = setInterval(() => {
    if (vol < 0.4) {
      vol += 0.02;
      rememberMusic.volume = vol;
    } else {
      clearInterval(fadeIn);
    }
  }, 200);

} else {
  rememberExtra.classList.add("hidden");

  rememberMusic.pause();
  rememberMusic.currentTime = 0;
}

  });
});

window.addEventListener("scroll", () => {
  contents.forEach(c => {
    if (c.getBoundingClientRect().top < window.innerHeight * 0.8) {
      c.classList.add("show");
    }
  });

  if (document.body.classList.contains("remember")) {
    timelineItems.forEach(item => {
      if (item.getBoundingClientRect().top < window.innerHeight * 0.8) {
        item.classList.add("show");
      }
    });
  }

  if (
    document.body.classList.contains("letgo") &&
    window.scrollY > document.body.scrollHeight - window.innerHeight - 120
  ) {
    finalLine.style.opacity = "1";
  }
});
