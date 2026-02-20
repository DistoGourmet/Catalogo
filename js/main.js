/* select important elements */
const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.getElementById("mobileMenu");
const overlay = document.getElementById("overlay");
const header = document.querySelector(".header");

let isScrolled = false;
let lastScrollTop = 0;
let savedScrollY = 0;

// Función para actualizar el estado del header según scroll real
function updateHeaderState() {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

  if (scrollTop > 50) {
    isScrolled = true;
    header.classList.add("scrolled");
  } else {
    isScrolled = false;
    header.classList.remove("scrolled");
  }

  lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
}

// Listener de scroll (solo cuando el menú NO está abierto)
window.addEventListener(
  "scroll",
  () => {
    if (!mobileMenu.classList.contains("open")) {
      updateHeaderState();
    }
  },
  { passive: true },
);

// Función toggle menú - Versión corregida y estable
// Al inicio del archivo, agrega esta variable
let isToggling = false;

// Luego modifica la función toggleMenu así:
function toggleMenu() {
  if (isToggling) return; // ← ignora clics rápidos

  isToggling = true;

  const willBeOpen = !mobileMenu.classList.contains("open");

  mobileMenu.classList.toggle("open");
  overlay.classList.toggle("open");
  menuToggle.classList.toggle("open");

  if (willBeOpen) {
    // ABRIR
    const currentHeaderHeight = header.getBoundingClientRect().height;
    header.style.height = `${currentHeaderHeight}px`;
    header.style.transition = "none";

    mobileMenu.style.top = `${currentHeaderHeight}px`;
    overlay.style.top = `${currentHeaderHeight}px`;
    mobileMenu.style.height = `calc(100% - ${currentHeaderHeight}px)`;

    savedScrollY = window.scrollY;
    document.body.classList.add("no-scroll");
    document.body.style.top = `-${savedScrollY}px`;

    if (isScrolled) {
      header.classList.add("scrolled");
    }
  } else {
    // CERRAR
    mobileMenu.offsetHeight; // fuerza reflow

    setTimeout(() => {
      mobileMenu.style.top = "";
      mobileMenu.style.height = "";
      overlay.style.top = "";

      header.style.height = "";
      header.style.transition = "";

      document.body.classList.remove("no-scroll");
      document.body.style.top = "";
      window.scrollTo({ top: savedScrollY, behavior: "instant" });

      updateHeaderState();

      isToggling = false; // ← liberamos después de terminar
    }, 450); // un poco más que la transición (ajusta si usas 0.35s → 380)
  }

  const isOpen = mobileMenu.classList.contains("open");
  menuToggle.setAttribute("aria-expanded", isOpen);

  // Si fue apertura, liberamos inmediatamente (no hay espera)
  if (willBeOpen) {
    setTimeout(() => {
      isToggling = false;
    }, 100); // pequeño margen, pero permite clics casi inmediatos después de abrir
  }
}

// Eventos
menuToggle.addEventListener("click", toggleMenu);
overlay.addEventListener("click", toggleMenu);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && mobileMenu.classList.contains("open")) {
    toggleMenu();
  }
});

// Inicializar estado al cargar página
updateHeaderState();
