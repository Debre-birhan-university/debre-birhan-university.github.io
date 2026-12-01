/**
 * Missy - Global Interactive Behavior
 * Handles accessible mobile navigation toggling and keyboard dismissal.
 */
(function () {
    "use strict";

    function initNavigation() {
        const toggle = document.querySelector("[data-menu-toggle]");
        const nav = document.getElementById("primary-navigation");

        if (!toggle || !nav) {
            return;
        }

        function setOpen(isOpen) {
            nav.classList.toggle("open", isOpen);
            toggle.setAttribute("aria-expanded", String(isOpen));
        }

        toggle.addEventListener("click", function () {
            const expanded = toggle.getAttribute("aria-expanded") === "true";
            setOpen(!expanded);
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && nav.classList.contains("open")) {
                setOpen(false);
                toggle.focus();
            }
        });

        nav.addEventListener("click", function (event) {
            if (event.target.tagName === "A" && nav.classList.contains("open")) {
                setOpen(false);
            }
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initNavigation);
    } else {
        initNavigation();
    }
})();
