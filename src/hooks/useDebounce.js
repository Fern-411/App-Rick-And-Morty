import { useState, useEffect } from 'react';

/**
 * Retrasa la actualización de un valor hasta que haya pasado un tiempo determinado
 * sin que este sufra cambios. Ideal para inputs de búsqueda.
 * * @param {any} value - El valor (estado) que queremos retrasar.
 * @param {number} [delay=500] - El tiempo de retraso en milisegundos (por defecto 500).
 * @returns {any} El valor debounced.
 */
export function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // Configuramos el temporizador para actualizar el valor
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Si el valor cambia ANTES de que termine el delay,
    // limpiamos el temporizador anterior para que empiece de nuevo.
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}