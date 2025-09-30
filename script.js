// Form validation script
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const nameField = document.getElementById("name");
  const emailField = document.getElementById("email");
  const messageField = document.getElementById("message");

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const messageError = document.getElementById("messageError");
  const successMessage = document.getElementById("successMessage");

  // Email regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let isValid = true;

    // Reset previous errors
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    successMessage.textContent = "";

    // Validate Name
    if (nameField.value.trim() === "") {
      nameError.textContent = "Name is required.";
      isValid = false;
    }

    // Validate Email
    if (emailField.value.trim() === "") {
      emailError.textContent = "Email is required.";
      isValid = false;
    } else if (!emailRegex.test(emailField.value.trim())) {
      emailError.textContent = "Please enter a valid email address.";
      isValid = false;
    }

    // Validate Message
    if (messageField.value.trim() === "") {
      messageError.textContent = "Message cannot be empty.";
      isValid = false;
    }

    // If valid, show success message
    if (isValid) {
      successMessage.textContent = " Form submitted successfully!";
      form.reset();
    }
  });
});

