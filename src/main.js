const menu = document.getElementById("menu");
const ul = document.getElementById("ul");
const item1 = document.getElementById("item1");
const item2 = document.getElementById("item2");
const item3 = document.getElementById("item3");
const item4 = document.getElementById("item4");

menu.addEventListener("click", () => {
  ul.classList.toggle("hiden");
});

item1.addEventListener("click", () => {
  menu.innerText = item1.innerText;
  ul.classList.toggle("hiden");
});

item2.addEventListener("click", () => {
  menu.innerText = item2.innerText;
  ul.classList.toggle("hiden");
});

item3.addEventListener("click", () => {
  menu.innerText = item3.innerText;
  ul.classList.toggle("hiden");
});

item4.addEventListener("click", () => {
  menu.innerText = item4.innerText;
  ul.classList.toggle("hiden");
});
