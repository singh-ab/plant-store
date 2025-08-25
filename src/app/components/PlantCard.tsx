"use client";

import { IPlant } from "@/lib/models/plant.model";

interface PlantCardProps {
  plant: IPlant;
}

const PlantCard: React.FC<PlantCardProps> = ({ plant }) => {
  return (
    <div className="group rounded-2xl border border-zinc-200 bg-white/70 backdrop-blur-sm p-4 shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all">
      <div className="relative w-full aspect-[4/3] overflow-hidden rounded-xl mb-4">
        {plant.imageUrl ? (
          <img
            src={plant.imageUrl}
            alt={plant.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-zinc-100 to-zinc-200 flex items-center justify-center">
            <span className="text-zinc-500">No Image</span>
          </div>
        )}
      </div>
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-lg font-semibold text-zinc-900 line-clamp-1">
          {plant.name}
        </h2>
        <span className="shrink-0 rounded-full bg-emerald-50 text-emerald-700 text-xs font-medium px-2 py-1 border border-emerald-200">
          {plant.inStock ? "In Stock" : "Out"}
        </span>
      </div>
      <p className="mt-1 text-xl font-bold text-zinc-900">₹{plant.price}</p>
      <div className="flex flex-wrap gap-2 mt-3">
        {plant.categories.map((category) => (
          <span
            key={category}
            className="rounded-full border border-zinc-200 bg-zinc-50 text-zinc-700 px-2.5 py-1 text-xs"
          >
            {category}
          </span>
        ))}
      </div>
    </div>
  );
};

export default PlantCard;
