const button1 = document.querySelector(".button1");
const button2 = document.querySelector(".button-2");
const nav = document.getElementById("divka1");
const nav2 = document.getElementById("divka2");
button1.addEventListener("click", function () {
  nav.classList.toggle("active");
});
button2.addEventListener("click", function () {
  nav2.classList.toggle("active");
});
