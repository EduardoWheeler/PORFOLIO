const MANIFEST_URL = "drawings_opt/manifest.json";

const galeria_data_fallback = [
    {
        carpeta: "drawing1",
        portada: "drawings_opt/drawing1/cover.webp",
        fotos: [
            "drawings_opt/drawing1/01.webp",
            "drawings_opt/drawing1/02.webp",
            "drawings_opt/drawing1/03.webp",
            "drawings_opt/drawing1/04.webp",
            "drawings_opt/drawing1/05.webp"
        ]
    },
    {
        carpeta: "drawing2",
        portada: "drawings_opt/drawing2/cover.webp",
        fotos: [
            "drawings_opt/drawing2/02.webp",
            "drawings_opt/drawing2/03.webp",
            "drawings_opt/drawing2/04.webp",
            "drawings_opt/drawing2/05.webp",
            "drawings_opt/drawing2/06.webp",
            "drawings_opt/drawing2/07.webp"
        ]
    },
    {
        carpeta: "drawing3",
        portada: "drawings_opt/drawing3/cover.webp",
        fotos: [
            "drawings_opt/drawing3/02.webp",
            "drawings_opt/drawing3/03.webp",
            "drawings_opt/drawing3/04.webp",
            "drawings_opt/drawing3/05.webp",
            "drawings_opt/drawing3/06.webp",
            "drawings_opt/drawing3/07.webp",
            "drawings_opt/drawing3/08.webp"
        ]
    },
    {
        carpeta: "drawing4",
        portada: "drawings_opt/drawing4/cover.webp",
        fotos: [
            "drawings_opt/drawing4/02.webp",
            "drawings_opt/drawing4/03.webp",
            "drawings_opt/drawing4/04.webp",
            "drawings_opt/drawing4/05.webp",
            "drawings_opt/drawing4/06.webp",
            "drawings_opt/drawing4/07.webp"
        ]
    },
    {
        carpeta: "drawing5",
        portada: "drawings_opt/drawing5/cover.webp",
        fotos: [
            "drawings_opt/drawing5/02.webp",
            "drawings_opt/drawing5/03.webp",
            "drawings_opt/drawing5/04.webp",
            "drawings_opt/drawing5/05.webp",
            "drawings_opt/drawing5/06.webp"
        ]
    },
    {
        carpeta: "drawing6",
        portada: "drawings_opt/drawing6/cover.webp",
        fotos: [
            "drawings_opt/drawing6/02.webp",
            "drawings_opt/drawing6/03.webp",
            "drawings_opt/drawing6/04.webp",
            "drawings_opt/drawing6/05.webp",
            "drawings_opt/drawing6/06.webp",
            "drawings_opt/drawing6/07.webp",
            "drawings_opt/drawing6/08.webp"
        ]
    },
    {
        carpeta: "drawing7",
        portada: "drawings_opt/drawing7/cover.webp",
        fotos: [
            "drawings_opt/drawing7/02.webp",
            "drawings_opt/drawing7/03.webp",
            "drawings_opt/drawing7/04.webp",
            "drawings_opt/drawing7/05.webp",
            "drawings_opt/drawing7/06.webp",
            "drawings_opt/drawing7/07.webp"
        ]
    },
    {
        carpeta: "drawing8",
        portada: "drawings_opt/drawing8/cover.webp",
        fotos: [
            "drawings_opt/drawing8/02.webp",
            "drawings_opt/drawing8/03.webp",
            "drawings_opt/drawing8/04.webp",
            "drawings_opt/drawing8/05.webp",
            "drawings_opt/drawing8/06.webp",
            "drawings_opt/drawing8/07.webp"
        ]
    },
    {
        carpeta: "drawing9",
        portada: "drawings_opt/drawing9/cover.webp",
        fotos: [
            "drawings_opt/drawing9/02.webp",
            "drawings_opt/drawing9/03.webp",
            "drawings_opt/drawing9/04.webp",
            "drawings_opt/drawing9/05.webp",
            "drawings_opt/drawing9/06.webp",
            "drawings_opt/drawing9/07.webp",
            "drawings_opt/drawing9/08.webp",
            "drawings_opt/drawing9/09.webp"
        ]
    }
];

const cover_stage = document.getElementById("coverStage");
const cover_img = document.getElementById("coverImg");

const folder_stage = document.getElementById("folderStage");
const folder_cover_img = document.getElementById("folderCoverImg");
const folder_grid = document.getElementById("folderGrid");

const prev_btn = document.querySelector(".prev");
const next_btn = document.querySelector(".next");
const action_btn = document.getElementById("actionBtn");

const lightbox = document.getElementById("lightbox");
const lightbox_img = document.getElementById("lightboxImg");
const lightbox_close = document.getElementById("lightboxClose");
const lightbox_zoom = document.getElementById("lightboxZoom");

let galeria_data = galeria_data_fallback;
let portada_index = 0;
let carpeta_activa = null;
let cola_carpeta = [];
let zoom_activo = false;
let disparador_lightbox = null;

async function cargar_galeria() {
    try {
        const res = await fetch(MANIFEST_URL);
        if (!res.ok) return;
        const data = await res.json();
        if (!Array.isArray(data.folders) || data.folders.length === 0) return;

        galeria_data = data.folders.map(function (item) {
            return {
                carpeta: item.id,
                portada: item.cover,
                fotos: item.photos
            };
        });
    } catch (err) {
        galeria_data = galeria_data_fallback;
    }
}

