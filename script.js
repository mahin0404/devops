
function showMessage() {
  alert("Welcome! Thanks for visiting our website.");
}

document.getElementById("contactForm")
  .addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;

    alert("Thank you, " + name + "! Your message has been received.");

    this.reset();
  });
  
