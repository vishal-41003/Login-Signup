let isSignup=true;

function toggleForm(){
    isSignup=!isSignup;

    document.getElementById("formTitle").textContent = isSignup?"SignUp":"Login";
    document.querySelector(".toggle").textContent =isSignup?
    "Already have an account? Login":"Don't have an account? SignUp";

    document.getElementById("email").value = "";
    document.getElementById("password").value= "";
    document.getElementById("emailError").textContent= "";
    document.getElementById("passwordError").textContent= "";
    document.getElementById("successMsg").textContent= "";

}

function validateEmail(email){
    const re=/^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/;
    return re.test(email);
}

function validPassword(password){
    return password.length >= 6;
}

function submitForm(){
    const Email=document.getElementById("email").value.trim();
    const password=document.getElementById("password").value.trim();
    const emailError=document.getElementById("emailError");
    const passwordError=document.getElementById("passwordError");
    const successMsg=document.getElementById("successMsg");

    emailError.textContent="";
    passwordError.textContent="";
    successMsg.textContent="";

    let valid=true;

    if(!validateEmail(email)){
        emailError.textContent="Enter a valid Email.";
        valid=false;
    }

    if(!validPassword(password)){
        passwordError.textContent="Password must be 6 Character.";
        valid= false;
    }

    if(!valid)return;

    if(isSignup){
        successMsg.textContent="Signup Successfully! You Can Login Now.";
    }else{
        successMsg.textContent="Login successful! Welcome."
    }
}