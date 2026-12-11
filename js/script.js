// Mobile Navigation Menu

function toggleMenu() {
    const menu = document.getElementById("navLinks");
    menu.classList.toggle("show");
}


// Dark and Light Theme

function toggleTheme() {
    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    localStorage.setItem("theme", isDark ? "dark" : "light");

    document.querySelector(".theme-btn").textContent =
        isDark ? "☀" : "☾";
}


// Remember Theme Preference

document.addEventListener("DOMContentLoaded", function () {

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark");

        const button = document.querySelector(".theme-btn");

        if (button) {
            button.textContent = "☀";
        }
    }

});


// Contact Form Functionality

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !subject || !message) {
            alert("Please complete all fields.");
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        const recipient = "hvshetty07@gmail.com";

        const mailSubject = encodeURIComponent(subject);

        const mailBody = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage:\n" + message
        );

        window.location.href =
            "mailto:" + recipient +
            "?subject=" + mailSubject +
            "&body=" + mailBody;

    });

}