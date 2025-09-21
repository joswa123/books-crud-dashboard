import { useState, type ChangeEvent, useEffect } from "react";
import { useQueries } from "@tanstack/react-query";
import {
  fetchBooks,
  searchBooks,
  filterByGenre,
  filterByStatus,
  type Book,
} from "./api";
import TableListOfContent from "./TableListOfContent";
import { Dropdown } from "./ResuableComponents/DropDown";
import Modal from "./ResuableComponents/Modal";
import { BookForm, type BookFormInputs } from "./ResuableComponents/BookFrom";
import axios from "axios";
import Button from "./ResuableComponents/Button";
import Pagination from "./ResuableComponents/pagination";

export default function BooksList() {
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("");
  const [status, setStatus] = useState<"Available" | "Issued" | "">("");
  const [isModalOpen, setModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [books, setBooks] = useState<Book[]>([]);
  const limit = 10;

  useEffect(() => setPage(1), [query, genre, status]);

  /** Queries */
  const results = useQueries({
    queries: [
      {
        queryKey: ["books", "search", query, page],
        queryFn: async () => {
          const data = await searchBooks(query);
          return {
            data: data.slice((page - 1) * limit, page * limit),
            total: data.length,
            page,
            totalPages: Math.ceil(data.length / limit),
          };
        },
        enabled: !!query,
      },
      {
        queryKey: ["books", "genre", genre, page],
        queryFn: async () => {
          const data = await filterByGenre(genre);
          return {
            data: data.slice((page - 1) * limit, page * limit),
            total: data.length,
            page,
            totalPages: Math.ceil(data.length / limit),
          };
        },
        enabled: !!genre,
      },
      {
        queryKey: ["books", "status", status, page],
        queryFn: async () => {
          const data = await filterByStatus(status as "Available" | "Issued");
          return {
            data: data.slice((page - 1) * limit, page * limit),
            total: data.length,
            page,
            totalPages: Math.ceil(data.length / limit),
          };
        },
        enabled: !!status,
      },
      {
        queryKey: ["books", "default", page],
        queryFn: () => fetchBooks(page),
        enabled: !query && !genre && !status,
      },
    ],
  });

  const activeQuery = results.find((r) => r.data) || {
    data: null,
    isLoading: true,
    isError: false,
  };
  const { data, isLoading, isError } = activeQuery;

  useEffect(() => {
    const booksData = Array.isArray(data) ? data : data?.data ?? [];
    setBooks(booksData);
  }, [data]);

  /** Handlers */
  const handleAdd = () => {
    setEditingBook(null);
    setModalOpen(true);
  };

  const handleEdit = (book: Book) => {
    setEditingBook(book);
    setModalOpen(true);
  };

  const handleSubmit = async (formData: BookFormInputs) => {
    if (editingBook) {
      const res = await axios.put(
        `http://localhost:5000/books/${editingBook.id}`,
        formData
      );
      setBooks((prev) => prev.map((b) => (b.id === editingBook.id ? res.data : b)));
    } else {
      const res = await axios.post(`http://localhost:5000/books`, formData);
      setBooks((prev) => [...prev, res.data]);
    }
    setModalOpen(false);
  };

  const totalPages = 3;

return (
  <div className="w-full min-h-screen bg-gray-50 py-[1%] px-[2%] sm:px-[3%] lg:px-[4%]">
    <div className="max-w-[95%] min-h-[90%] mx-auto bg-white shadow-lg rounded-2xl p-[2%] grid grid-rows-[auto_1fr_auto] gap-[2%]">
      
      {/* Header */}
      <h1 className="text-[2rem] sm:text-[2.5rem] font-bold text-gray-800">
        📚 Books Collection
      </h1>

      {/* Filters + Search */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-[2%] items-center h-full sm:gap-[3%] mb-[2%]">
        <input
          type="text"
          placeholder="Search by title or author"
          value={query}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)}
          className="w-full lg:h-1/2 h-full  px-[2%] py-[1%] border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
        />
        <Dropdown
          label="Genre"
          value={genre}
          onChange={setGenre}
          options={[
            { label: "All Genres", value: "" },
            { label: "Fiction", value: "Fiction" },
            { label: "Fantasy", value: "Fantasy" },
            { label: "Romance", value: "Romance" },
            { label: "Dystopian", value: "Dystopian" },
            { label: "Adventure", value: "Adventure" },
          ]}
        />
        <Dropdown
          label="Status"
          value={status}
          onChange={(val) => setStatus(val as "Available" | "Issued" | "")}
          options={[
            { label: "All Status", value: "" },
            { label: "Available", value: "Available" },
            { label: "Issued", value: "Issued" },
          ]}
        />
      </div>

      {/* Add Book Button */}
      <div className="mb-[2%] w-full sm:w-fit">
        <Button variant="primary" onClick={handleAdd}>
          Add Book
        </Button>
      </div>

      {/* Loading / Error */}
      {isLoading && (
        <div className="flex justify-center py-[2%]">
          <div className="w-[3rem] h-[3rem] border-4 border-gray-300 border-t-indigo-600 rounded-full animate-spin"></div>
        </div>
      )}
      {isError && <p className="text-red-500 mb-[1%]">Failed to fetch books.</p>}

      {/* Table */}
      {books.length > 0 && (
        <div className="overflow-x-auto overflow-y-auto max-h-[50vh] lg:max-h-[50vh] shadow rounded-lg">
          <TableListOfContent booksCollection={books} onEdit={handleEdit} />
        </div>
      )}

      {/* Pagination */}
      <div className="mt-[2%] flex justify-center">
        <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
      </div>
    </div>

    {/* Modal */}
    <Modal
      isOpen={isModalOpen}
      onClose={() => setModalOpen(false)}
      title={editingBook ? "Edit Book" : "Add Book"}
    >
      <BookForm defaultValues={editingBook ?? undefined} onSubmit={handleSubmit} />
    </Modal>
  </div>
);
}