function render_portada() {
    if (!cover_img || galeria_data.length === 0) return;
    const item = galeria_data[portada_index];
    cover_img.style.opacity = "0.25";
    cover_img.src = item.portada;
    cover_img.alt = item.carpeta;
    cover_img.onload = function () {
        cover_img.style.opacity = "1";
    };
}

function cambiar_portada(delta) {
    const total = galeria_data.length;
    portada_index = (portada_index + delta + total) % total;
    render_portada();
}

function abrir_carpeta() {
    const item = galeria_data[portada_index];
    if (!item) return;

    carpeta_activa = item;
    const extras = item.fotos.filter(function (ruta) {
        return ruta !== item.portada;
    });
    cola_carpeta = [item.portada].concat(extras.length > 0 ? extras : item.fotos);

    if (cover_stage) cover_stage.hidden = true;
    if (folder_stage) folder_stage.hidden = false;
    if (action_btn) action_btn.textContent = "CLOSE";

    render_carpeta();
}

function cerrar_carpeta() {
    carpeta_activa = null;
    cola_carpeta = [];

    if (folder_stage) folder_stage.hidden = true;
    if (cover_stage) cover_stage.hidden = false;
    if (action_btn) action_btn.textContent = "ENTER";

    render_portada();
}

function rotar_carpeta(delta) {
    if (cola_carpeta.length < 2) return;
    if (delta > 0) {
        const primera = cola_carpeta.shift();
        cola_carpeta.push(primera);
    } else {
        const ultima = cola_carpeta.pop();
        cola_carpeta.unshift(ultima);
    }
    render_carpeta();
}

function render_carpeta() {
    if (!folder_cover_img || !folder_grid || cola_carpeta.length === 0) return;

    folder_cover_img.src = cola_carpeta[0];
    folder_grid.innerHTML = "";

    const secundarias = cola_carpeta.slice(1);
    secundarias.forEach(function (ruta, idx) {
        const thumb = document.createElement("img");
        thumb.src = ruta;
        thumb.alt = "Foto " + (idx + 2);
        hacer_activable(thumb);
        thumb.addEventListener("click", function () {
            abrir_lightbox(ruta, thumb);
        });
        folder_grid.appendChild(thumb);
    });
}

function hacer_activable(img) {
    img.tabIndex = 0;
    img.setAttribute("role", "button");
    img.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            img.click();
        }
    });
}

function abrir_lightbox(ruta, disparador) {
    if (!lightbox || !lightbox_img) return;
    disparador_lightbox = disparador;
    zoom_activo = false;
    lightbox_img.classList.remove("is-zoomed");
    if (lightbox_zoom) lightbox_zoom.textContent = "Zoom: 1x";
    lightbox_img.src = ruta;
    lightbox.hidden = false;
    if (lightbox_close) lightbox_close.focus();
}

function cerrar_lightbox() {
    if (!lightbox || lightbox.hidden) return;
    zoom_activo = false;
    if (lightbox_img) lightbox_img.classList.remove("is-zoomed");
    if (lightbox_zoom) lightbox_zoom.textContent = "Zoom: 1x";
    lightbox.hidden = true;
    if (disparador_lightbox && disparador_lightbox.isConnected) {
        disparador_lightbox.focus();
    }
    disparador_lightbox = null;
}

function alternar_zoom_lightbox() {
    if (!lightbox_img) return;
    zoom_activo = !zoom_activo;
    lightbox_img.classList.toggle("is-zoomed", zoom_activo);
    if (lightbox_zoom) {
        lightbox_zoom.textContent = zoom_activo ? "Zoom: 2x" : "Zoom: 1x";
    }
}

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        cerrar_lightbox();
    }
});

if (prev_btn) {
    prev_btn.addEventListener("click", function () {
        if (carpeta_activa) {
            rotar_carpeta(-1);
        } else {
            cambiar_portada(-1);
        }
    });
}

if (next_btn) {
    next_btn.addEventListener("click", function () {
        if (carpeta_activa) {
            rotar_carpeta(1);
        } else {
            cambiar_portada(1);
        }
    });
}

if (action_btn) {
    action_btn.addEventListener("click", function () {
        if (carpeta_activa) {
            cerrar_carpeta();
        } else {
            abrir_carpeta();
        }
    });
}

if (cover_img) {
    hacer_activable(cover_img);
    cover_img.addEventListener("click", function () {
        abrir_lightbox(cover_img.src, cover_img);
    });
}

if (folder_cover_img) {
    hacer_activable(folder_cover_img);
    folder_cover_img.addEventListener("click", function () {
        abrir_lightbox(folder_cover_img.src, folder_cover_img);
    });
}

if (lightbox_close) {
    lightbox_close.addEventListener("click", cerrar_lightbox);
}

if (lightbox_zoom) {
    lightbox_zoom.addEventListener("click", alternar_zoom_lightbox);
}

if (lightbox) {
    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) {
            cerrar_lightbox();
        }
    });
}

function init_gallery() {
    cargar_galeria().then(function () {
        render_portada();
    });
}

init_gallery();
