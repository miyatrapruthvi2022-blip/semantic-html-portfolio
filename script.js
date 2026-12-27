
/* =====================================
   1. MOBILE MENU
===================================== */

const menuToggle = document.querySelector("#menu-toggle");
const navMenu = document.querySelector("#nav-menu");

menuToggle.addEventListener("click", function () {

    navMenu.classList.toggle("active");

    const isOpen = navMenu.classList.contains("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});

// Close menu when a navigation link is clicked

document.querySelectorAll(".nav-menu a").forEach(function(link) {

    link.addEventListener("click", function() {

        navMenu.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


/* =====================================
   2. DARK AND LIGHT MODE
===================================== */

const themeToggle = document.querySelector("#theme-toggle");

// Read saved theme from localStorage

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark-mode");

}

// Change button text

function updateThemeButton() {

    if (document.body.classList.contains("dark-mode")) {

        themeToggle.textContent = "☀️ Light Mode";

    } else {

        themeToggle.textContent = "🌙 Dark Mode";

    }

}

updateThemeButton();

// Toggle theme when button is clicked

themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    const currentTheme =
        document.body.classList.contains("dark-mode")
        ? "dark"
        : "light";

    // Save selected theme

    localStorage.setItem("theme", currentTheme);

    updateThemeButton();

});


/* =====================================
   3. CONTACT FORM VALIDATION
===================================== */

const contactForm = document.querySelector("#contact-form");

const nameInput = document.querySelector("#name");

const emailInput = document.querySelector("#email");

const messageInput = document.querySelector("#message");

const successMessage = document.querySelector("#form-success");


// Display error message

function showError(field, message) {

    const errorElement = document.querySelector(
        `#${field.id}-error`
    );

    errorElement.textContent = message;

    field.setAttribute("aria-invalid", "true");

}


// Remove error message

function clearError(field) {

    const errorElement = document.querySelector(
        `#${field.id}-error`
    );

    errorElement.textContent = "";

    field.setAttribute("aria-invalid", "false");

}


// Form submission event

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let isValid = true;

    successMessage.textContent = "";

    // Read form values

    const name = nameInput.value.trim();

    const email = emailInput.value.trim();

    const message = messageInput.value.trim();


    // NAME VALIDATION

    if (name === "") {

        showError(nameInput, "Name is required.");

        isValid = false;

    } else {

        clearError(nameInput);

    }


    // EMAIL VALIDATION

    const emailPattern =
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (email === "") {

        showError(emailInput, "Email is required.");

        isValid = false;

    } else if (!emailPattern.test(email)) {

        showError(emailInput, "Please enter a valid email.");

        isValid = false;

    } else {

        clearError(emailInput);

    }


    // MESSAGE VALIDATION

    if (message === "") {

        showError(messageInput, "Message is required.");

        isValid = false;

    } else if (message.length < 20) {

        showError(
            messageInput,
            "Message must contain at least 20 characters."
        );

        isValid = false;

    } else {

        clearError(messageInput);

    }


    // SUCCESS MESSAGE

    if (isValid) {

        successMessage.textContent =
            `Thank you, ${name}! Your form passed validation.`;

        contactForm.reset();

    }

});


// Clear error while typing

[nameInput, emailInput, messageInput].forEach(function(field) {

    field.addEventListener("input", function() {

        clearError(field);

        successMessage.textContent = "";

    });

});
