function validateForm(){
    let valid = true;

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let dob = document.getElementById("dob").value;
    let domain = document.getElementById("domain").value;
    let gender = document.getElementsByName("gender");

    document.getElementById("nameError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("dobError").innerHTML = "";
    document.getElementById("domainError").innerHTML = "";
    document.getElementById("genderError").innerHTML = "";

    if(name === ""){
        document.getElementById("nameError").innerHTML = "Name cannot be empty.";
        valid = false;
    }

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if(email === ""){
        document.getElementById("emailError").innerHTML = "Email cannot be empty.";
        valid = false;
    }
    else if(!email.match(emailPattern)){
        document.getElementById("emailError").innerHTML = "Enter a valid email address.";
        valid = false;
    }

    if(dob === ""){
        document.getElementById("dobError").innerHTML = "Please select date of birth.";
        valid = false;
    }

    if(domain === ""){
        document.getElementById("domainError").innerHTML = "Please select interested domain.";
        valid = false;
    }

    let genderSelected = false;

    for(let i = 0; i < gender.length; i++){
        if(gender[i].checked){
            genderSelected = true;
            break;
        }
    }

    if(!genderSelected){
        document.getElementById("genderError").innerHTML = "Please select gender.";
        valid = false;
    }

    if(valid){
        alert("Registration Successful! Welcome to CESA.");
    }

    return valid;
}

function showNotice(){
    document.getElementById("noticeOutput").innerHTML =
    "Latest Notice: CESA is organizing a Web Development Workshop for Computer Engineering students. Registration is open now.";
}

function calculate(){
    let a = parseFloat(document.getElementById("num1").value);
    let b = parseFloat(document.getElementById("num2").value);
    let operator = document.getElementById("operator").value;
    let result;

    if(isNaN(a) || isNaN(b)){
        document.getElementById("calcResult").innerHTML = "Please enter both numbers.";
        return;
    }

    switch(operator){
        case "+":
            result = a + b;
            break;

        case "-":
            result = a - b;
            break;

        case "*":
            result = a * b;
            break;

        case "/":
            if(b === 0){
                document.getElementById("calcResult").innerHTML = "Division by zero is not allowed.";
                return;
            }
            result = a / b;
            break;

        default:
            result = "Invalid operator.";
    }

    document.getElementById("calcResult").innerHTML = "Calculated Result: " + result;
}