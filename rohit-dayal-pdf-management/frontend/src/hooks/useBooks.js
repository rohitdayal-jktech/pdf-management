import { useState, useEffect, useCallback } from "react";
import api from "../lib/api";
import toast from "react-hot-toast";

export const useBooks = () => {
  const [books, setBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchBooks = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await api.get("/api/v1/books/");
      setBooks(response.data);
    } catch (err) {
      setError(err);
      toast.error("Failed to fetch books.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  return { books, isLoading, error, refetch: fetchBooks };
};
