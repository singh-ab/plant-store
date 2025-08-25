import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Plant from "@/lib/models/plant.model";

export async function GET(request: Request) {
  await dbConnect();

  try {
    const { searchParams } = new URL(request.url);
    const searchQuery = searchParams.get("search");
    const category = searchParams.get("category");
    const pageParam = parseInt(searchParams.get("page") || "1", 10);
    const limitParam = parseInt(searchParams.get("limit") || "12", 10);
    const sortParam = (searchParams.get("sort") || "newest").toLowerCase();
    const inStockParam = searchParams.get("inStock");

    const page = Number.isFinite(pageParam) && pageParam > 0 ? pageParam : 1;
    const limit =
      Number.isFinite(limitParam) && limitParam > 0 && limitParam <= 100
        ? limitParam
        : 12;

    const and: any[] = [];
    if (searchQuery) {
      and.push({
        $or: [
          { name: { $regex: searchQuery, $options: "i" } },
          { categories: { $regex: searchQuery, $options: "i" } },
        ],
      });
    }
    if (category) {
      // exact category match but case-insensitive
      and.push({ categories: { $regex: `^${category}$`, $options: "i" } });
    }
    if (inStockParam === "true") {
      and.push({ inStock: true });
    }

    const mongoQuery = and.length ? { $and: and } : {};

    // map sort param to mongoose sort object
    const sort: any = (() => {
      switch (sortParam) {
        case "price_asc":
          return { price: 1 };
        case "price_desc":
          return { price: -1 };
        case "name_asc":
          return { name: 1 };
        case "name_desc":
          return { name: -1 };
        case "oldest":
          return { _id: 1 };
        case "newest":
        default:
          return { _id: -1 };
      }
    })();

    const total = await Plant.countDocuments(mongoQuery);
    const plants = await Plant.find(mongoQuery)
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(limit);

    const totalPages = Math.max(1, Math.ceil(total / limit));
    return NextResponse.json({
      data: plants,
      page,
      limit,
      total,
      totalPages,
      hasPrev: page > 1,
      hasNext: page < totalPages,
      sort: sortParam,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch plants" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  await dbConnect();

  try {
    const body = await request.json();
    if (!body?.name || typeof body.name !== "string") {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }
    if (
      body?.price === undefined ||
      Number.isNaN(Number(body.price)) ||
      Number(body.price) < 0
    ) {
      return NextResponse.json(
        { error: "Valid price is required" },
        { status: 400 }
      );
    }
    if (!Array.isArray(body?.categories) || body.categories.length === 0) {
      return NextResponse.json(
        { error: "At least one category is required" },
        { status: 400 }
      );
    }
    const newPlant = new Plant(body);
    await newPlant.save();
    return NextResponse.json(
      { message: "Plant added successfully", plant: newPlant },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json({ error: "Failed to add plant" }, { status: 500 });
  }
}
