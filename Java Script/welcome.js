        const user = JSON.parse(localStorage.getItem("currentUser"))
        if(user){
            document.getElementById("welcomeMessage").innerText = `Welcome, ${user.firstName}!`
        } else {
            document.getElementById("welcomeMessage").innerText = `Hello, please login first.`
        }

        document.getElementById("logoutButton").addEventListener("click", () => {
            localStorage.removeItem("currentUser");
            window.location.href = "index.html"; // redirect to your login/signup page
        })