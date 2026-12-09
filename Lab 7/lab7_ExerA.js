
// 1. Automatic Slideshow
let slideIndex = 0;

function showSlides() {
let slides = document.getElementsByClassName("slide");
for (let i = 0; i < slides.length; i++) {
slides[i].style.display = "none";
}
slideIndex++;
if (slideIndex > slides.length) {
slideIndex = 1;
}
slides[slideIndex - 1].style.display = "block";
setTimeout(showSlides, 3000);
}

showSlides();

// 2. Volunteer Progress Bar
let progress = 0;
const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("reset");
const progressBar = document.getElementById("bar");
const progressText = document.getElementById("progress-text");
const statusMsg = document.getElementById("status-msg");

joinBtn.addEventListener("click", function () {
if (progress < 100) {
progress += 10;
progressBar.style.width = progress + "%";
progressText.textContent = progress + "%";

if (progress === 100) {
statusMsg.textContent = "Registration full";
joinBtn.disabled = true;
}
}
});

resetBtn.addEventListener("click", function () {
progress = 0;
progressBar.style.width = "0%";
progressText.textContent = "0%";
statusMsg.textContent = "";
joinBtn.disabled = false;
});

// 3. FAQ Accordion
const collapsibles = document.querySelectorAll(".collapsible");

collapsibles.forEach(function (btn) {
btn.addEventListener("click", function () {
const panel = this.nextElementSibling;
if (panel.style.display === "block") {
panel.style.display = "none";
} else {
panel.style.display = "block";
}
});
});



