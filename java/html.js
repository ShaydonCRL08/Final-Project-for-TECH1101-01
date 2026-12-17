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
/*
Resources:

Mozilla. (n.d.). EventTarget: addEventListener() method. MDN Web Docs.
https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener

Mozilla. (n.d.). Element: classList property. MDN Web Docs.
https://developer.mozilla.org/en-US/docs/Web/API/Element/classList

Mozilla. (n.d.). Window: localStorage property. MDN Web Docs.
https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage

Mozilla. (n.d.). HTMLMediaElement: play() method. MDN Web Docs.
https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/play
*/