// Mobile Menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Testimonial Slider
const testimonials = document.querySelectorAll(".testimonial");

let index = 0;

function showTestimonial() {
  testimonials.forEach((testimonial) => {
    testimonial.classList.remove("active");
  });

  testimonials[index].classList.add("active");

  index++;

  if (index >= testimonials.length) {
    index = 0;
  }
}

// Auto slide every 3 seconds
setInterval(showTestimonial, 3000);