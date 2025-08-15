const form = document.getElementById(`registerForm`);
const heading = document.getElementById("heading")
const fullName = document.getElementById("fullName");
const Email = document.getElementById("email");
const phoneNo = document.getElementById("phoneNo");
const password = document.getElementById("password");
const conPass = document.getElementById("conPass");


 

heading.style.color = "red";

fullName.addEventListener("blur", ()=> {
  console.log(fullNameValue);
  
})

form.addEventListener("submit", ()=> {
  e.preventDefault();

   if (fullName.value.trim() === " ") {
    alert("Full name is required!");
    return;
   }

   if (!validateEmail) {
    alert("Invalid email format!");
    return;
   }

   if (password.length < 8) {
    alert("Password must be at least 8 characters!")
   }
})