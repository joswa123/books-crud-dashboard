
interface HeaderProps {
  search: string;
  setSearch: (value: string) => void;
  genreFilter: string | null;
  setGenreFilter: (value: string | null) => void;
  statusFilter: 'Available' | 'Issued' | null;
  setStatusFilter: (value: 'Available' | 'Issued' | null) => void;
  onAddBook: () => void;
}

const Header: React.FC<HeaderProps> = ({
  search, setSearch,
  genreFilter, setGenreFilter,
  statusFilter, setStatusFilter,
  onAddBook
}) => {
  return (
    <div className="flex flex-col md:flex-row justify-between  items-center">
      <h1 className="text-2xl font-bold">Books Management</h1>
      <div className="flex gap-2 flex-wrap">
        <input
          type="text"
          placeholder="Search by title or author"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border px-3 py-2 rounded-md"
        />
        <select
          value={genreFilter || ''}
          onChange={(e) => setGenreFilter(e.target.value || null)}
          className="border px-3 py-2 rounded-md"
        >
          <option value="">All Genres</option>
          <option value="Fiction">Fiction</option>
          <option value="Adventure">Adventure</option>
          <option value="Romance">Romance</option>
          <option value="Fantasy">Fantasy</option>
        </select>
        <select
          value={statusFilter || ''}
          onChange={(e) => setStatusFilter(e.target.value as 'Available' | 'Issued' || null)}
          className="border px-3 py-2 rounded-md"
        >
          <option value="">All Status</option>
          <option value="Available">Available</option>
          <option value="Issued">Issued</option>
        </select>
        <button
          onClick={onAddBook}
          className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
        >
          Add Book
        </button>
      </div>
    </div>
  );
};

export default Header;
