
const hamburger = document.getElementById("hamburger");
const sidebar = document.getElementById("sidebar");

hamburger.addEventListener("click", () => {
  sidebar.classList.toggle("active");
});


let slideIndex = 0;
showSlides(slideIndex);

function changeSlide(n) {
  showSlides(slideIndex += n);
}

function showSlides(n) {
  const slides = document.querySelectorAll(".slides");
  if (n >= slides.length) slideIndex = 0;
  if (n < 0) slideIndex = slides.length - 1;
  slides.forEach(slide => (slide.style.display = "none"));
  slides[slideIndex].style.display = "block";
}


//Testimonials
const track = document.querySelector(".testimonial-track");
const testimonialCards = document.querySelectorAll(".testimonial-card");

let currentIndex = 0;

function moveToNextSlide() {
  currentIndex++;
  if (currentIndex >= testimonialCards.length) {
    currentIndex = 0;
  }
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
}
setInterval(moveToNextSlide, 2000);



