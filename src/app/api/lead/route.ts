import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const {
      surfaces,
      condition,
      lastCleaned,
      homeowner,
      timeline,
      size,
      budget,
      firstName,
      phone,
      zip,
    } = data;

    if (!firstName || !phone || !zip) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const timestamp = new Date().toLocaleString("en-US", {
      timeZone: "America/Los_Angeles",
    });

    const surfacesList = Array.isArray(surfaces)
      ? surfaces.join(", ")
      : surfaces;

    const leadBrief = `NEW LEAD — Pressure Washing
========================
Name: ${firstName}
Phone: ${phone}
Zip: ${zip}
Surfaces: ${surfacesList}
Condition: ${condition}
Last cleaned: ${lastCleaned}
Homeowner: ${homeowner}
Timeline: ${timeline}
Size: ${size}
Budget: ${budget}
Submitted: ${timestamp}`;

    const leadEmail = process.env.LEAD_EMAIL || "delivered@resend.dev";

    // Send lead brief to business owner
    const resend = new Resend(process.env.RESEND_API_KEY);
    await resend.emails.send({
      from: "CleanSlate <onboarding@resend.dev>",
      to: [leadEmail],
      subject: `New Lead — ${firstName} in ${zip} — Pressure Washing`,
      text: leadBrief,
    });

    // Send confirmation to customer (if we had their email — for now just log)
    console.log(`Lead submitted: ${firstName} — ${phone} — ${zip}`);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Lead submission error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
