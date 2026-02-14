const intro = document.getElementById("intro");
const pregunta = document.getElementById("pregunta");
const galeria = document.getElementById("galeria");

const comenzar = document.getElementById("comenzar");
const si = document.getElementById("si");
const no = document.getElementById("no");

const musica = document.getElementById("musica");

const foto = document.getElementById("foto");
const frase = document.getElementById("frase");

const final = document.getElementById("final");
const contenedorBotones = document.querySelector(".botones");
const verLugar = document.getElementById("verLugar");
const mensajeLugar = document.getElementById("mensajeLugar");
/* =========================
INTRO TEXTO ESCRITO
========================= */
function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

async function escribirIntro() {
    const texto = "Hola Guada... tengo algo especial para ti ❤️";
    const el = document.getElementById("introMsg");
    el.textContent = "";
    for (let i = 0; i < texto.length; i++) {
        el.textContent += texto[i];
        await sleep(35);
    }
}
window.onload = escribirIntro;

/* =========================
FOTOS GALERIA
========================= */
let fotos = [
    "img/6.jpeg",
    "img/3.jpeg",
    "img/4.jpeg",
    "img/5.jpeg",
    "img/2.jpeg",
    "img/7.jpeg",
    "img/8.jpeg",
    "img/9.jpeg",
    "img/1.jpeg",
];

let frases = [
    "Desde que llegaste a mi vida todo se volvió más bonito 💖",
    "Tu sonrisa es mi lugar favorito en el mundo",
    "Con vos aprendí que el amor también puede ser tranquilo",
    "Gracias por cada momento, incluso los más simples",
    "Mi plan favorito siempre es con vos 💕",
    "5 años después… y todavía me sigo enamorando de vos",
    "Sos mi casualidad favorita y mi mejor decisión",
    "Con vos todo es más divertido, incluso los días normales",
    "Quiero todos los San Valentín de mi vida con vos ❤️"
];

let index = 0;
let auto;

/* cambiar foto */
function cambiarFoto() {
    foto.style.opacity = 0;

    setTimeout(() => {
        foto.src = fotos[index];
        frase.textContent = frases[index];
        foto.style.opacity = 1;
    }, 400);
}

/* auto slide */
function autoSlide() {
    auto = setInterval(() => {
        index++;

        if (index >= fotos.length) {
            clearInterval(auto);
            document.querySelector(".slider").style.display = "none";
            final.classList.remove("oculto");
            return;
        }
        cambiarFoto();
    }, 3500);
}
function fuegosCorazones(x, y) {

    for (let i = 0; i < 25; i++) {

        const h = document.createElement("div");
        h.className = "heart-firework";
        h.innerHTML = "💖";

        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * 160;

        const moveX = Math.cos(angle) * radius;
        const moveY = Math.sin(angle) * radius;

        h.style.left = x + "px";
        h.style.top = y + "px";

        h.style.setProperty("--x", moveX + "px");
        h.style.setProperty("--y", moveY + "px");

        document.body.appendChild(h);

        setTimeout(() => h.remove(), 1200);
    }
}

/* botones */
document.getElementById("next").onclick = () => {
    index++;
    if (index >= fotos.length) index = fotos.length - 1;
    cambiarFoto();
}

document.getElementById("prev").onclick = () => {
    index--;
    if (index < 0) index = 0;
    cambiarFoto();
}

/* =========================
PREGUNTA GIFS CAMBIAN
========================= */
const gifs = [
    "gif/gif1.gif",
    "gif/gif2.gif",
    "gif/gif3.gif",
    "gif/gif4.gif",
    "gif/gif5.gif",
    "gif/gif6.gif",
    "gif/gif7.gif",
    "gif/gif8.gif"
];

let gifIndex = 0;
setInterval(() => {
    const imgs = document.querySelectorAll(".pregunta-gif");
    gifIndex++;
    if (gifIndex >= gifs.length) gifIndex = 0;

    imgs.forEach(img => {
        img.src = gifs[gifIndex];
    });
}, 1500);

