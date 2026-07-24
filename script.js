// ==============================
// Contact Form Validation
// ==============================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let phone = document.getElementById("phone").value.trim();
        let subject = document.getElementById("subject").value.trim();
        let message = document.getElementById("message").value.trim();

        let emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        let phonePattern =
            /^01[3-9]\d{8}$/;

        if (name === "") {

            alert("Please enter your name.");

            return;

        }

        if (!emailPattern.test(email)) {

            alert("Please enter a valid email.");

            return;

        }

        if (!phonePattern.test(phone)) {

            alert("Please enter a valid Bangladeshi phone number.");

            return;

        }

        if (subject === "") {

            alert("Please enter a subject.");

            return;

        }

        if (message === "") {

            alert("Please enter your message.");

            return;

        }

        alert("Your message has been sent successfully!");

        contactForm.reset();

    });

}

// ==============================
// Active Navbar
// ==============================

const currentPage =
window.location.pathname.split("/").pop();

const navLinks =
document.querySelectorAll(".nav-link");

navLinks.forEach(link => {

    if (link.getAttribute("href") === currentPage) {

        link.classList.add("active");

    }

});

// ==============================
// Scroll To Top Button
// ==============================

const topBtn =
document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.id = "topBtn";

document.body.appendChild(topBtn);

topBtn.style.position = "fixed";
topBtn.style.bottom = "20px";
topBtn.style.right = "20px";
topBtn.style.width = "45px";
topBtn.style.height = "45px";
topBtn.style.border = "none";
topBtn.style.borderRadius = "50%";
topBtn.style.background = "#198754";
topBtn.style.color = "#fff";
topBtn.style.fontSize = "20px";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.zIndex = "999";

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// ==============================
// Card Hover Animation
// ==============================

const cards =
document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mouseenter", function () {

        this.style.transform =
            "translateY(-10px)";

        this.style.transition =
            "0.3s";

    });

    card.addEventListener("mouseleave", function () {

        this.style.transform =
            "translateY(0px)";

    });

});

// ==============================
// Image Preview
// ==============================

const fileInput =
document.querySelector("input[type='file']");

if (fileInput) {

    fileInput.addEventListener("change", function () {

        const file =
        this.files[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) return;

        const reader =
        new FileReader();

        reader.onload = function (e) {

            let old =
            document.getElementById("previewImage");

            if (old) {

                old.remove();

            }

            const img =
            document.createElement("img");

            img.src =
            e.target.result;

            img.id =
            "previewImage";

            img.style.width =
            "200px";

            img.style.marginTop =
            "15px";

            img.style.borderRadius =
            "10px";

            img.style.display =
            "block";

            fileInput.parentElement.appendChild(img);

        };

        reader.readAsDataURL(file);

    });

}

// ==============================
// Loading Animation
// ==============================

window.addEventListener("load", function () {

    document.body.style.opacity = "1";

});

document.body.style.opacity = "0";

document.body.style.transition =
"opacity .5s";

// ==============================
// Current Year (Optional)
// ==============================

const year =
document.getElementById("year");

if (year) {

    year.textContent =
    new Date().getFullYear();

}