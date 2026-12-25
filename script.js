// Wait until the page is fully loaded
document.addEventListener("DOMContentLoaded", function () {

    // Select website sections and cards
    const elements = document.querySelectorAll(
        ".section, .project-card, .info-card"
    );

    // Add initial animation style
    elements.forEach(function (element) {
        element.style.opacity = "0";
        element.style.transform = "translateY(30px)";
        element.style.transition = "all 0.8s ease";
    });

    // Create scroll animation
    const observer = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {

                if (entry.isIntersecting) {
                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translateY(0)";

                    observer.unobserve(entry.target);
                }

            });
        },
        {
            threshold: 0.12
        }
    );

    // Start observing all sections
    elements.forEach(function (element) {
        observer.observe(element);
    });

    // Automatically update copyright year
    const footer = document.querySelector("footer p");

    if (footer) {
        footer.textContent =
            "© " + new Date().getFullYear() +
            " Bharti. Designed with creativity.";
    }

});