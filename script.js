document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("bookingForm");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const service = document.getElementById("service").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;

    // Validation
    if (name === "") {
      alert("Please enter your name.");
      return;
    }

    if (email === "" || !email.includes("@") || !email.includes(".")) {
      alert("Please enter a valid email.");
      return;
    }

    if (phone === "" || isNaN(phone)) {
      alert("Please enter a valid phone number.");
      return;
    }

    if (service === "") {
      alert("Please select a service.");
      return;
    }

    if (date === "") {
      alert("Please select a date.");
      return;
    }

    if (time === "") {
      alert("Please select a time.");
      return;
    }

    // Redirect to thank-you page
    window.location.href = "submit.html";
  });

});