import mongoose, { Schema, type Model } from "mongoose";
import type { IVehicle } from "@/types";

const VehicleSchema = new Schema<IVehicle>(
  {
    name: { type: String, required: true },
    category: {
      type: String,
      enum: ["suv", "van", "4x4", "sedan", "economy", "wedding", "luxury"],
      required: true,
    },
    customerType: {
      type: String,
      enum: ["local", "tourist", "both"],
      required: true,
    },
    seats: { type: Number, required: true, min: 1, max: 50 },
    transmission: { type: String, enum: ["automatic", "manual"], required: true },
    fuelType: { type: String, enum: ["petrol", "diesel", "hybrid", "electric"], required: true },
    features: [{ type: String }],
    pricePerDay: { type: Number, required: true, min: 0 },
    images: [{ type: String }],
    description: { type: String, required: true },
    available: { type: Boolean, default: true },
  },
  { timestamps: true }
);

VehicleSchema.index({ category: 1, customerType: 1 });
VehicleSchema.index({ available: 1 });

const Vehicle: Model<IVehicle> =
  mongoose.models.Vehicle || mongoose.model<IVehicle>("Vehicle", VehicleSchema);

export default Vehicle;
