
const nameForm = document.getElementById("nameForm");
const enrollmentForm = document.getElementById("enrollmentForm");

const nameScreen = document.getElementById("nameScreen");
const enrollmentScreen = document.getElementById("enrollmentScreen");
const invitationScreen = document.getElementById("invitationScreen");

nameForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("guestName").value.trim();

  if (!name) return;

  nameScreen.classList.remove("active");
  enrollmentScreen.classList.add("active");
});

enrollmentForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const enrollment = document.getElementById("enrollmentNumber").value.trim();

  if (!enrollment) return;

  enrollmentScreen.classList.remove("active");
  invitationScreen.classList.add("active");
});
