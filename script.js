
/* =========================================
   MEDTECH NEXUS
   Official Website JavaScript
   ========================================= */

"use strict";

document.addEventListener("DOMContentLoaded", () => {

    // Mobile Navigation

    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    function closeMenu() {
        if (!menuToggle || !navLinks) return;

        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    }

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("active");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuToggle.textContent = isOpen ? "✕" : "☰";

        });

        // Close Menu After Selecting a Link

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        // Close Menu When Clicking Outside

        document.addEventListener("click", event => {

            if (
                !navLinks.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                closeMenu();
            }

        });

        // Keyboard Accessibility

        document.addEventListener("keydown", event => {

            if (
                event.key === "Escape" &&
                navLinks.classList.contains("active")
            ) {
                closeMenu();
                menuToggle.focus();
            }

        });

        // Reset Menu on Desktop

        window.addEventListener("resize", () => {

            if (window.innerWidth > 768) {
                closeMenu();
            }

        });

    }

    // Automatic Copyright Year

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // Scroll Animations

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
        !reduceMotion &&
        "IntersectionObserver" in window &&
        typeof Element.prototype.animate === "function"
    ) {

        const observer = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.animate(
                            [
                                {
                                    opacity: 0,
                                    transform: "translateY(20px)"
                                },
                                {
                                    opacity: 1,
                                    transform: "translateY(0)"
                                }
                            ],
                            {
                                duration: 650,
                                easing: "ease-out"
                            }
                        );

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        document.querySelectorAll(
            ".card, .founder-card, .section h2"
        ).forEach(element => {

            observer.observe(element);

        });

    }

    // Website Initialization

    console.info("MedTech Nexus website initialized.");

});
