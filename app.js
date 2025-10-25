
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
function continueform(event) {
    event.preventDefault();

    const firstName = document.getElementById("firstname").value.trim();
    const lastName = document.getElementById("lastname").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const pass = document.getElementById("password").value.trim();
    const sDay = document.getElementById("birthdate").value;
    const sMonth = document.getElementById("birthmonth").value;
    const sYear = document.getElementById("birthyear").value;
    const sGender = document.querySelector('input[name="gender"]:checked')?.value;
    const usernoun = document.getElementById("pronoun").value;
    const cGender = document.getElementById("optional").value.trim();

    if (!firstName || !lastName || !email || !pass || !sDay || !sMonth || !sYear || !sGender) {
        alert("Fill All Fields");
        return;
    }
    let users = JSON.parse(localStorage.getItem("users")) || [];
    const checkingstorduser = users.some(checking => checking.email === email);
    if (checkingstorduser) {
        alert("User already exists! Please login instead.");
        toggleForm("login");
        return;
    }
    alert("signup successful You will be redirected to login page.");
    const MyData = { firstName, lastName, email, pass, sDay, sMonth, sYear, sGender, usernoun, cGender };
    users.push(MyData);
    localStorage.setItem("users", JSON.stringify(users));
    toggleForm("login");
}
function loginuser() {
    const loginemail = document.getElementById("loginEmail").value.trim();
    const loginpassword = document.getElementById("loginPassword").value.trim();

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const userfinding = users.find(function (data) {
        return data.email === loginemail && data.pass === loginpassword;
    });
    if (userfinding) {
        alert("welcome back " + userfinding.firstName + " " + userfinding.lastName);
        window.location.href = "/extra files/welcome.html";
    } else {
        alert("Incorrect email or password");
    }
}