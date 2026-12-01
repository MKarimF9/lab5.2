let form = document.getElementById("registrationForm");
let inputFields = form.querySelectorAll("input");
let submitButton = form.querySelector("button[type='submit']");
let errorMessages = form.querySelectorAll(".error-message");



localStorage.getItem("username") ? (inputFields[0].value = localStorage.getItem("username")) : null;


form.addEventListener("submit", function (event) {
    
    errorMessages.forEach(function (errorMessage) {
        errorMessage.textContent = "";
    });

    event.preventDefault();
    if(inputFields[0].value === "") {
        errorMessages[0].textContent = "username is required.";
        return;
    }
    if(inputFields[1].value === "") {
        errorMessages[1].textContent = "email is required.";
        return;
    }
    if(inputFields[2].value === "") {
        errorMessages[2].textContent = "password is required.";
        return;
    }
    if(inputFields[3].value === "" || inputFields[3].value !== inputFields[2].value) {
        errorMessages[3].textContent = "passwords do not match.";
        return;
    }
    const formData = {
        username: inputFields[0].value,
        email: inputFields[1].value,
        password: inputFields[2].value
    };
    
    
    localStorage.setItem("username", formData.username);
    
    console.log(formData);
    form.reset();

})


console.log(localStorage.username);




 inputFields[0].addEventListener("input", (event) =>{
     if (inputFields[0].validity.valueMissing) {
        errorMessages[0].textContent = "username is required.";
    } else if (inputFields[0].validity.tooShort) {
        errorMessages[0].textContent = "username must be at least 3 characters.";
    } else {
        errorMessages[0].textContent = "";
    }
 })


 inputFields[1].addEventListener("input", (event) =>{
        if (inputFields[1].validity.valueMissing) {
    errorMessages[1].textContent = "Please enter your email address.";
  } else if (inputFields[1].validity.typeMismatch) {
    errorMessages[1].textContent = "Please enter a valid email address.";
  } else {
    errorMessages[1].textContent = "";
  }
 })


  inputFields[2].addEventListener("input", (event) =>{
     if (inputFields[2].validity.valueMissing) {
        errorMessages[2].textContent = "Please enter a valid password.";
    } else if (inputFields[2].validity.tooShort){
        errorMessages[2].textContent = "Password must be at least 8 characters long.";
     } else if (inputFields[2].validity.patternMismatch){
        errorMessages[2].textContent = "Password must include a lowercase letter, an uppercase letter and a number";
     }
    
    else {
        errorMessages[2].textContent = "";
    }
 })


  inputFields[3].addEventListener("input", (event) =>{
     if (inputFields[3].validity.valueMissing){
        errorMessages[3].textContent = "Please confirm your password.";
     }
     else if(inputFields[3].value !== inputFields[2].value) {
        errorMessages[3].textContent = "Passwords do not match.";
    } else {
        errorMessages[3].textContent = "";
    }
 })


 localStorage.removeItem("username")

 

