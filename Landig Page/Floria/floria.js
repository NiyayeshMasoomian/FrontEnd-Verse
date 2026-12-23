let menuBtn = document.querySelector(".toggler");
let closeMenu = document.querySelector(".close");
let menu = document.querySelector(".menu");

if (menuBtn && menu) {
  menuBtn.addEventListener("click", showMenu);
}
if (closeMenu && menu) {
  closeMenu.addEventListener("click", removeMenu);
}
function showMenu() {
  menu.classList.add("collapce");
}
function removeMenu() {
    menu.classList.remove("collapce");
}

let btnLike = document.querySelectorAll(".like-toggler");
btnLike.forEach(function (btn) {
  btn.addEventListener("click", show);
  function show() {
    let heart = btn.querySelector(".like");
    heart.classList.toggle("red");
  }
});
