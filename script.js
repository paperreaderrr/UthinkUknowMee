const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

const enterBtn = document.getElementById("enter-btn");
const homeNav = document.getElementById("home-nav");
if (enterBtn && homeNav) {
  enterBtn.addEventListener("click", () => {
    homeNav.classList.add("visible");
    enterBtn.classList.add("hidden");
  });
}
