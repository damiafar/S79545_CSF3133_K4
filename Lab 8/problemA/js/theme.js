// 1. Display current year in footer
document.getElementById("currentYear").textContent =
    new Date().getFullYear();


// 2. Close mobile navigation menu after clicking a link
const navbarMenu = document.getElementById("mainNavbar");

const navigationLinks = document.querySelectorAll(
    "#mainNavbar .nav-link"
);

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        if (window.innerWidth < 992 &&
            navbarMenu.classList.contains("show")) {

            const menu = bootstrap.Collapse.getOrCreateInstance(
                navbarMenu
            );

            menu.hide();
        }

    });

});


// 3. Highlight navigation link based on current section
const pageSections = document.querySelectorAll(
    "main section[id]"
);

const navLinks = document.querySelectorAll(
    ".navbar .nav-link"
);

window.addEventListener("scroll", function () {

    let currentSection = "";

    pageSections.forEach(function (section) {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});


// 4. Booking form validation
const bookingForm = document.getElementById("bookingForm");

const successAlert = document.getElementById("successAlert");

const checkInInput = document.getElementById("checkIn");


// Set minimum check-in date to today
const today = new Date().toISOString().split("T")[0];

checkInInput.setAttribute("min", today);


// Submit form
bookingForm.addEventListener("submit", function (event) {

    event.preventDefault();
    event.stopPropagation();

    // Check selected date
    if (checkInInput.value && checkInInput.value < today) {

        checkInInput.setCustomValidity(
            "Please choose today or a future date."
        );

    } else {

        checkInInput.setCustomValidity("");

    }


    // Check form validation
    if (bookingForm.checkValidity()) {

        successAlert.classList.remove("d-none");

        successAlert.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        bookingForm.reset();

        bookingForm.classList.remove("was-validated");

        checkInInput.setAttribute("min", today);

    } else {

        successAlert.classList.add("d-none");

        bookingForm.classList.add("was-validated");

    }

});