const password = document.getElementById("password");
const result = document.getElementById("result");
const strengthBar = document.getElementById("strengthBar");

password.addEventListener("input", () => {

    const value = password.value;

    let score = 0;

    if(value.length >= 8) score++;
    if(/[A-Z]/.test(value)) score++;
    if(/[a-z]/.test(value)) score++;
    if(/[0-9]/.test(value)) score++;
    if(/[^A-Za-z0-9]/.test(value)) score++;

    if(score <= 2){
        result.textContent = "Weak Password";
        strengthBar.style.width = "33%";
        strengthBar.style.background = "red";
    }
    else if(score <= 4){
        result.textContent = "Medium Password";
        strengthBar.style.width = "66%";
        strengthBar.style.background = "orange";
    }
    else{
        result.textContent = "Strong Password";
        strengthBar.style.width = "100%";
        strengthBar.style.background = "green";
    }
});