
// SOUL THREADS // DIVINE DUALITY

document.addEventListener("DOMContentLoaded", () => {

    const carousel = document.getElementById("st-mat-carousel");

    if (!carousel) return;

    // COLLECTION DATA
    // Replace the temporary hex codes here later.

    const mats = [

        {
            name: "Azure Magenta",
            image: "../ST_1.png",
            colors: ["#e4dcd1", "#577dbd", "#c26dac"],
            accent: "#C349A3"
        },

        {
            name: "Chocolate Turquoise",
            image: "../ST_2.png",
            colors: ["#3b302d", "#419fa6", "#ffffff"],
            accent: "#55C3BF"
        },

        {
            name: "Boneyard Violet",
            image: "../ST_3.png",
            colors: ["#d1c7b2", "#6b4199"],
            accent: "#8950CD"
        },

        {
            name: "Emerald Gold",
            image: "../ST_4.png",
            colors: ["#e4dcd1", "#44796d", "#ba853b"],
            accent: "#C9A34E"
        },

        {
            name: "Cherry Brownie",
            image: "../ST_5.png",
            colors: ["#dd8876", "#230700", "#a31c40"],
            accent: "#CB897C"
        },

        {
            name: "Aqua Pink",
            image: "../ST_6.png",
            colors: ["#dbb0b4", "#6b4199"],
            accent: "#E797C0"
        }

    ];

    let currentIndex = 0;

    const image = document.getElementById("st-mat-image");
    const name = document.getElementById("st-mat-name");
    const file = document.getElementById("st-mat-file");
    const counter = document.getElementById("st-mat-counter");
    const palette = document.getElementById("st-mat-colors");

    const dots = carousel.querySelectorAll(".st-carousel-dot");

    // UPDATE THE DISPLAY

    function showMat(index) {

        currentIndex = (index + mats.length) % mats.length;

        const mat = mats[currentIndex];

        const number = String(currentIndex + 1).padStart(2, "0");
        const total = String(mats.length).padStart(2, "0");

        image.src = mat.image;
        image.alt = mat.name + " playmat";

        image.classList.remove("st-fade");

        void image.offsetWidth;

        image.classList.add("st-fade");

        name.textContent = mat.name.toUpperCase();
        file.textContent = "FILE // " + number;
        counter.textContent = number + " / " + total;

        carousel.style.setProperty("--mat-accent", mat.accent);

        // GENERATE COLOR SWATCHES

        palette.innerHTML = "";

        mat.colors.forEach(color => {

            const swatch = document.createElement("div");

            swatch.className = "st-color-swatch";
            swatch.style.backgroundColor = color;
            swatch.title = color;

            palette.appendChild(swatch);

        });

        // UPDATE NUMBERED BUTTONS

        dots.forEach((dot, i) => {

            dot.classList.toggle("active", i === currentIndex);

            dot.setAttribute(
                "aria-pressed",
                String(i === currentIndex)
            );

        });

    }

    // PREVIOUS AND NEXT BUTTONS

    document.getElementById("st-prev")
        .addEventListener("click", () => {
            showMat(currentIndex - 1);
        });

    document.getElementById("st-next")
        .addEventListener("click", () => {
            showMat(currentIndex + 1);
        });

    // NUMBERED NAVIGATION

    dots.forEach(dot => {

        dot.addEventListener("click", () => {
            showMat(Number(dot.dataset.index));
        });

    });

    // KEYBOARD NAVIGATION

    carousel.addEventListener("keydown", event => {

        if (event.key === "ArrowLeft") {
            event.preventDefault();
            showMat(currentIndex - 1);
        }

        if (event.key === "ArrowRight") {
            event.preventDefault();
            showMat(currentIndex + 1);
        }

    });

    // PRELOAD COLLECTION IMAGES

    mats.forEach(mat => {
        const preload = new Image();
        preload.src = mat.image;
    });

    showMat(0);

});
// SOUL THREADS // SOCIAL CAMPAIGN INTERACTION

document.addEventListener("DOMContentLoaded", () => {

    const socialCards = document.querySelectorAll(
        ".st-social-card"
    );

    socialCards.forEach(card => {

        card.addEventListener("click", event => {

            const desktopHover = window.matchMedia(
                "(hover: hover) and (pointer: fine)"
            ).matches;

            if (desktopHover && event.detail !== 0) return;

            const revealed = card.classList.toggle(
                "is-revealed"
            );

            card.setAttribute(
                "aria-pressed",
                String(revealed)
            );

        });

    });

});
