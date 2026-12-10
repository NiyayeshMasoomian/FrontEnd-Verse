let menuBtn = document.querySelector(".toggler");
let menu = document.querySelector(".navbar-menu");


if(menuBtn&&menu){
    menuBtn.addEventListener("click",showMenu);
}
function showMenu() {
    menu.classList.toggle("collapce")
}