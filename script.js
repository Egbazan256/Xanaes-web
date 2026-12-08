// ==========================================================
// CAMBIÁ ESTE NÚMERO por el tuyo.
// Formato: código de país + código de área + número, todo junto,
// sin +, sin espacios y sin el 15.
// Ejemplo para Córdoba, Argentina: 5493510000000
// ==========================================================
const NUMERO_WHATSAPP = "5493517728470";

// 1) Año automático en el pie de página
document.getElementById("anio").textContent = new Date().getFullYear();

// 2) Formulario: arma un mensaje y abre WhatsApp
const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault(); // evita que la página se recargue

  // Leemos lo que escribió la persona
  const nombre = document.getElementById("nombre").value.trim();
  const negocio = document.getElementById("negocio").value.trim();
  const necesidad = document.getElementById("necesidad").value;
  const extra = document.getElementById("mensaje").value.trim();

  // Armamos el texto del mensaje
  let texto =
    "Hola! Soy " + nombre + ". Tengo un negocio (" + negocio + ") " +
    "y necesito: " + necesidad + ".";

  if (extra !== "") {
    texto += " " + extra;
  }

  // encodeURIComponent convierte espacios y tildes a un formato válido para links
  const enlace = "https://wa.me/" + NUMERO_WHATSAPP + "?text=" + encodeURIComponent(texto);

  // Abrimos WhatsApp en una pestaña nueva
  window.open(enlace, "_blank");
});
