
// ===============================
// MOBILE NAVIGATION
// ===============================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("show");

    if (navLinks.classList.contains("show")) {
        menuBtn.textContent = "✕";
        menuBtn.setAttribute("aria-label", "Close navigation menu");
    } else {
        menuBtn.textContent = "☰";
        menuBtn.setAttribute("aria-label", "Open navigation menu");
    }

});


// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", function () {

        navLinks.classList.remove("show");

        menuBtn.textContent = "☰";
        menuBtn.setAttribute("aria-label", "Open navigation menu");

    });

});


// ===============================
// AUTOMATIC TYPING ANIMATION
// ===============================

const typingElement = document.getElementById("typing");

const words = [
    "BCA Student",
    "Frontend Developer",
    "Web Developer",
    "Data Analytics Learner"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (deleting) {

        charIndex--;

    } else {

        charIndex++;

    }

    typingElement.textContent =
        currentWord.substring(0, charIndex);

    let speed = deleting ? 60 : 110;

    if (!deleting && charIndex === currentWord.length) {

        deleting = true;
        speed = 1200;

    } else if (deleting && charIndex === 0) {

        deleting = false;

        wordIndex = (wordIndex + 1) % words.length;

        speed = 400;

    }

    setTimeout(typeEffect, speed);

}

typeEffect();


// ===============================
// CONTACT FORM
// ===============================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name =
        document.getElementById("visitorName").value.trim();

    const email =
        document.getElementById("visitorEmail").value.trim();

    const message =
        document.getElementById("visitorMessage").value.trim();

    if (!name || !email || !message) {

        alert("Please fill in all fields.");

        return;

    }

    const subject = encodeURIComponent(
        "Portfolio Contact Message from " + name
    );

    const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage:\n" + message
    );

    const mailLink =
        "mailto:palakcbarot2005@gmail.com" +
        "?subject=" + subject +
        "&body=" + body;

    window.location.href = mailLink;

    alert("Your email application will open. Please send the message.");

    contactForm.reset();

});
