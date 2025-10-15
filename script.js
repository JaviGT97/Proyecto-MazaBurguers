// Funcionalidad de cambio de idioma y scroll suave (Modular SPA)

let currentLanguage = "es";
const contentFiles = [
  "picar.html",
  "hamburguesas.html",
  "bocadillos.html",
  "postres.html",
  "contacto.html",
];

// Función para cargar el contenido modular
async function loadModularContent() {
  const container = document.getElementById("dynamic-content");
  if (!container) return;

  // Array para almacenar las promesas de carga de contenido
  const loadPromises = contentFiles.map((file) => {
    // Usamos fetch para obtener el contenido de cada archivo HTML
    return fetch(file)
      .then((response) => {
        if (!response.ok) {
          // Si falla la carga, devolvemos un mensaje de error para que la página no se rompa
          return `<p style="text-align: center; color: red; padding: 20px;">Error al cargar la sección: ${file}. Asegúrate de que el archivo existe.</p>`;
        }
        return response.text();
      })
      .catch((error) => {
        console.error(error);
        return `<p style="text-align: center; color: red; padding: 20px;">Error de red al cargar la sección: ${file}</p>`;
      });
  });

  // Esperamos a que todo el contenido se cargue
  const contents = await Promise.all(loadPromises);

  // Insertamos todo el contenido en el contenedor dinámico
  container.innerHTML = contents.join("");

  // Una vez cargado el contenido, actualizamos el idioma
  updateLanguage();

  // Y re-adjuntamos los listeners de scroll para los nuevos elementos
  attachScrollListeners();
}

// Función para cambiar el idioma
function toggleLanguage() {
  currentLanguage = currentLanguage === "es" ? "en" : "es";
  updateLanguage();
}

// Función para actualizar el idioma en todos los elementos
function updateLanguage() {
  // Selecciona todos los elementos que tienen atributos de traducción
  const elements = document.querySelectorAll("[data-es][data-en]");

  elements.forEach((element) => {
    // Actualiza el contenido del texto según el idioma actual
    if (currentLanguage === "es") {
      element.textContent = element.getAttribute("data-es");
    } else {
      element.textContent = element.getAttribute("data-en");
    }
  });

  // Actualiza el indicador de idioma en el botón
  const langIndicator = document.getElementById("current-lang");
  if (langIndicator) {
    langIndicator.textContent = currentLanguage.toUpperCase();
  }

  // Actualiza el atributo lang del HTML para accesibilidad
  document.documentElement.lang = currentLanguage;
}

// Función para adjuntar los listeners de scroll suave
function attachScrollListeners() {
  // 1. Configurar navegación suave (scroll) para los enlaces internos
  const navLinks = document.querySelectorAll('.nav-table a[href^="#"]');
  navLinks.forEach((link) => {
    // Eliminamos listeners previos para evitar duplicados
    link.removeEventListener("click", handleScroll);
    link.addEventListener("click", handleScroll);
  });
}

// Manejador de evento para el scroll de la navegación
function handleScroll(e) {
  e.preventDefault();
  const targetId = this.getAttribute("href");
  const targetSection = document.querySelector(targetId);
  if (targetSection) {
    scrollToSection(targetSection);
  }
}

function handleCtaScroll() {
  const menuSection = document.querySelector("#para-picar");
  if (menuSection) {
    scrollToSection(menuSection);
  }
}

// Función centralizada de scroll
function scrollToSection(targetSection) {
  // Se calcula la posición de destino restando la altura de la cabecera fija
  const headerHeight = document.querySelector(".header-cell").offsetHeight;
  const targetPosition = targetSection.offsetTop - headerHeight;
  window.scrollTo({
    top: targetPosition,
    behavior: "smooth",
  });
}

// Event listeners para inicializar la funcionalidad
document.addEventListener("DOMContentLoaded", function () {
  // 1. Configurar el botón de cambio de idioma
  const langToggle = document.getElementById("lang-toggle");
  if (langToggle) {
    langToggle.addEventListener("click", toggleLanguage);
  }

  // 2. Cargar el contenido modular
  loadModularContent();

  // Inicializa el idioma al cargar la página
  updateLanguage();
});
