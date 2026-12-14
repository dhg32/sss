"use strict";

function showFeedback(elementId, message) {
    const feedbackEl = document.getElementById(elementId);
    if (feedbackEl) {
        feedbackEl.textContent = message;
        feedbackEl.classList.add("visible");
    }
}

function loginMessage(event) {
    if (event) event.preventDefault();
    const msg = "Welcome back to Sumer Cinema! Signed in successfully.";
    showFeedback("signinFeedback", msg);
    alert(msg);
}

function signupMessage(event) {
    if (event) event.preventDefault();
    const nameInput = document.getElementById("fullname");
    const userName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : "Guest";
    const msg = "Account created successfully for " + userName + "! Welcome to Sumer Cinema.";
    showFeedback("signupFeedback", msg);
    alert(msg);
}

function bookingMessage(event) {
    if (event) event.preventDefault();
    const filmSelect = document.getElementById("film");
    const nameInput = document.getElementById("register");
    const selectedFilm = filmSelect ? filmSelect.value : "your selected movie";
    const customerName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : "Guest";
    const msg = "Thank you, " + customerName + "! Your ticket for " + selectedFilm + " has been booked.";
    showFeedback("bookingFeedback", msg);
    alert(msg);
    if (event && event.target) {
        event.target.reset();
    }
}

function contactMessage(event) {
    if (event) event.preventDefault();
    const nameInput = document.getElementById("contactName");
    const senderName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : "Friend";
    const msg = "Thank you, " + senderName + "! Your message has been received by Sumer Cinema.";
    showFeedback("contactFeedback", msg);
    alert(msg);
    if (event && event.target) {
        event.target.reset();
    }
}

document.addEventListener("DOMContentLoaded", function () {
    const bookingForm = document.getElementById("bookingForm");
    if (bookingForm) {
        bookingForm.addEventListener("submit", bookingMessage);
    }

    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", contactMessage);
    }

    const signinForm = document.getElementById("signinForm");
    if (signinForm) {
        signinForm.addEventListener("submit", loginMessage);
    }

    const signupForm = document.getElementById("signupForm");
    if (signupForm) {
        signupForm.addEventListener("submit", signupMessage);
    }

    const searchInput = document.getElementById("movieSearch");
    if (searchInput) {
        searchInput.addEventListener("input", function () {
            const query = searchInput.value.toLowerCase().trim();
            const cards = document.querySelectorAll(".movie-card");
            cards.forEach(function (card) {
                const title = (card.getAttribute("data-title") || card.textContent).toLowerCase();
                card.style.display = title.includes(query) ? "" : "none";
            });
        });
    }
});
