// ===============================
// 🎵 BLOQUEIA VÁRIOS ÁUDIOS AO MESMO TEMPO
// ===============================
document.addEventListener("play", (e) => {
    if (e.target.tagName === "AUDIO") {
        document.querySelectorAll("audio").forEach(audio => {
            if (audio !== e.target) {
                audio.pause();
                audio.currentTime = 0;
            }
        });
    }
}, true);


// ===============================
// 🌞 SAUDAÇÃO POR HORÁRIO
// ===============================
const saudacao = document.getElementById("saudacao");

if (saudacao) {
    const horaAtual = new Date().getHours();

    if (horaAtual >= 22 || horaAtual < 6) {
        saudacao.textContent = "Está tarde...";
    } else if (horaAtual >= 18) {
        saudacao.textContent = "Boa noite";
    } else if (horaAtual >= 12) {
        saudacao.textContent = "Boa tarde";
    } else {
        saudacao.textContent = "Bom dia";
    }
}

// (opcional: você estava forçando noite sempre, isso aqui NÃO precisa)
// document.body.classList.add("noite");


// ===============================
// ❤️ FAVORITOS (LOCALSTORAGE)
// ===============================

function getPlaylistFavoritos() {
    return musicas.filter(m => favoritos.includes(m.id));
}

function tocarFavoritos(startIndex = 0) {
    const playlistFav = getPlaylistFavoritos();

    if (playlistFav.length === 0) return;

    playlist = playlistFav;
    tocar(startIndex);
}

function atualizarFavoritos() {
    favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
}

function atualizarPlaylistSeEstiverEmFavoritos() {
    if (playlist === getPlaylistFavoritos()) {
        playlist = getPlaylistFavoritos();
    }
}

let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

const botoes = document.querySelectorAll(".favorito");

botoes.forEach(botao => {
    const id = Number(botao.dataset.id);

    // estado inicial
    if (favoritos.includes(id)) {
        botao.textContent = "❤️";
    } else {
        botao.textContent = "🤍";
    }

    botao.addEventListener("click", () => {

        if (favoritos.includes(id)) {
            favoritos = favoritos.filter(item => item !== id);
            botao.textContent = "🤍";
        } else {
            favoritos.push(id);
            botao.textContent = "❤️";
        }

        localStorage.setItem("favoritos", JSON.stringify(favoritos));
    });
});


// ===============================
// 📌 LISTA DE FAVORITOS
// ===============================
const lista = document.getElementById("listaFavoritos");

if (lista && typeof musicas !== "undefined") {

    favoritos.forEach(id => {

        const musica = musicas.find(m => m.id === id);

        if (musica) {

            lista.insertAdjacentHTML("beforeend", `
                <div class="cardMusica">

                    <img src="${musica.capa}" class="imgcard">

                    <div class="infoMusica">
                        <cite>${musica.artista}</cite>
                        <p class="genero">🎵 ${musica.genero}</p>
                    </div>

                    <button onclick="tocarMusica(${musicas.indexOf(musica)}, playlistFavoritos())">
                        ▶️ Tocar
                    </button>

                    <button class="remover" data-id="${musica.id}">
                        ❤️ Remover
                    </button>

                </div>
            `);
        }
    });
}

function playlistFavoritos() {
    return musicas.filter(m => favoritos.includes(m.id));
}

function tocarMusica(index, lista) {
    playlist = lista;
    tocar(index);
}


// ===============================
// 🗑 REMOVER FAVORITOS
// ===============================
document.addEventListener("click", (e) => {
    if (e.target.classList.contains("remover")) {

        const id = Number(e.target.dataset.id);

        favoritos = favoritos.filter(item => item !== id);

        localStorage.setItem("favoritos", JSON.stringify(favoritos));

        location.reload();
    }
});

// ===============================
// 🎧 PLAYER ÚNICO LIMPO
// ===============================
const audio = new Audio();

let playlist = [];
let index = -1;

const footer = document.getElementById("playerFooter");

function iniciarPlaylist(lista, startIndex = 0) {
    playlist = lista;
    tocar(startIndex);
}



function tocar(i) {
    if (!playlist[i]) return;

    index = i;

    audio.src = playlist[i].audio;
    audio.play();

    tocando = true;
    btnPlayPause.textContent = "⏸";

    footer.classList.remove("hidden");
}


// ===============================
// ⏭ NEXT
// ===============================
function proximo() {
    if (index < playlist.length - 1) {
        tocar(index + 1);
    } else {
        tocar(0);
    }
}


// ===============================
// ⏮ PREV
// ===============================
function anterior() {
    if (index > 0) {
        tocar(index - 1);
    } else {
        tocar(playlist.length - 1);
    }
}


// ===============================
// ▶️ AUTO NEXT
// ===============================
audio.addEventListener("ended", proximo);


// ===============================
// 🎮 BOTÕES
// ===============================
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("next").onclick = proximo;
    document.getElementById("prev").onclick = anterior;
});

function tocarMusicaDireta(i) {
    if (!playlist[i]) return;

    tocar(i); // usa seu player atual
}

function tocarMusica(index, lista) {
    playlist = lista;
    tocar(index);
}

//=================================
//Pause
//=================================

let tocando = false;
const btnPlayPause = document.getElementById("playPause");

function togglePlayPause() {
    if (!audio.src) return;

    if (audio.paused) {
        audio.play();
        tocando = true;
        btnPlayPause.textContent = "⏸";
    } else {
        audio.pause();
        tocando = false;
        btnPlayPause.textContent = "▶️";
    }
}

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("playPause").onclick = togglePlayPause;
});

audio.addEventListener("ended", () => {
    btnPlayPause.textContent = "▶️";
});

