import { useCallback, useMemo } from "react";
import { books } from "../datosBooks/books";

export const useBooks = () => {
  const getRandomBooks = useCallback((count = 4) => {
    return [...books].sort(() => Math.random() - 0.5).slice(0, count);
  }, []);

  const getBookById = useCallback((id) => {
    return books.find((b) => b.id === id);
  }, []);

  
  return useMemo(
    () => ({ getRandomBooks, getBookById }),
    [getRandomBooks, getBookById]
  );
};


