"use client";

interface SearchBarProps {
  onSearch: (query: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
  return (
    <input
      type="text"
      placeholder="Search by name..."
      onChange={(e) => onSearch(e.target.value)}
      className="p-2 border rounded-md w-full bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-200"
      aria-label="Search by name"
    />
  );
};

export default SearchBar;
