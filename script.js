// 1. Console Log for testing
console.log("S.N.E CO Portfolio Loaded");

// 2. Dynamic Greeting based on time of day
document.addEventListener("DOMContentLoaded", function() {
    const greetingElement = document.getElementById("greeting");
    const hour = new Date().getHours();
    let greetingText = "";

    if (hour < 12) {
        greetingText = "Good Morning! Welcome to my portfolio.";
    } else if (hour < 18) {
        greetingText = "Good Afternoon! Welcome to my portfolio.";
    } else {
        greetingText = "Good Evening! Welcome to my portfolio.";
    }

    greetingElement.innerText = greetingText;
});

// 3. Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});