/* =========================
BOTON NO FRASES
========================= */
let frasesNo = [
    "¿Segura? 🥺",
    "¡Oh no! ¿Estás segura?",
    "Prometo darte chocolatito 🍫",
    "Voy a llorar 😭",
    "Dale di que sí 💖",
    "No me hagas esto 😢",
    "¿En serio? 😢",
];

let noIndex = 0;
function resetearBotonNo() {
    no.style.transition = "none"; // sin animación al reset
    no.style.left = "65%";
    no.style.top = "50%";
    no.style.transform = "translate(-50%, -50%)";
    no.textContent = "NO 😢";

    // forzar reflow para que tome posición
    no.getBoundingClientRect();

    // volver animación
    no.style.transition = ".25s";
}


no.addEventListener("mouseenter", () => {
    if (!pregunta.classList.contains("active")) return;

    // cambiar frase
    noIndex++;
    if (noIndex >= frasesNo.length) noIndex = 0;
    no.textContent = frasesNo[noIndex];

    const area = contenedorBotones;
    const areaRect = area.getBoundingClientRect();
    const siRect = si.getBoundingClientRect();

    let x, y;
    let intentos = 0;

    do {
        x = Math.random() * (areaRect.width - 80);
        y = Math.random() * (areaRect.height - 40);

        intentos++;

        // evita zona del botón SI
        const distanciaX = Math.abs((x + 40) - (si.offsetLeft + 40));
        const distanciaY = Math.abs((y + 20) - (si.offsetTop + 20));

        if (distanciaX > 120 || distanciaY > 60) {
            break;
        }

    } while (intentos < 50);

    no.style.left = x + "px";
    no.style.top = y + "px";
});


/* =========================
EMPEZAR
========================= */
comenzar.onclick = () => {
    musica.play();

    intro.classList.remove("active");
    pregunta.classList.add("active");

    // esperar render real del DOM
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            resetearBotonNo();
        });
    });
};



/* =========================
SI
========================= */
si.onclick = () => {

    const flash = document.getElementById("flash");
    flash.classList.add("active");

    // 💥 EXPLOSIONES POR TODA LA PANTALLA
    fuegosPantallaCompleta();

    setTimeout(() => {
        document.body.classList.add("modo-galeria");

        pregunta.classList.remove("active");
        galeria.classList.add("active");

        autoSlide();
        lluviaCorazones();

    }, 1200);
};

function explosionPantalla() {

    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight;

    for (let i = 0; i < 35; i++) {

        const h = document.createElement("div");
        h.className = "heart-explosion";
        h.innerHTML = "💖";

        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * 180;

        const moveX = Math.cos(angle) * radius;
        const moveY = Math.sin(angle) * radius;

        h.style.left = x + "px";
        h.style.top = y + "px";

        h.style.setProperty("--x", moveX + "px");
        h.style.setProperty("--y", moveY + "px");

        document.body.appendChild(h);

        setTimeout(() => h.remove(), 1400);
    }
}
function fuegosPantallaCompleta() {

    let cantidad = 20; // explosiones totales

    for (let i = 0; i < cantidad; i++) {
        setTimeout(() => {
            explosionPantalla();
        }, i * 200);
    }
}


function explosionCorazones() {
    for (let i = 0; i < 25; i++) {
        let h = document.createElement("div");
        h.className = "heart-bg";
        h.innerHTML = "💖";
        h.style.left = "50vw";
        h.style.top = "50vh";
        h.style.position = "fixed";
        h.style.fontSize = "28px";
        document.body.appendChild(h);

        setTimeout(() => {
            h.style.transform = `translate(${Math.random() * 800 - 400}px,${Math.random() * 600 - 300}px)`;
            h.style.opacity = 0;
        }, 50);

        setTimeout(() => h.remove(), 2000);
    }
}



/* =========================
CORAZONES FONDO
========================= */
function lluviaCorazones() {
    setInterval(() => {
        let h = document.createElement("div");
        h.className = "heart-bg";
        h.innerHTML = "💖";
        h.style.left = Math.random() * 100 + "vw";
        h.style.fontSize = (Math.random() * 20 + 20) + "px";
        document.body.appendChild(h);
        setTimeout(() => h.remove(), 5000);
    }, 300);
}
verLugar.onclick = () => {
    mensajeLugar.classList.toggle("oculto");
};
