// ===========================
// ঘ্রাণ মসলা Landing Page
// script.js
// ===========================

// সব Buy Button নির্বাচন
const buyButtons = document.querySelectorAll(".btn-danger");

// Buy Button Click
buyButtons.forEach(button => {
    button.addEventListener("click", function () {

        alert("🌶️ ধন্যবাদ!\n\nআপনার অর্ডার গ্রহণ করা হয়েছে।\nআমাদের প্রতিনিধি খুব দ্রুত আপনার সাথে যোগাযোগ করবে।");

    });
});


// Navbar Scroll Effect
window.addEventListener("scroll", function () {

    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {

        navbar.style.background = "#ffffff";
        navbar.style.boxShadow = "0 5px 15px rgba(0,0,0,.15)";

    } else {

        navbar.style.background = "#ffffff";
        navbar.style.boxShadow = "none";

    }

});


// Fade Animation
const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

});

document.querySelectorAll(".card").forEach(card => {

    card.classList.add("hidden");

    observer.observe(card);

});


// WhatsApp Button
const whatsapp = document.querySelector(".btn-success");

if (whatsapp) {

    whatsapp.addEventListener("click", function (e) {

        e.preventDefault();

        window.open(
            "https://wa.me/8801700000000",
            "_blank"
        );

    });

}


// Loading Message
window.onload = function () {

    console.log("🌶️ ঘ্রাণ মসলা ওয়েবসাইট সফলভাবে চালু হয়েছে।");

};


// Scroll To Top Button তৈরি
const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.id = "topBtn";

document.body.appendChild(topBtn);


// Button Style
topBtn.style.position = "fixed";
topBtn.style.right = "20px";
topBtn.style.bottom = "20px";
topBtn.style.width = "50px";
topBtn.style.height = "50px";
topBtn.style.border = "none";
topBtn.style.borderRadius = "50%";
topBtn.style.background = "#d62828";
topBtn.style.color = "#fff";
topBtn.style.fontSize = "22px";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.zIndex = "999";
topBtn.style.transition = ".3s";


// Scroll হলে Button Show
window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});


// Top এ ফিরে যাওয়া
topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});