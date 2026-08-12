/* =========================
   TYPING ANIMATION
========================= */

const typing = document.querySelector(".typing");

const text = "Hello, I'm|Kenneth Ian!";

let index = 0;

function typeWriter() {
  if (index < text.length) {
    const currentText = text.substring(0, index + 1);

    typing.innerHTML = currentText.replace("|", "<br>");

    index++;

    setTimeout(typeWriter, 100);
  }
}

window.addEventListener("load", typeWriter);

/* =========================
   LIGHT / DARK MODE
========================= */

const themeToggle = document.querySelector("#theme-toggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
});
