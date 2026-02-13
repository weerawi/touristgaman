import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Vehicle from "@/models/Vehicle";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const customerType = searchParams.get("type"); // tourist | local
    const available = searchParams.get("available");

    await dbConnect();

    // Build query
    const query: Record<string, unknown> = {};
    if (category) query.category = category;
    if (customerType) query.customerType = { $in: [customerType, "both"] };
    if (available === "true") query.isAvailable = true;

    const vehicles = await Vehicle.find(query).sort({ createdAt: -1 }).lean();

    return NextResponse.json({ success: true, data: vehicles });
  } catch (error) {
    console.error("GET fleet error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    await dbConnect();
    const vehicle = await Vehicle.create(body);
    return NextResponse.json(
      { success: true, data: vehicle },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST fleet error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
