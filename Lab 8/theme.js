// Display the current year automatically in the footer.
document.getElementById("currentYear").textContent = new Date().getFullYear();

// Close the mobile navigation after a navigation link is selected.
const navigation = document.getElementById("mainNav");
document.querySelectorAll("#mainNav .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    if (window.innerWidth < 992 && navigation.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(navigation).hide();
    }
  });
});

// Validate the booking form and display a success alert when valid.
const bookingForm = document.getElementById("bookingForm");
bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  event.stopPropagation();

  if (bookingForm.checkValidity()) {
    document.getElementById("bookingSuccess").classList.remove("d-none");
    bookingForm.reset();
    bookingForm.classList.remove("was-validated");
  } else {
    document.getElementById("bookingSuccess").classList.add("d-none");
  }

  bookingForm.classList.add("was-validated");
});
