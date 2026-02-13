import mongoose, { Schema, type Model } from "mongoose";
import type { IGalleryItem } from "@/types";

const GalleryItemSchema = new Schema<IGalleryItem>(
  {
    url: { type: String, required: true },
    caption: { type: String, required: true },
    destination: { type: String },
    type: { type: String, enum: ["photo", "video"], default: "photo" },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

GalleryItemSchema.index({ featured: 1, order: 1 });

const GalleryItem: Model<IGalleryItem> =
  mongoose.models.GalleryItem ||
  mongoose.model<IGalleryItem>("GalleryItem", GalleryItemSchema);

export default GalleryItem;
