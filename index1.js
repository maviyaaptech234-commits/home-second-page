function scrollNavbar(amount) {
    const scroller = document.getElementById("navbarScroller");
    scroller.scrollBy({
        left: amount,
        behavior: 'smooth'
    });
};

document.addEventListener("DOMContentLoaded", () => {

    // Select all sections that should be tracked
    const sections = document.querySelectorAll(".spy-section");

    // Select all nav links
    const navLinks = document.querySelectorAll(".nav-link");

    function activateMenu() {
        let currentSection = "";

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 140; // header height offset
            const sectionHeight = section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionTop + sectionHeight
            ) {
                currentSection = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");

            if (link.getAttribute("href") === `#${currentSection}`) {
                link.classList.add("active");
            }
        });
    }

    window.addEventListener("scroll", activateMenu);
    activateMenu();

});

