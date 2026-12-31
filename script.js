function showMessage() {
    alert("Welcome to DevOps Learning Hub!");
}

function submitForm(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;

    alert("Thank you, " + name + "! Your message has been received.");

    event.target.reset();
}
