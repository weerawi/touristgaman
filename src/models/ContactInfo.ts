import mongoose, { Schema, type Model } from "mongoose";
import type { IContactInfo } from "@/types";

const ContactInfoSchema = new Schema<IContactInfo>(
  {
    phone: { type: String, required: true },
    email: { type: String, required: true },
    address: { type: String, required: true },
    bankName: { type: String },
    bankBranch: { type: String },
    accountName: { type: String },
    accountNumber: { type: String },
    facebookUrl: { type: String },
    instagramUrl: { type: String },
    whatsappNumber: { type: String },
    googleMapsLat: { type: Number },
    googleMapsLng: { type: Number },
  },
  { timestamps: true }
);

const ContactInfo: Model<IContactInfo> =
  mongoose.models.ContactInfo ||
  mongoose.model<IContactInfo>("ContactInfo", ContactInfoSchema);

export default ContactInfo;
