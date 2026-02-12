import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation/contact-schema";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }

    // Silently accept honeypot submissions without processing
    if (parsed.data.company) {
      return NextResponse.json({ success: true }, { status: 200 });
    }

    // Simulate message send (replace with Resend/email service)
    console.log("Contact message:", parsed.data);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
