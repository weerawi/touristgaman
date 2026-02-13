import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import ContactInfo from "@/models/ContactInfo";

export async function GET() {
  try {
    await dbConnect();
    const contact = await ContactInfo.findOne().lean();
    return NextResponse.json({ success: true, data: contact });
  } catch (error) {
    console.error("GET contact error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    await dbConnect();

    const contact = await ContactInfo.findOneAndUpdate(
      {},
      { $set: body },
      { new: true, upsert: true, runValidators: true }
    );

    return NextResponse.json({ success: true, data: contact });
  } catch (error) {
    console.error("PUT contact error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
