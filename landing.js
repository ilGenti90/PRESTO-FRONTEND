const enterContainer = document.getElementById("enterContainer");
const enterBtn = document.getElementById("enterBtn");

let enterShown = false;

function showEnterButton() {
  if (enterShown) return;
  enterContainer.classList.add("show");
  enterShown = true;
}

// mostra Enter dopo 5s
setTimeout(showEnterButton, 5000);

// oppure al primo click
document.body.addEventListener("click", showEnterButton, { once: true });

// click → home
enterBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  document.body.classList.add("fade-out");

  setTimeout(() => {
    window.location.href = "home.html";
  }, 800);
});
