
// LOGIN FORM

document.getElementById("loginForm")
.addEventListener("submit", function(event) {

    // Stop page refresh
    event.preventDefault();

    // Get email and password
    let email = document.getElementById("email")
                    .value.trim().toLowerCase();

    let password = document.getElementById("password").value;

    // Get registered farmers and markets
    let farmers = JSON.parse(localStorage.getItem("farmers")) || [];

    let markets = JSON.parse(localStorage.getItem("markets")) || [];

    // Find farmer account
    let farmer = farmers.find(function(user) {

        return user.email.trim().toLowerCase() === email &&
               user.password === password;

    });

    // Find market account
    let market = markets.find(function(user) {

        return user.email.trim().toLowerCase() === email &&
               user.password === password;

    });

    // Check farmer login
    if (farmer) {

        alert("Farmer Login Successful! Welcome " + farmer.fullName);

        sessionStorage.setItem("currentUser", JSON.stringify(farmer));

        sessionStorage.setItem("userType", "farmer");

        window.location.href = "index.html";

    }

    // Check market login
    else if (market) {

        alert("Market Login Successful! Welcome " + market.marketName);

        sessionStorage.setItem("currentUser", JSON.stringify(market));

        sessionStorage.setItem("userType", "market");

        window.location.href = "index.html";

    }

    // Incorrect login details
    else {

        alert("Invalid Email or Password!");

    }

});

