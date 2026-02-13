import { z } from "zod";

export const inquirySchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  travelDateFrom: z.string().optional(),
  travelDateTo: z.string().optional(),
  vehicleCategory: z
    .enum(["suv", "van", "4x4", "sedan", "economy", "wedding", "luxury", ""])
    .optional(),
  serviceType: z
    .enum(["self-drive", "with-driver", "with-guide", "driver-and-guide", ""])
    .optional(),
  customerType: z.enum(["local", "tourist"]).default("tourist"),
  pickupLocation: z.string().optional(),
  dropoffLocation: z.string().optional(),
  passengers: z.number().min(1).max(50).optional(),
  message: z.string().max(1000).optional(),
});

export const vehicleSchema = z.object({
  name: z.string().min(2),
  category: z.enum(["suv", "van", "4x4", "sedan", "economy", "wedding", "luxury"]),
  customerType: z.enum(["local", "tourist", "both"]),
  seats: z.number().min(1).max(50),
  transmission: z.enum(["automatic", "manual"]),
  fuelType: z.enum(["petrol", "diesel", "hybrid", "electric"]),
  features: z.array(z.string()),
  pricePerDay: z.number().min(0),
  images: z.array(z.string()),
  description: z.string(),
  available: z.boolean().default(true),
});

export const contactInfoSchema = z.object({
  phone: z.string(),
  email: z.string().email(),
  address: z.string(),
  bankName: z.string().optional(),
  bankBranch: z.string().optional(),
  accountName: z.string().optional(),
  accountNumber: z.string().optional(),
  facebookUrl: z.string().url().optional(),
  instagramUrl: z.string().url().optional(),
  whatsappNumber: z.string().optional(),
  googleMapsLat: z.number().optional(),
  googleMapsLng: z.number().optional(),
});

export type InquiryFormData = z.infer<typeof inquirySchema>;
export type VehicleFormData = z.infer<typeof vehicleSchema>;
export type ContactInfoData = z.infer<typeof contactInfoSchema>;
