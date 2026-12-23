
/* =================================
   SUNMALL - WEBSITE INTERACTIONS
================================= */


/* CART FUNCTIONALITY */

let cartCount = 0;

const cartCountElement = document.getElementById("cartCount");
const addButtons = document.querySelectorAll(".add-button");

addButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        cartCount++;

        cartCountElement.textContent = cartCount;

        const originalText = button.innerHTML;

        button.innerHTML = "Added to cart ✓";

        button.classList.add("added");

        setTimeout(function() {
            button.innerHTML = originalText;
            button.classList.remove("added");
        }, 1000);

    });

});


/* MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function() {

    navLinks.classList.toggle("show");

});


/* CLOSE MOBILE MENU AFTER CLICKING A LINK */

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("show");

    });

});


/* PRODUCT SEARCH */

const searchInput = document.getElementById("productSearch");
const productCards = document.querySelectorAll(".product-card");

searchInput.addEventListener("input", function() {

    const searchValue = searchInput.value.toLowerCase().trim();

    productCards.forEach(function(card) {

        const productName = card.dataset.name;

        if (productName.includes(searchValue)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

});


/* NEWSLETTER DEMO */

const newsletterForm = document.getElementById("newsletterForm");
const newsletterMessage = document.getElementById("newsletterMessage");

newsletterForm.addEventListener("submit", function(event) {

    event.preventDefault();

    newsletterMessage.textContent =
        "Thanks for your interest! Newsletter signup is a demo.";

    newsletterForm.reset();

});


/* NAVBAR ACTIVE LINK */

const sections = document.querySelectorAll("main section[id]");

window.addEventListener("scroll", function() {

    let currentSection = "";

    sections.forEach(function(section) {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }

    });

    navigationLinks.forEach(function(link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});
