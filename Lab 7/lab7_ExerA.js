// Automatic slideshow: show one activity image every three seconds.
let slideIndex = 0;
const slides = document.getElementsByClassName("slide");

function showSlides() {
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

// Volunteer progress: increase by 10%, stop at 100%, and allow reset.
let progress = 0;
const joinButton = document.getElementById("join");
const resetButton = document.getElementById("reset");
const progressBar = document.getElementById("bar");
const progressText = document.getElementById("progress-text");
const fullMessage = document.getElementById("full-message");
const progressContainer = document.querySelector(".progress-container");

function updateProgress() {
    progressBar.style.width = progress + "%";
    progressText.textContent = progress + "%";
    progressContainer.setAttribute("aria-valuenow", progress);

    if (progress === 100) {
        fullMessage.textContent = "Registration full!";
        joinButton.disabled = true;
    } else {
        fullMessage.textContent = "";
        joinButton.disabled = false;
    }
}

joinButton.addEventListener("click", function () {
    if (progress < 100) {
        progress = Math.min(progress + 10, 100);
        updateProgress();
    }
});

resetButton.addEventListener("click", function () {
    progress = 0;
    updateProgress();
});

// Each FAQ button controls only the answer immediately after it.
const faqButtons = document.querySelectorAll(".collapsible");
faqButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const panel = button.nextElementSibling;
        const isOpen = panel.classList.toggle("open");
        button.setAttribute("aria-expanded", isOpen);
    });
});
