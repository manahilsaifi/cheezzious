
let form = document.getElementById("myForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    let result = document.getElementById("result");

    if (name == "" || email == "" || message == "") {

        result.innerHTML = "Please fill all fields.";

    }

    else if (!email.includes("@") || !email.includes(".")) {

        result.innerHTML = "Please enter a valid email.";

    }

    else {

        result.innerHTML = "Thank you " + name + "! Message submitted.";

        form.reset();

    }

});
