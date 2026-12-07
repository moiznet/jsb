// Portafolio: arma el masonry, los filtros y el popup a partir de js/data.js (FILTROS, PROYECTOS, DIMENSIONES).

const $ = (sel) => document.querySelector(sel);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const colorDe = Object.fromEntries(FILTROS.map((f) => [f.nombre, f.color]));

// ---------- Idioma ----------
// La página /es/ tiene lang="es-CO" y /en/ tiene lang="en"; los archivos compartidos están en la carpeta de arriba
const LANG = document.documentElement.lang.startsWith("en") ? "en" : "es";
const RAIZ = "../";
const T = {
  es: { todos: "Todos", verDetalle: "Ver detalle de", captura: "Captura del proyecto" },
  en: { todos: "All", verDetalle: "View details of", captura: "Screenshot of the project" }
}[LANG];

// Texto de un proyecto en el idioma de la página
function texto(p, campo) {
  return LANG === "en" && p.en && p.en[campo] ? p.en[campo] : p[campo];
}

// ---------- Utilidades ----------
function tagHTML(nombre) {
  const color = colorDe[nombre];
  const etiqueta = LANG === "en" && ETIQUETAS_EN[nombre] ? ETIQUETAS_EN[nombre] : nombre;
  return color
    ? `<li class="tag tag--filter" style="--c:${color}">${etiqueta}</li>`
    : `<li class="tag">${etiqueta}</li>`;
}

function imagenDe(proyecto) {
  return `${RAIZ}images/${proyecto.id}.webp`;
}

// Ancho y alto reales de la imagen: evita saltos de diseño mientras carga (mejora el SEO)
function medidas(proyecto) {
  const [ancho, alto] = DIMENSIONES[proyecto.id] || [1200, 800];
  return `width="${ancho}" height="${alto}"`;
}

// ---------- Filtros y masonry ----------
let filtroActivo = "Todos";

function pintarFiltros() {
  const contar = (nombre) => PROYECTOS.filter((p) => p.filtros.includes(nombre)).length;
  const botones = [
    `<button class="filter is-active" data-filtro="Todos" aria-pressed="true">${T.todos} <small>(${PROYECTOS.length})</small></button>`,
    ...FILTROS.map((f) =>
      `<button class="filter" data-filtro="${f.nombre}" style="--c:${f.color}" aria-pressed="false">${f.nombre} <small>(${contar(f.nombre)})</small></button>`)
  ];
  $("#filtros").innerHTML = botones.join("");

  $("#filtros").addEventListener("click", (e) => {
    const boton = e.target.closest(".filter");
    if (boton) seleccionarFiltro(boton.dataset.filtro);
  });

  // Tags de "Stack principal": van al portafolio y activan ese filtro
  document.querySelectorAll(".stack-list [data-filtro]").forEach((tag) => {
    tag.addEventListener("click", (e) => {
      e.preventDefault();
      // Baja hasta los botones de filtro (justo debajo del menú) para ver los proyectos filtrados
      const y = $("#filtros").getBoundingClientRect().top + window.scrollY - 160;
      window.scrollTo({ top: y, behavior: reduceMotion ? "auto" : "smooth" });
      seleccionarFiltro(tag.dataset.filtro);
    });
  });
}

function seleccionarFiltro(nombre) {
  if (nombre === filtroActivo) return;
  filtroActivo = nombre;
  document.querySelectorAll(".filter").forEach((b) => {
    const activo = b.dataset.filtro === nombre;
    b.classList.toggle("is-active", activo);
    b.setAttribute("aria-pressed", activo);
  });
  aplicarFiltro();
}

// Las tarjetas se crean una vez y se reparten en columnas en el orden del sheet:
// 1.ª tarjeta en la columna 1, 2.ª en la 2, 3.ª en la 3, 4.ª otra vez en la 1...
let tarjetas = [];

