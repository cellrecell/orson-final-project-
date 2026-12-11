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

   // Clear old error highlights
   for (let field of form.elements) {
      field.classList.remove("invalid");
   }
