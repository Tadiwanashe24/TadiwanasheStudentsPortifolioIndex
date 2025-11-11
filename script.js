function validateLogin() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  if (username.length < 4 || password.length < 6) {
    alert("Username must be at least 4 characters and password at least 6.");
    return false;
  }
  window.location.href = "home.html";
  return false;
}

// Slideshow
let slideIndex = 0;
const slides = document.getElementsByClassName("slide");
function showSlides() {
  for (let i = 0; i < slides.length; i++) slides[i].classList.remove("active");
  slideIndex = (slideIndex + 1) % slides.length;
  slides[slideIndex].classList.add("active");
  setTimeout(showSlides, 3000);
}
window.onload = showSlides;

// Date & Time
function updateDateTime() {
  const dt = document.getElementById("datetime");
  if (dt) dt.textContent = "Current time: " + new Date().toLocaleString();
}
setInterval(updateDateTime, 1000);

function sendFeedbackAlert() {
  alert("Thank you for your feedback!");
window.location.href = "contact.html";
}
