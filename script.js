const openBtn = document.getElementById("openBtn");
const landing = document.getElementById("landing");
const content = document.getElementById("content");
const music = document.getElementById("music");

openBtn.addEventListener("click", () => {

    landing.style.display = "none";
    content.style.display = "flex";

    music.play();

    startFlowers();
});

function startFlowers(){

    const flowers = [
        "🌸",
        "🌷",
        "🌹",
        "💐",
        "🌺"
    ];

    setInterval(() => {

        const flower = document.createElement("div");

        flower.classList.add("flower");

        flower.innerHTML =
            flowers[
                Math.floor(
                    Math.random() * flowers.length
                )
            ];

        flower.style.left =
            Math.random() * window.innerWidth + "px";

        flower.style.animationDuration =
            (Math.random() * 4 + 4) + "s";

        flower.style.fontSize =
            (Math.random() * 15 + 20) + "px";

        document.body.appendChild(flower);

        setTimeout(() => {
            flower.remove();
        }, 8000);

    }, 250);
}