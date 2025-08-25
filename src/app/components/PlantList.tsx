"use client";

import { useState, useEffect } from "react";
import { IPlant } from "@/lib/models/plant.model";
import PlantCard from "./PlantCard";
import SearchBar from "./SearchBar";
import CategoryFilter from "./CategoryFilter";
import LoadingSpinner from "./LoadingSpinner";

const PlantList = () => {
  const [plants, setPlants] = useState<IPlant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [sort, setSort] = useState<
    "newest" | "oldest" | "price_asc" | "price_desc" | "name_asc" | "name_desc"
  >("newest");
  const [total, setTotal] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);

  // debounce search to avoid spamming API
  const debouncedSearch = useDebounce(search, 250);

  useEffect(() => {
    const fetchPlants = async () => {
      setLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams();
        if (debouncedSearch) params.append("search", debouncedSearch);
        if (category) params.append("category", category);
        params.append("page", String(page));
        params.append("limit", String(12));
        params.append("sort", sort);
        if (inStockOnly) params.append("inStock", "true");
        const res = await fetch(`/api/plants?${params.toString()}`);
        if (!res.ok) {
          throw new Error("Failed to fetch plants");
        }
        const json = await res.json();
        setPlants(json.data ?? []);
        setTotalPages(json.totalPages ?? 1);
        setTotal(json.total ?? 0);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPlants();
  }, [debouncedSearch, category, page, sort]);

  const categories = [
    "Indoor",
    "Outdoor",
    "Succulent",
    "Air Purifying",
    "Home Decor",
  ];

  return (
    <div>
      <div className="mb-6 rounded-2xl border border-zinc-200 bg-white/70 backdrop-blur-sm p-4 flex flex-col md:flex-row gap-4 items-stretch md:items-center">
        <SearchBar
          onSearch={(q) => {
            setSearch(q);
            setPage(1);
          }}
        />
        <CategoryFilter
          categories={categories}
          onFilter={(c) => {
            setCategory(c);
            setPage(1);
          }}
        />
        <label className="inline-flex items-center gap-2 text-sm text-zinc-700">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-zinc-300 text-emerald-600"
            checked={inStockOnly}
            onChange={(e) => {
              setInStockOnly(e.target.checked);
              setPage(1);
            }}
          />
          Stock only
        </label>
        <select
          value={sort}
          onChange={(e) => {
            setSort(e.target.value as any);
            setPage(1);
          }}
          className="p-2 border rounded-md w-full md:w-auto bg-white"
          aria-label="Sort"
        >
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="name_asc">Name: A-Z</option>
          <option value="name_desc">Name: Z-A</option>
        </select>
        <div className="ml-auto text-sm text-zinc-600 flex items-center">
          {total} results
        </div>
      </div>
      {loading && <LoadingSpinner />}
      {error && <p className="text-red-500 text-center">{error}</p>}
      {!loading && !error && (
        <>
          {plants.length === 0 ? (
            <div className="text-center text-zinc-600 py-16 bg-white/60 rounded-2xl border border-zinc-200">
              No plants found. Try adjusting your search or filters.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
              {plants.map((plant) => (
                <PlantCard key={plant._id} plant={plant} />
              ))}
            </div>
          )}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              className="px-4 py-2 border rounded bg-white hover:bg-zinc-50 disabled:opacity-50"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page <= 1}
            >
              Previous
            </button>
            <span>
              Page {page} of {totalPages}
            </span>
            <button
              className="px-4 py-2 border rounded bg-white hover:bg-zinc-50 disabled:opacity-50"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page >= totalPages}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default PlantList;

// lightweight debounce hook used above
function useDebounce<T>(value: T, delay = 250) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}
