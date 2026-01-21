// Mobile Menu Interactivity
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
});

// Close menu when a link is clicked
document.querySelectorAll(".nav-link").forEach(n => n.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
}));

// Login Modal Logic
const loginBtn = document.getElementById("loginBtn");
const loginModal = document.getElementById("loginModal");
const closeModal = document.getElementById("closeModal");
const loginForm = document.querySelector("#loginModal form");

// Open Modal
if (loginBtn) {
    loginBtn.addEventListener("click", (e) => {
        e.preventDefault(); // Prevent default anchor behavior
        loginModal.style.display = "flex";
    });
}

// Close Modal on X click
if (closeModal) {
    closeModal.addEventListener("click", () => {
        loginModal.style.display = "none";
    });
}

// Close Modal when clicking outside the modal content
window.addEventListener("click", (e) => {
    if (e.target == loginModal) {
        loginModal.style.display = "none";
    }
});

// Handle Login Form Submit
if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        // In a real app, validation and auth would happen here
        window.location.href = "profile.html";
    });
}

// Create and Inject WhatsApp Button
document.addEventListener('DOMContentLoaded', function () {
    var whatsappBtn = document.createElement('a');
    whatsappBtn.href = "https://wa.me/918100402929";
    whatsappBtn.className = "whatsapp-float";
    whatsappBtn.target = "_blank";
    whatsappBtn.innerHTML = '<i class="fab fa-whatsapp whatsapp-icon"></i>';
    document.body.appendChild(whatsappBtn);
});

// Coming Soon Modal Logic - Wrapped in DOMContentLoaded to ensure elements exist
document.addEventListener('DOMContentLoaded', function () {
    const comingSoonModal = document.getElementById("comingSoonModal");
    const closeComingSoon = document.getElementById("closeComingSoon");
    const btnEngineering = document.getElementById("btn-engineering");
    const btnCompetitive = document.getElementById("btn-competitive");
    const notifyBtn = document.getElementById("notifyBtn");

    function openComingSoon(e) {
        if (e) e.preventDefault();
        if (comingSoonModal) comingSoonModal.style.display = "flex";
    }

    if (btnEngineering) btnEngineering.addEventListener("click", openComingSoon);
    if (btnCompetitive) btnCompetitive.addEventListener("click", openComingSoon);

    if (closeComingSoon) {
        closeComingSoon.addEventListener("click", () => {
            if (comingSoonModal) comingSoonModal.style.display = "none";
        });
    }

    if (notifyBtn) {
        notifyBtn.addEventListener("click", () => {
            alert("Thanks! We'll notify you when this course launches.");
            if (comingSoonModal) comingSoonModal.style.display = "none";
        });
    }

    // --- Contact Modal Logic ---
    const contactModal = document.getElementById("contactModal");
    const closeContact = document.getElementById("closeContact");
    const contactForm = document.getElementById("contactForm");
    // Buttons that open contact modal (Navbar Contact + Hero Button)
    const contactButtons = document.querySelectorAll('a[href="#contact"]');

    if (contactModal) {
        // Open Modal
        contactButtons.forEach(btn => {
            btn.addEventListener("click", (e) => {
                e.preventDefault();
                contactModal.style.display = "flex";
            });
        });

        // Close Modal
        if (closeContact) {
            closeContact.addEventListener("click", () => {
                contactModal.style.display = "none";
            });
        }

        // Click Outside
        window.addEventListener("click", (e) => {
            if (e.target == contactModal) {
                contactModal.style.display = "none";
            }
        });

        // Form Submit
        if (contactForm) {
            contactForm.addEventListener("submit", (e) => {
                e.preventDefault();
                alert("Thank you! Your request has been submitted. We will contact you soon.");
                contactModal.style.display = "none";
                contactForm.reset();
            });
        }
    }

    // Close Modal when clicking outside the modal content (General)
    window.addEventListener("click", (e) => {
        if (comingSoonModal && e.target == comingSoonModal) {
            comingSoonModal.style.display = "none";
        }
        // Unified Click Outside handling can be here, but separate blocks are safer for now
    });

    // Dark Mode Toggle Logic
    const darkModeBtn = document.createElement("button");
    darkModeBtn.innerHTML = '<i class="fas fa-moon"></i>';
    darkModeBtn.className = "btn btn-secondary";
    darkModeBtn.style.marginLeft = "15px";
    darkModeBtn.style.padding = "8px 12px";
    darkModeBtn.style.borderRadius = "50%";

    // Insert into Navbar (Next to Login Button)
    const navMenu = document.querySelector(".nav-menu");
    if (navMenu) {
        const li = document.createElement("li");
        li.appendChild(darkModeBtn);
        navMenu.appendChild(li);
    }

    // Check Local Storage
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
        darkModeBtn.innerHTML = '<i class="fas fa-sun"></i>';
    }

    // Toggle Event
    darkModeBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("theme", "dark");
            darkModeBtn.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            localStorage.setItem("theme", "light");
            darkModeBtn.innerHTML = '<i class="fas fa-moon"></i>';
        }
    });
});
