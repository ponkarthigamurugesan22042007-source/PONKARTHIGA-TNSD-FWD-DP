// Show current year in footer

document.getElementById("year").textContent = new Date().getFullYear();

// Smooth scrolling

document.querySelectorAll("nav a").forEach(anchor => {

  anchor.addEventListener("click", function(e) {

    e.preventDefault();

    document.querySelector(this.getAttribute("href")).scrollIntoView({

      behavior: "smooth"

    });

  });

});