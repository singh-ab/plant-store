import mongoose, { Schema, Document } from "mongoose";

export interface IPlant extends Document {
  _id: string;
  name: string;
  price: number;
  categories: string[];
  inStock: boolean;
  imageUrl?: string;
}

const PlantSchema: Schema = new Schema({
  name: { type: String, required: true, trim: true },
  price: { type: Number, required: true },
  categories: [{ type: String, required: true, trim: true }],
  inStock: { type: Boolean, default: true },
  imageUrl: { type: String },
});

export default mongoose.models.Plant ||
  mongoose.model<IPlant>("Plant", PlantSchema);
