let btnLike = document.querySelectorAll(".like-toggler");
btnLike.forEach(function (btn) {
  btn.addEventListener("click", show);
  function show() {
    let heart = btn.querySelector(".like");
    heart.classList.toggle("red");
  }
});