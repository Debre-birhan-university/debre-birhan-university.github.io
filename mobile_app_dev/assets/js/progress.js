/**
 * Missy - Development History Filtering & Honest Count Summary
 * Filters existing static entries on pages/progress.html without fabricating metrics.
 */
(function () {
    "use strict";

    function initProgressFilters() {
        const filterButtons = document.querySelectorAll("[data-filter-category]");
        const statusSelect = document.getElementById("status-filter");
        const entries = document.querySelectorAll("[data-entry-category]");
        const countDisplay = document.getElementById("visible-entry-count");
        const emptyNotice = document.getElementById("no-matching-entries");

        if (!entries.length) {
            return;
        }

        let activeCategory = "all";
        let activeStatus = "all";

        function applyFilters() {
            let visibleCount = 0;

            entries.forEach(function (entry) {
                const entryCategory = entry.getAttribute("data-entry-category");
                const entryStatus = entry.getAttribute("data-entry-status");

                const matchesCategory = activeCategory === "all" || entryCategory === activeCategory;
                const matchesStatus = activeStatus === "all" || entryStatus === activeStatus;
                const shouldShow = matchesCategory && matchesStatus;

                entry.classList.toggle("is-hidden", !shouldShow);
                if (shouldShow) {
                    visibleCount += 1;
                }
            });

            if (countDisplay) {
                countDisplay.textContent = "Showing " + visibleCount + " of " + entries.length + " recorded items.";
            }

            if (emptyNotice) {
                emptyNotice.classList.toggle("is-hidden", visibleCount > 0);
            }
        }

        filterButtons.forEach(function (button) {
            button.addEventListener("click", function () {
                activeCategory = button.getAttribute("data-filter-category") || "all";

                filterButtons.forEach(function (btn) {
                    btn.setAttribute("aria-pressed", String(btn === button));
                });

                applyFilters();
            });
        });

        if (statusSelect) {
            statusSelect.addEventListener("change", function () {
                activeStatus = statusSelect.value || "all";
                applyFilters();
            });
        }

        applyFilters();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initProgressFilters);
    } else {
        initProgressFilters();
    }
})();
