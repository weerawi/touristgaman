import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Inquiry from "@/models/Inquiry";
import { inquirySchema } from "@/lib/validations";
import { sendInquiryEmail } from "@/lib/email";
import { ZodError } from "zod";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate with Zod
    const validated = inquirySchema.parse(body);

    // Connect to DB
    await dbConnect();

    // Save inquiry
    const inquiry = await Inquiry.create(validated);

    // Send email notification (non-blocking)
    sendInquiryEmail({
      name: validated.name,
      email: validated.email,
      phone: validated.phone || "",
      customerType: validated.customerType,
      vehicleCategory: validated.vehicleCategory || "",
      serviceType: validated.serviceType || "",
      pickupLocation: validated.pickupLocation || "",
      dropoffLocation: validated.dropoffLocation || "",
      travelDateFrom: validated.travelDateFrom || "",
      travelDateTo: validated.travelDateTo || "",
      passengers: validated.passengers || 1,
      message: validated.message || "",
    }).catch((err: unknown) => console.error("Email send failed:", err));

    return NextResponse.json(
      { success: true, data: { id: inquiry._id }, message: "Inquiry submitted successfully" },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        {
          success: false,
          error: "Validation failed",
          details: error.issues.map((e) => ({
            field: e.path.join("."),
            message: e.message,
          })),
        },
        { status: 400 }
      );
    }

    console.error("Inquiry API error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    await dbConnect();
    const inquiries = await Inquiry.find().sort({ createdAt: -1 }).limit(50).lean();
    return NextResponse.json({ success: true, data: inquiries });
  } catch (error) {
    console.error("GET inquiries error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
