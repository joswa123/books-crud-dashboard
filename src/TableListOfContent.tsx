import React from "react";
import Button from "./ResuableComponents/Button"; // Reusable button
import { type Book } from "./api";

interface BooksListProps {
  booksCollection: Book[];
  onEdit: (book: Book) => void;
}

const TableHeader: React.FC = () => (
  <thead className="bg-gray-50 sticky top-0 z-10">
    <tr>
      {["Title", "Author", "Published Year", "Genre", "Status", "Actions"].map(
        (header) => (
          <th
            key={header}
            className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider bg-gray-50"
          >
            {header}
          </th>
        )
      )}
    </tr>
  </thead>
);

const StatusBadge: React.FC<{ status: "Available" | "Issued" }> = ({
  status,
}) => (
  <span
    className={`px-2 py-1 text-xs font-semibold rounded-full inline-flex ${
      status === "Available"
        ? "bg-green-100 text-green-800"
        : "bg-red-100 text-red-800"
    }`}
  >
    {status}
  </span>
);

const TableListOfContent: React.FC<BooksListProps> = ({
  booksCollection,
  onEdit,
}) => {
  return (
    <div className="shadow-lg rounded-lg max-h-[60vh]">
      <table className="min-w-full divide-y divide-gray-200 table-auto">
        <TableHeader />
        <tbody className="bg-white divide-y divide-gray-200">
          {booksCollection.map((book) => (
            <tr
              key={book.id}
              className="hover:bg-indigo-50 hover:shadow-md transition-all duration-200"
            >
              <td className="px-4 sm:px-6 py-3 text-sm font-medium text-gray-900">
                {book.title}
              </td>
              <td className="px-4 sm:px-6 py-3 text-sm text-gray-700">
                {book.author}
              </td>
              <td className="px-4 sm:px-6 py-3 text-sm text-gray-700">
                {book.publishedYear}
              </td>
              <td className="px-4 sm:px-6 py-3 text-sm text-gray-700">
                {book.genre}
              </td>
              <td className="px-4 sm:px-6 py-3">
                <StatusBadge status={book.status} />
              </td>
              <td className="px-4 sm:px-6 py-3">
                <Button
                  variant="primary"
                  onClick={() => onEdit(book)}
                  type="button"
                >
                  Edit
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TableListOfContent;
