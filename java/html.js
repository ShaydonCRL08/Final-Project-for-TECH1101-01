document.addEventListener("DOMContentLoaded", () => {

    // Light and dark theme switch
    const themeButton = document.querySelector("#theme-button");

    if (themeButton) {
        const savedTheme = localStorage.getItem("theme");

        if (savedTheme === "light") {
            document.body.classList.add("light-theme");
        }

        themeButton.addEventListener("click", () => {
            document.body.classList.toggle("light-theme");

            const themeIsLight = document.body.classList.contains("light-theme");
        localStorage.setItem("theme", themeIsLight ? "light" : "dark");
        });
    }

    // Back to Top button
    const topButton = document.querySelector("#back-to-top");

    if (topButton) {
        function updateTopButton() {
            topButton.hidden = window.scrollY < 250;
        }

        window.addEventListener("scroll", updateTopButton);
        updateTopButton();

        topButton.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }
});