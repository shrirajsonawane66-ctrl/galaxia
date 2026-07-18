import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, college, ticket } = body;

    if (!name || !email || !phone || !college || !ticket) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      );
    }

    const validTickets = ["general", "vip", "vvip"];
    if (!validTickets.includes(ticket)) {
      return NextResponse.json(
        { error: "Invalid ticket type" },
        { status: 400 }
      );
    }

    const prices: Record<string, string> = {
      general: "₹999",
      vip: "₹2,499",
      vvip: "₹4,999",
    };

    console.log("New registration:", { name, email, phone, college, ticket, price: prices[ticket] });

    return NextResponse.json(
      {
        success: true,
        message: "Registration successful",
        data: { name, email, ticket, price: prices[ticket] },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}
