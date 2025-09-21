// src/ResuableComponents/Pagination.tsx
import Button from "./Button";

interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  return (
    <div className="flex gap-2 mb-4">
      <Button
        variant="secondary"
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
      >
        ⬅ Prev
      </Button>

      <Button
        variant="secondary"
        disabled={page === totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        Next ➡
      </Button>

      <span className="self-center">
        Page {page} of {totalPages}
      </span>
    </div>
  );
}
