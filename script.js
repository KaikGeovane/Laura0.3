// ---------------- DATA DE INÍCIO DO AMOR ----------------
const inicio = new Date(2025, 11, 6, 0, 0, 0);

// ---------------- CONTADOR ----------------
function atualizarTempo() {

    const agora = new Date();
    const diff = agora - inicio;

    if (diff < 0) return;

    const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutos = Math.floor((diff / (1000 * 60)) % 60);
    const segundos = Math.floor((diff / 1000) % 60);

    const d = document.getElementById("dias");
    const h = document.getElementById("horas");
    const m = document.getElementById("minutos");
    const s = document.getElementById("segundos");
    const texto = document.getElementById("teAmo");

    if (d) d.innerText = dias;
    if (h) h.innerText = horas;
    if (m) m.innerText = minutos;
    if (s) s.innerText = segundos;

    if (texto) {
        texto.innerText = "Eu te amo há " + dias + " dias ❤️";
    }
}

setInterval(atualizarTempo, 1000);
atualizarTempo();


// ---------------- FADE AO ROLAR A PÁGINA ----------------
const faders = document.querySelectorAll('.fade-in');

if (faders.length > 0) {

    const appearOptions = {
        threshold: 0.25
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);

        });

    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });
}


// ---------------- GALERIA LIGHTBOX ----------------
const modal = document.getElementById('lightbox-modal');
const modalImg = document.getElementById('lightbox-image');
const photoItems = document.querySelectorAll('.photo-item');
const closeBtn = document.querySelector('.close-button');

if (modal && modalImg && closeBtn) {

    photoItems.forEach(item => {

        item.addEventListener('click', () => {

            modal.style.display = "block";
            modalImg.src = item.querySelector('img').src;

        });

    });

    closeBtn.addEventListener('click', () => {
        modal.style.display = "none";
    });

    window.addEventListener('click', (event) => {

        if (event.target == modal) {
            modal.style.display = "none";
        }

    });

}


// ---------------- CORAÇÕES SUBINDO ----------------
function createHeart() {

    const heartsContainer = document.querySelector('.hearts-container');
    if (!heartsContainer) return;

    const heart = document.createElement('div');

    heart.className = "heart";
    heart.innerText = "❤️";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 16 + "px";
    heart.style.position = "fixed";
    heart.style.bottom = "-20px";
    heart.style.animation = "floatUp 6s linear";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}

setInterval(createHeart, 400);


// ---------------- BOTÃO COMEÇAR + MÚSICA ----------------
const startBtn = document.getElementById("startBtn");
const startScreen = document.getElementById("startScreen");
const music = document.getElementById("bg-music");
const site = document.getElementById("siteContent");

if (startBtn) {

    startBtn.addEventListener("click", () => {

        if (music) {
            music.play().catch(() => {});
        }

        if (startScreen) {
            startScreen.style.display = "none";
        }

        if (site) {
            site.classList.remove("hidden");
        }

    });

}