function numeroColumnas() {
  const ancho = $("#masonry").clientWidth;
  return ancho >= 1100 ? 4 : ancho >= 820 ? 3 : ancho >= 540 ? 2 : 1;
}

function repartir() {
  const masonry = $("#masonry");
  const n = numeroColumnas();
  const columnas = Array.from({ length: n }, () => {
    const col = document.createElement("div");
    col.className = "masonry-col";
    return col;
  });
  tarjetas.filter((c) => !c.hidden).forEach((c, i) => columnas[i % n].appendChild(c));
  masonry.replaceChildren(...columnas);
}

function pintarTarjetas() {
  const temporal = document.createElement("div");
  temporal.innerHTML = PROYECTOS.map((p) => `
    <article class="card" data-id="${p.id}" data-filtros="${p.filtros.join("|")}">
      <div class="card-media">
        <img src="${imagenDe(p)}" alt="${T.captura} ${texto(p, "nombre")}" ${medidas(p)} loading="lazy" decoding="async">
      </div>
      <div class="card-body">
        <h3 class="card-title"><button class="card-open" aria-label="${T.verDetalle} ${texto(p, "nombre")}">${texto(p, "nombre")}</button></h3>
        <p class="card-desc">${texto(p, "descripcionCorta")}</p>
        <ul class="tags">${[...p.filtros, ...p.etiquetas].map(tagHTML).join("")}</ul>
      </div>
    </article>`).join("");
  tarjetas = [...temporal.children];
  repartir();

  $("#masonry").addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (card) abrirModal(card.dataset.id);
  });

  // Al cambiar el ancho de la ventana se recalcula el número de columnas
  let columnasActuales = numeroColumnas();
  window.addEventListener("resize", () => {
    const n = numeroColumnas();
    if (n !== columnasActuales) { columnasActuales = n; repartir(); }
  });
}

function aplicarFiltro() {
  const masonry = $("#masonry");
  const pasa = (c) => filtroActivo === "Todos" || c.dataset.filtros.split("|").includes(filtroActivo);
  const filtrar = () => {
    tarjetas.forEach((c) => (c.hidden = !pasa(c)));
    repartir();
  };

  if (reduceMotion) return filtrar();

  // 1) Salen las tarjetas  2) se reparten de nuevo  3) entran en orden, una tras otra
  masonry.classList.add("is-hiding");
  setTimeout(() => {
    filtrar();
    masonry.classList.remove("is-hiding");
    tarjetas.filter((c) => !c.hidden).forEach((c, i) => {
      c.classList.remove("is-entering");
      c.style.setProperty("--i", i);
      void c.offsetWidth; // reinicia la animación
      c.classList.add("is-entering");
    });
  }, 230);
}

// ---------- Modal de detalle ----------
const modal = $("#modal");

function abrirModal(id) {
  const p = PROYECTOS.find((x) => x.id === id);
  $("#modalMedia").innerHTML = `<img src="${imagenDe(p)}" alt="${T.captura} ${texto(p, "nombre")}" ${medidas(p)}>`;
  $("#modalMedia").scrollTop = 0;
  $("#modalCliente").textContent = p.cliente;
  $("#modalCliente").hidden = !p.cliente;
  $("#modalTitulo").textContent = texto(p, "nombre");
  $("#modalDescripcion").textContent = texto(p, "descripcion");
  $("#modalTags").innerHTML = [...p.filtros, ...p.etiquetas].map(tagHTML).join("");
  $("#modalLink").hidden = !p.link;
  $("#modalLink").href = p.link || "#";
  modal.showModal();
  document.body.style.overflow = "hidden";
}

function cerrarModal() {
  if (reduceMotion) return finCerrar();
  modal.classList.add("is-closing");
  modal.addEventListener("animationend", finCerrar, { once: true });
}

function finCerrar() {
  modal.classList.remove("is-closing");
  modal.close();
  document.body.style.overflow = "";
}

