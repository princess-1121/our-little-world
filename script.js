
const petalsContainer = document.querySelector(".petals-container");

const flowers = ["🌸", "🌸", "🌺", "🌷"];

function createPetal() {
    if (!petalsContainer) return;

    const petal = document.createElement("span");

    petal.classList.add("petal");
    petal.textContent =
        flowers[Math.floor(Math.random() * flowers.length)];

    petal.style.left = Math.random() * 100 + "vw";
    petal.style.fontSize = Math.random() * 15 + 15 + "px";
    petal.style.animationDuration = Math.random() * 5 + 5 + "s";

    petalsContainer.appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, 11000);
}

setInterval(createPetal, 350);

for (let i = 0; i < 15; i++) {
    setTimeout(createPetal, i * 200);
}

/* OPEN LETTER */

const openLetterButton = document.getElementById("openLetter");
const letter = document.getElementById("letter");
const envelopeArea = document.querySelector(".envelope-area");

if (openLetterButton && letter) {
    openLetterButton.addEventListener("click", () => {

        // Show the letter
        letter.classList.add("show");

        // Hide the entire envelope and button
        if (envelopeArea) {
            envelopeArea.style.display = "none";
        }

        // Scroll to the letter
        letter.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });
}



/* =========================
   MEMORIES PHOTO VIEWER
========================= */

function openPhoto(polaroid) {
    const viewer = document.getElementById("photoViewer");
    const content = document.getElementById("photoViewerContent");

    if (!viewer || !content) return;

    const photo = polaroid.querySelector(".memory-photo");
    const title = polaroid.querySelector("p");
    const caption = polaroid.querySelector("span");

    content.innerHTML = `
        <img src="${photo.src}" alt="${photo.alt}">
        <h3>${title.textContent}</h3>
        <p>${caption.textContent}</p>
    `;

    viewer.classList.add("active");
}

function closePhoto() {
    const viewer = document.getElementById("photoViewer");

    if (viewer) {
        viewer.classList.remove("active");
    }
}
