"use strict";

/* -------------------------------------------------
   1) SCROLL-OBSERVER: Tildel .show-animate ved scroll
--------------------------------------------------- */
const sections = document.querySelectorAll("section");

// Overvåg scroll og aktiver .show-animate på sektioner
window.onscroll = () => {
  sections.forEach((sec) => {
    const scrollDistance = window.scrollY;
    const secDistance = sec.offsetTop;

    if (scrollDistance >= secDistance) {
      sec.classList.add("show-animate");
    } else {
      sec.classList.remove("show-animate");
    }
  });
};

/* -------------------------------------------------
   2) HOVER-EFFEKT PÅ FØRSTE SEKTION (eksempel)
--------------------------------------------------- */
const sectionOne = document.querySelector(".sec1");

if (sectionOne) {
  sectionOne.addEventListener("mouseover", function () {
    this.classList.add("scale");
  });

  sectionOne.addEventListener("mouseout", function () {
    this.classList.remove("scale");
  });
}


// NYT NYT Vanilla JS

const car = new Audio("audio/car-engine-sound.mp3");
const Car2 = new Audio("audio/car-engine-sound.mp3");
const Car3 = new Audio("audio/car-engine-sound.mp3");

const car1 = document.getElementById("car1");
const car2 = document.getElementById("car2");
const car3 = document.getElementById("car3");

if (car) {
   Car1.addEventListener("click", function() {
      soundcar1.play();
      car1Card.classList.toggle("flipped");
   });
}

if (Car2Card) {
   car2Card.addEventListener("click", function() {
      soundcar2.play();
      car2Card.classList.toggle("flipped");
   });
}

if (Car3Card) {
   car3Card.addEventListener("click", function() {
      soundcar3.play();
      car3Card.classList.toggle("flipped");
   });
}