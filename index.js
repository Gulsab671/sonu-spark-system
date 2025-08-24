function validateForm() {
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !message) {
    alert("Please enter your name and message.");
    return false;
  }

  if (phone && !/^\d{10}$/.test(phone)) {
    alert("Phone number must be 10 digits.");
   return false;
  }

  alert("Form submitted successfully!");
 return true;
}
