export interface Book {
  id: number |string;
  title: string;
  author: string;
  genre: string;
  publishedYear: number;
  status: 'Available' | 'Issued';
}

export interface BookFormData {
  title: string;
  author: string;
  genre: string;
  publishedYear: number;
  status: 'Available' | 'Issued';
}

export type BooksQueryParams = {
  _page: number;
  _limit: number;
  q?: string; // full-text search
  genre?: string; // filter
  _sort?: keyof Book; // field to sort by (title, author, genre...)
  _order?: "asc" | "desc";
};


export type BooksResponse = {
  booksCollection: Book[];
  total: number;       // total number of items
  page: number;        // current page
  limit: number;       // items per page
  totalPages: number;  // computed
  keepPreviousData?: boolean
};
