import { useEffect, useState } from "react";

// Funciona como useState, pero guarda el valor en localStorage
// para que no se pierda al recargar la página.
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    // Inicialización perezosa: se lee localStorage una sola vez, al montar.
    try {
      const saved = window.localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initialValue;
    } catch {
      // Datos corruptos o localStorage no disponible: se usa el valor inicial.
      return initialValue;
    }
  });

  // Cada vez que cambia el valor, se guarda.
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Si no se puede guardar (modo privado, cuota llena), la app sigue funcionando.
    }
  }, [key, value]);

  return [value, setValue];
}

export default useLocalStorage;
