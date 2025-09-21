// src/api.ts
import axios, { type AxiosResponse } from "axios";

/** API base URL */
const API_BASE_URL = "http://localhost:5000/books";

/** -------------------------
 * Types
 ------------------------- */
export interface Book {
  id: string | number;
  title: string;
  author: string;
  genre: string;
  publishedYear: number;
  status: "Available" | "Issued";
}

/** -------------------------
 * API Functions
 ------------------------- */

/**
 * Fetch books with pagination
 * @param page Page number
 * @param limit Items per page
 */
export const fetchBooks = async (
  page: number,
): Promise<Book[]> => {
  const res: AxiosResponse<Book[]> = await axios.get(API_BASE_URL, {
    params: { _page: page },
    headers: { "Cache-Control": "no-cache" },
  });
await new Promise((resolve) => setTimeout(resolve, 500));
  return res.data; // ✅ only books array
};


/**
 * Search books by title or author (client-side filter)
 * @param query Search string
 */
export const searchBooks = async (query: string): Promise<Book[]> => {
  const res: AxiosResponse<Book[]> = await axios.get(API_BASE_URL);

  const filtered = res.data.filter(
    (b) =>
      b.title.toLowerCase().includes(query.toLowerCase()) ||
      b.author.toLowerCase().includes(query.toLowerCase())
  );

  return filtered;
};

/**
 * Filter books by genre
 * @param genre Genre name
 */
export const filterByGenre = async (genre: string): Promise<Book[]> => {
  const res: AxiosResponse<Book[]> = await axios.get(API_BASE_URL, {
    params: { genre },
  });
  return res.data;
};

/**
 * Filter books by status
 * @param status "Available" | "Issued"
 */
export const filterByStatus = async (
  status: "Available" | "Issued"
): Promise<Book[]> => {
  const res: AxiosResponse<Book[]> = await axios.get(API_BASE_URL, {
    params: { status },
  });
  return res.data;
};
