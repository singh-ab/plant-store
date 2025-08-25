"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const AddPlantForm = () => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [categories, setCategories] = useState("");
  const [inStock, setInStock] = useState(true);
  const [imageUrl, setImageUrl] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !price || !categories) {
      setError("Please fill in all required fields.");
      return;
    }
    setSubmitting(true);
    setError(null);
    setSuccess(null);

    try {
      const res = await fetch("/api/plants", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          price: parseFloat(price),
          categories: categories.split(",").map((c) => c.trim()),
          inStock,
          imageUrl: imageUrl || undefined,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to add plant");
      }
      setSuccess("Plant added successfully!");
      setName("");
      setPrice("");
      setCategories("");
      setInStock(true);
      setImageUrl("");
      setTimeout(() => router.push("/"), 600);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 max-w-xl mx-auto bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-zinc-200"
    >
      <div>
        <label
          htmlFor="name"
          className="block text-sm font-medium text-gray-700"
        >
          Plant Name
        </label>
        <input
          type="text"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1 block w-full p-2 border rounded-md bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-200"
          required
        />
      </div>
      <div>
        <label
          htmlFor="imageUrl"
          className="block text-sm font-medium text-gray-700"
        >
          Image URL (optional)
        </label>
        <input
          type="url"
          id="imageUrl"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          className="mt-1 block w-full p-2 border rounded-md bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-200"
          placeholder="https://..."
        />
      </div>
      <div>
        <label
          htmlFor="price"
          className="block text-sm font-medium text-gray-700"
        >
          Price
        </label>
        <input
          type="number"
          id="price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="mt-1 block w-full p-2 border rounded-md bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-200"
          required
        />
      </div>
      <div>
        <label
          htmlFor="categories"
          className="block text-sm font-medium text-gray-700"
        >
          Categories (comma-separated)
        </label>
        <input
          type="text"
          id="categories"
          value={categories}
          onChange={(e) => setCategories(e.target.value)}
          className="mt-1 block w-full p-2 border rounded-md bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-200"
          required
        />
        <p className="mt-1 text-xs text-zinc-500">
          Example: Indoor, Home Decor
        </p>
      </div>
      <div className="flex items-center">
        <input
          id="inStock"
          type="checkbox"
          checked={inStock}
          onChange={(e) => setInStock(e.target.checked)}
          className="h-4 w-4 text-emerald-600 border-gray-300 rounded"
        />
        <label htmlFor="inStock" className="ml-2 block text-sm text-gray-900">
          In Stock
        </label>
      </div>
      {error && (
        <p className="text-red-600 bg-red-50 border border-red-200 px-3 py-2 rounded-md">
          {error}
        </p>
      )}
      {success && (
        <p className="text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-md">
          {success}
        </p>
      )}
      <button
        type="submit"
        disabled={submitting}
        className="w-full py-2 px-4 rounded-md shadow-sm text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-300 disabled:bg-gray-400"
      >
        {submitting ? "Adding..." : "Add Plant"}
      </button>
    </form>
  );
};

export default AddPlantForm;
