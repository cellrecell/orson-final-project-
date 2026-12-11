let form = document.getElementById("contact-form");
let errorBox = document.getElementById("form-errors");

let allowedDomains = ["students.ccsnh.edu", "ccsnh.edu", "gmail.com"];
let phonePattern = /^\(\d{3}\) \d{3}-\d{4}$/;

function validateForm(event) {
   let errors = [];

   let fullName = form.fullName.value.trim();
   let email = form.email.value.trim().toLowerCase();
   let phone = form.phone.value.trim();
   let birthday = form.birthday.value;
   let message = form.message.value.trim();
   let password = form.password.value;
   let confirmPassword = form.confirmPassword.value;

   for (let field of form.elements) {
      field.classList.remove("invalid");
   }

if (fullName.length < 5 || fullName.length > 50) {
      errors.push("Full name must be between 5 and 50 characters.");
      form.fullName.classList.add("invalid");
   }

   let domain = email.split("@")[1];
   if (email.split("@").length !== 2 || !allowedDomains.includes(domain)) {
      errors.push("Email must end in @students.ccsnh.edu, @ccsnh.edu, or @gmail.com.");
      form.email.classList.add("invalid");
   }

   if (!phonePattern.test(phone)) {
      errors.push("Telephone number must be in the format (###) ###-####.");
      form.phone.classList.add("invalid");
   }

   if (birthday === "") {
      errors.push("Please enter your birthday.");
      form.birthday.classList.add("invalid");
   }
   if (message === "") {
      errors.push("Please enter a comment or question.");
      form.message.classList.add("invalid");
   }

   if (password === "" || confirmPassword === "") {
      errors.push("Please enter your password in both password fields.");
      form.password.classList.add("invalid");
      form.confirmPassword.classList.add("invalid");
   }
   else if (password !== confirmPassword) {
      errors.push("Passwords do not match.");
      form.password.classList.add("invalid");
      form.confirmPassword.classList.add("invalid");
   }

   if (errors.length > 0) {
      event.preventDefault();
      errorBox.innerHTML = "<p>Please fix the following:</p><ul><li>" + errors.join("</li><li>") + "</li></ul>";
      errorBox.hidden = false;
      errorBox.scrollIntoView();
   }
   else {
      errorBox.hidden = true;
   }
}

form.addEventListener("submit", validateForm);








