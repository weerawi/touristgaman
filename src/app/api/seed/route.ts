import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import { defaultVehicles } from "@/data/fleet-defaults";
import Vehicle from "@/models/Vehicle";

// Seed the database with default vehicles
export async function POST() {
  try {
    await dbConnect();

    const existingCount = await Vehicle.countDocuments();
    if (existingCount > 0) {
      return NextResponse.json(
        { success: false, error: "Database already has vehicles. Delete them first to re-seed." },
        { status: 400 }
      );
    }

    const vehicles = await Vehicle.insertMany(defaultVehicles);

    return NextResponse.json(
      { success: true, data: vehicles, message: `Seeded ${vehicles.length} vehicles` },
      { status: 201 }
    );
  } catch (error) {
    console.error("Seed error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
