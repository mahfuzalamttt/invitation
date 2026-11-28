
const nameForm = document.getElementById("nameForm");
const enrollmentForm = document.getElementById("enrollmentForm");

const nameScreen = document.getElementById("nameScreen");
const enrollmentScreen = document.getElementById("enrollmentScreen");
const invitationScreen = document.getElementById("invitationScreen");

// Name form
nameForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("guestName").value.trim();

  if (!name) return;

  nameScreen.classList.remove("active");
  enrollmentScreen.classList.add("active");
});

// Enrollment form
enrollmentForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const enrollment = document.getElementById("enrollmentNumber").value.trim();

  if (!enrollment) return;

  const submitButton = enrollmentForm.querySelector("button");
  submitButton.disabled = true;

  // Show invitation screen
  enrollmentScreen.classList.remove("active");
  invitationScreen.classList.add("active");

  const poster = invitationScreen.querySelector(".poster-wrap");

  if (poster) {
    poster.classList.remove("card-reveal");

    // Smooth zoom-out reveal
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        poster.classList.add("card-reveal");
      });
    });
  }

  submitButton.disabled = false;
});
