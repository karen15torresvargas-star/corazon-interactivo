// Mostrar nombre sin cortarlo
const input = document.getElementById("nameInput");
const nameText = document.getElementById("nameText");

input.addEventListener("input", () => {
    nameText.textContent = input.value;
});

// Cambiar tamaño
function cambiarTamano(tipo) {
    const heart = document.querySelector(".heart-container");

    if (tipo === "grande") {
        heart.style.transform = "scale(1.3)";
    } else {
        heart.style.transform = "scale(0.8)";
    }
}

// Cambiar color
function cambiarColor() {
    const color = "#" + Math.floor(Math.random() * 16777215).toString(16);
    document.documentElement.style.setProperty("--heartColor", color);
}

// Brillo
function agregarBrillo() {
    document.querySelector(".heart-container").style.filter = "drop-shadow(0 0 20px pink)";
}

// Mini explosión
function miniExplosión() {
    const box = document.getElementById("heartBox");

    for (let i = 0; i < 15; i++) {
        let mini = document.createElement("div");
        mini.classList.add("mini-heart");

        mini.style.width = "15px";
        mini.style.height = "15px";
        mini.style.position = "absolute";
        mini.style.background = "#ff6699";
        mini.style.borderRadius = "50%";
        mini.style.top = "100px";
        mini.style.left = "100px";
        mini.style.opacity = 1;
        mini.style.transition = "1s";

        box.appendChild(mini);

        setTimeout(() => {
            mini.style.transform = `translate(${Math.random()*200-100}px, ${Math.random()*200-100}px)`;
            mini.style.opacity = 0;
        }, 100);

        setTimeout(() => mini.remove(), 1200);
    }
}
