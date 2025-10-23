// HAMBURGER MENU
const hamburger = document.querySelector('.hamburger');
const navLinks = document.getElementById('nav-links');
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// GENDER CUSTOM FIELD
const genderRadios = document.getElementsByName('gender');
const customFields = document.getElementById('custom-fields');
for (let i = 0; i < genderRadios.length; i++) {
    genderRadios[i].addEventListener('change', function () {
        customFields.style.display = (this.value === "custom") ? "block" : "none";
    });
}

// TOGGLE FORMS
function toggleForm(formType) {
    const signupBox = document.getElementById("signupareaform");
    const loginBox = document.getElementById("loginppageareaform");

    if (formType === "signup") {
        loginBox.style.opacity = "0";
        loginBox.style.transform = "translateY(-20px)";
        setTimeout(() => {
            loginBox.style.display = "none";
            signupBox.style.display = "block";
            setTimeout(() => {
                signupBox.style.opacity = "1";
                signupBox.style.transform = "translateY(0)";
            }, 50);
        }, 300);
    } else if (formType === "login") {
        signupBox.style.opacity = "0";
        signupBox.style.transform = "translateY(-20px)";
        setTimeout(() => {
            signupBox.style.display = "none";
            loginBox.style.display = "block";
            setTimeout(() => {
                loginBox.style.opacity = "1";
                loginBox.style.transform = "translateY(0)";
            }, 50);
        }, 300);
    }
}
document.getElementById("signupForm").addEventListener("submit", function(e){
    e.preventDefault();
    const firstName = document.getElementById("firstname").value.trim();
    const lastName = document.getElementById("lastname").value.trim();
    const emailInput = document.getElementById("email").value.trim();
    const pwd = document.getElementById("password").value.trim();
    const selectedDay = document.getElementById("birthdate").value;
    const selectedMonth = document.getElementById("birthmonth").value;
    const selectedYear = document.getElementById("birthyear").value;
    const selectedGender = document.querySelector('input[name="gender"]:checked').value;
    const userPronoun = document.getElementById("pronoun").value;
    const customGender = document.getElementById("optional").value.trim();
    const newUser = { 
        firstName: firstName, 
        lastName: lastName, 
        email: emailInput, 
        password: pwd, 
        birthday: selectedDay + "-" + selectedMonth + "-" + selectedYear,
        gender: selectedGender, 
        pronoun: userPronoun, 
        optionalGender: customGender 
    };
    let existingUsers = JSON.parse(localStorage.getItem("users") || "[]");
    existingUsers.push(newUser);
    localStorage.setItem("users", JSON.stringify(existingUsers));

    alert("Signup successful! You can login now.");
    toggleForm("login");
    this.reset();
    const customFieldsDiv = document.getElementById("custom-fields");
    customFieldsDiv.style.display = "none";
});
document.getElementById("loginForm").addEventListener("submit", function(e){
    e.preventDefault();
    const userEmail = document.getElementById("loginEmail").value.trim();
    const userPassword = document.getElementById("loginPassword").value.trim();
    let storedUsers = JSON.parse(localStorage.getItem("users") || "[]");
    let foundUser = null;
    for(let i = 0; i < storedUsers.length; i++) { 
        if(storedUsers[i].email === userEmail && storedUsers[i].password === userPassword) {
            foundUser = storedUsers[i];
            break;
        }
    }
    if(foundUser){
        localStorage.setItem("currentUser", JSON.stringify(foundUser));
        alert("Welcome " + foundUser.firstName + "!");
    } else {
        alert("Oops! Incorrect email or password. Please try again.");
    }
});
document.getElementById("loginForm").addEventListener("submit", function(e){
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    let users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find(u => u.email === email && u.password === password);

    if(user){
        localStorage.setItem("currentUser", JSON.stringify(user));
        window.location.href = "welcome.html";
    } else {
        alert("Incorrect email or password!");
    }
});
