// ==========================================
// Dynamic Form Completion Progress Bar
// ==========================================
const fields = document.querySelectorAll(".track-field");
const progressBar = document.getElementById("formProgress");
const progressStatus = document.getElementById("progressStatus");
const membershipForm = document.getElementById("membershipForm");
const submitFeedback = document.getElementById("submitFeedback");

function updateFormProgress() {
  let filledCount = 0;

  // Count how many of the 4 fields contain non-empty values
  fields.forEach(function (field) {
    if (field.value.trim() !== "") {
      filledCount++;
    }
  });

  // Each of the 4 fields contributes 25%
  const percentage = filledCount * 25;
  progressBar.style.width = percentage + "%";
  progressBar.textContent = percentage + "%";

  // Display ready message at 100%
  if (percentage === 100) {
    progressStatus.textContent = "Ready to submit!";
  } else {
    progressStatus.textContent = "";
  }
}

// Listen for typing or dropdown changes on all 4 fields
fields.forEach(function (field) {
  field.addEventListener("input", updateFormProgress);
  field.addEventListener("change", updateFormProgress);
});

// Handle form submission
membershipForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const userName = document.getElementById("fullName").value.trim();
  submitFeedback.textContent = "Thank you, " + userName + "! Your KampusFit registration is received.";
  membershipForm.reset();
  updateFormProgress();
});