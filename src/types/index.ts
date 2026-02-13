// ===== Vehicle Types =====
export type VehicleCategory = "suv" | "van" | "4x4" | "sedan" | "economy" | "wedding" | "luxury";
export type CustomerType = "local" | "tourist" | "both";
export type ServiceType = "self-drive" | "with-driver" | "with-guide" | "driver-and-guide";
export type TransmissionType = "automatic" | "manual";
export type FuelType = "petrol" | "diesel" | "hybrid" | "electric";

export interface IVehicle {
  _id?: string;
  name: string;
  category: VehicleCategory;
  customerType: CustomerType;
  seats: number;
  transmission: TransmissionType;
  fuelType: FuelType;
  features: string[];
  pricePerDay: number;
  images: string[];
  description: string;
  available: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

// ===== Inquiry Types =====
export interface IInquiry {
  _id?: string;
  name: string;
  email: string;
  phone?: string;
  travelDateFrom: string;
  travelDateTo: string;
  vehicleCategory: VehicleCategory;
  serviceType: ServiceType;
  customerType: "local" | "tourist";
  pickupLocation: string;
  dropoffLocation?: string;
  passengers?: number;
  message?: string;
  status: "new" | "contacted" | "confirmed" | "completed" | "cancelled";
  createdAt?: Date;
  updatedAt?: Date;
}

// ===== Gallery Types =====
export interface IGalleryItem {
  _id?: string;
  url: string;
  caption: string;
  destination?: string;
  type: "photo" | "video";
  featured: boolean;
  order: number;
  createdAt?: Date;
}

// ===== Contact Info Types =====
export interface IContactInfo {
  _id?: string;
  phone: string;
  email: string;
  address: string;
  bankName?: string;
  bankBranch?: string;
  accountName?: string;
  accountNumber?: string;
  facebookUrl?: string;
  instagramUrl?: string;
  whatsappNumber?: string;
  googleMapsLat?: number;
  googleMapsLng?: number;
}

// ===== Destination Types =====
export interface IDestination {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  image: string;
  images: string[];
  highlights: string[];
  bestTimeToVisit: string;
  distanceFromColombo: string;
  suggestedDuration: string;
  suggestedVehicles: VehicleCategory[];
  region: "cultural-triangle" | "hill-country" | "southern-coast" | "east-coast" | "west-coast" | "north";
  coordinates: { lat: number; lng: number };
  featured: boolean;
}

// ===== API Response Types =====
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// ===== Navigation =====
export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}
