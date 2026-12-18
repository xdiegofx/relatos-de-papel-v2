// Pasa el texto a minúsculas y le quita las tildes y diéresis,
// para que "cafe" encuentre "Café" y "PINGUINO" encuentre "pingüino".
// normalize("NFD") separa cada letra de su tilde (é → e + ´)
// y la expresión regular elimina esas marcas.
export function normalizeText(text = "") {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}