$("#modalCerrar").addEventListener("click", cerrarModal);
modal.addEventListener("click", (e) => { if (e.target === modal) cerrarModal(); }); // clic fuera
modal.addEventListener("cancel", (e) => { e.preventDefault(); cerrarModal(); });    // tecla Esc

// ---------- Navegación ----------
function iniciarNav() {
  const nav = $("#nav");
  const links = [...document.querySelectorAll(".nav-links a")];
  const indicador = $("#navIndicator");

  $("#navToggle").addEventListener("click", () => {
    const abierto = nav.classList.toggle("is-open");
    $("#navToggle").setAttribute("aria-expanded", abierto);
  });
  links.forEach((a) => a.addEventListener("click", () => nav.classList.remove("is-open")));

  function marcar(id) {
    links.forEach((a) => {
      const activo = a.dataset.section === id;
      a.classList.toggle("is-active", activo);
      if (activo) {
        indicador.style.width = `${a.offsetWidth}px`;
        indicador.style.transform = `translateX(${a.offsetLeft}px)`;
        indicador.style.opacity = 1;
      }
    });
    if (history.replaceState) history.replaceState(null, "", `#${id}`);
  }

  // Sección activa: la que ocupa el centro de la pantalla
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) marcar(en.target.id); });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main > section").forEach((s) => observer.observe(s));

  window.addEventListener("resize", () => {
    const activo = links.find((a) => a.classList.contains("is-active"));
    if (activo) marcar(activo.dataset.section);
  });
}

// ---------- Aparición al hacer scroll ----------
function iniciarReveal() {
  const items = document.querySelectorAll(".reveal");
  if (reduceMotion) { items.forEach((el) => el.classList.add("is-in")); return; }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-in"); observer.unobserve(en.target); }
    });
  }, { threshold: 0.15 });
  items.forEach((el) => observer.observe(el));
}

// ---------- Parallax ----------
function iniciarParallax() {
  // Fondo de la barra de navegación al bajar
  const nav = $("#nav");
  const navFondo = () => nav.classList.toggle("is-scrolled", window.scrollY > 40);
  window.addEventListener("scroll", navFondo, { passive: true });
  navFondo();

  if (reduceMotion) return;
  const verticales = [...document.querySelectorAll("[data-speed]")];
  const horizontales = [...document.querySelectorAll("[data-shift]")];
  let pendiente = false;

  function actualizar() {
    const y = window.scrollY;

    // Hero: cada capa se mueve a una velocidad distinta
    verticales.forEach((el) => {
      el.style.translate = `0 ${y * Number(el.dataset.speed)}px`;
    });

    // Palabra de fondo de cada sección: se desliza en horizontal mientras pasa la sección
    horizontales.forEach((el) => {
      const r = el.parentElement.getBoundingClientRect();
      const progreso = (window.innerHeight - r.top) / (window.innerHeight + r.height); // 0 a 1
      el.style.translate = `${(progreso - 0.5) * Number(el.dataset.shift) * 100}vw 0`;
    });
    pendiente = false;
  }

  window.addEventListener("scroll", () => {
    if (!pendiente) { pendiente = true; requestAnimationFrame(actualizar); }
  }, { passive: true });
  actualizar();
}

// ---------- Inicio ----------
pintarFiltros();
pintarTarjetas();
iniciarNav();
iniciarReveal();
iniciarParallax();

// Selector ES / EN: lleva a la misma sección en el otro idioma y recuerda la elección
document.querySelectorAll(".lang a").forEach((a) => {
  a.addEventListener("click", (e) => {
    e.preventDefault();
    try { localStorage.setItem("idioma", a.dataset.lang); } catch (err) {}
    const local = location.protocol === "file:" ? "index.html" : ""; // al abrir el archivo con doble clic
    location.href = a.getAttribute("href") + local + location.hash;
  });
});

// Año del pie de página
document.getElementById("anio").textContent = new Date().getFullYear();

// Animación de entrada del hero
requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.remove("is-loading")));
