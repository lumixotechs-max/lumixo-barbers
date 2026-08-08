// ==========================
// Smooth Scroll for Button
// ==========================

const heroButton = document.querySelector(".hero button");

heroButton.addEventListener("click", () => {

    document.querySelector("#contact").scrollIntoView({
        behavior: "smooth"
    });

});

// ==========================
// Fade In Sections
// ==========================

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

sections.forEach(section => {

    observer.observe(section);

});

// ==========================
// Book Appointment
// ==========================

const bookButton = document.querySelector("#contact button");

bookButton.addEventListener("click", () => {

    const name = document.querySelector('input[type="text"]').value;

    if(name === ""){

        alert("Please enter your name.");

        return;

    }

    alert("✅ Thank you " + name + "! Your appointment has been booked.");

});

// ==========================
// Navbar Shadow
// ==========================

window.addEventListener("scroll", () => {

    const nav = document.querySelector("nav");

    if(window.scrollY > 50){

        nav.style.boxShadow = "0 5px 20px rgba(0,0,0,.5)";

    }else{

        nav.style.boxShadow = "none";

    }

});