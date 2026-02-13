import mongoose, { Schema, type Model } from "mongoose";
import type { IInquiry } from "@/types";

const InquirySchema = new Schema<IInquiry>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String },
    travelDateFrom: { type: String, required: true },
    travelDateTo: { type: String, required: true },
    vehicleCategory: {
      type: String,
      enum: ["suv", "van", "4x4", "sedan", "economy", "wedding", "luxury"],
      required: true,
    },
    serviceType: {
      type: String,
      enum: ["self-drive", "with-driver", "with-guide", "driver-and-guide"],
      required: true,
    },
    customerType: { type: String, enum: ["local", "tourist"], required: true },
    pickupLocation: { type: String, required: true },
    dropoffLocation: { type: String },
    passengers: { type: Number, min: 1, max: 50 },
    message: { type: String, maxlength: 1000 },
    status: {
      type: String,
      enum: ["new", "contacted", "confirmed", "completed", "cancelled"],
      default: "new",
    },
  },
  { timestamps: true }
);

InquirySchema.index({ status: 1, createdAt: -1 });

const Inquiry: Model<IInquiry> =
  mongoose.models.Inquiry || mongoose.model<IInquiry>("Inquiry", InquirySchema);

export default Inquiry;
