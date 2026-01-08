let slides = document.getElementsByClassName("slide");
let index = 0;

function carousel() {
  for (let i = 0; i < slides.length; i++)
    slides[i].style.display = "none";

  index++;
  if (index > slides.length) index = 1;
  slides[index - 1].style.display = "block";

  setTimeout(carousel, 2000);
}
carousel();

let text = document.getElementById("dynamicText");
let hour = new Date().getHours();

if (hour < 12)
  text.innerText = "Good Morning";
else if (hour < 18)
  text.innerText = "Good Afternoon";
else
  text.innerText = "Good Evening";
