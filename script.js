// Welcome Message with Name
const welcomeText = document.getElementById("welcome-text");


// Form Validation
const form = document.getElementById("contactForm");
const resultDiv = document.getElementById("formResult");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !phone || !message) {
    alert("Semua field harus diisi!");
    return;
  }

  resultDiv.innerHTML = `
    <h3>Form Submitted Successfully!</h3>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Phone:</strong> ${phone}</p>
    <p><strong>Message:</strong> ${message}</p>
  `;

  form.reset();
});
