"use client";

interface CategoryFilterProps {
  categories: string[];
  onFilter: (category: string) => void;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({
  categories,
  onFilter,
}) => {
  return (
    <select
      onChange={(e) => onFilter(e.target.value)}
      className="p-2 border rounded-md w-full md:w-auto bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-200"
    >
      <option value="">All Categories</option>
      {categories.map((category) => (
        <option key={category} value={category}>
          {category}
        </option>
      ))}
    </select>
  );
};

export default CategoryFilter;
