// Track the four required form fields and update progress by 25% each.
const membershipForm = document.getElementById("membership-form");
const trackedFields = [
    document.getElementById("name"),
    document.getElementById("email"),
    document.getElementById("phone"),
    document.getElementById("activity")
];
const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");
const progressMessage = document.getElementById("progress-message");
const formFeedback = document.getElementById("form-feedback");

function updateFormProgress() {
    const completedFields = trackedFields.filter(function (field) {
        return field.value.trim() !== "";
    }).length;

    const percentage = completedFields * 25;
    progressBar.style.width = percentage + "%";
    progressText.textContent = percentage + "%";
    document.querySelector(".progress-container").setAttribute("aria-valuenow", percentage);

    if (percentage === 100) {
        progressMessage.textContent = "Ready to submit!";
    } else {
        progressMessage.textContent = "";
    }
}

// Update immediately whenever a field is changed or cleared.
trackedFields.forEach(function (field) {
    field.addEventListener("input", updateFormProgress);
    field.addEventListener("change", updateFormProgress);
});

// Demonstration submission: browser validates required fields before this runs.
membershipForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!membershipForm.checkValidity()) {
        membershipForm.reportValidity();
        return;
    }

    formFeedback.textContent = "Thank you! Your membership registration has been received.";
    membershipForm.reset();
    updateFormProgress();
});

// Set the initial progress display.
updateFormProgress();
