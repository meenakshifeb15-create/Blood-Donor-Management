document.getElementById("donorForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let age = Number(document.getElementById("age").value);
    let gender = document.getElementById("gender").value;
    let bloodGroup = document.getElementById("bloodGroup").value;
    let city = document.getElementById("city").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    let message = document.getElementById("message");

    if (!name || !email || !phone || !age ||
        !gender || !bloodGroup || !city ||
        !password || !confirmPassword) {

        alert("Please fill all the fields");

    }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

        alert("Enter a valid email address");

    }
    else if (!/^[0-9]{10}$/.test(phone)) {

        alert("Enter a valid 10-digit phone number");

    }
    else if (age < 18 || age > 65) {

        alert("Enter an age between 18 and 65");

    }
    else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[@$!%*?&]).{8,}$/.test(password)) {

        alert("Password must have at least 8 characters, uppercase, lowercase, number and special character");

    }
    else if (password !== confirmPassword) {

        alert("Passwords do not match");

    }
    else {

        alert("Donor Registration Successful!");

        message.textContent = "Registration completed successfully!";
        message.style.color = "green";

        document.getElementById("donorForm").reset();

    }

});