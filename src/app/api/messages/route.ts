// File: app/api/messages/route.ts

import { supabase } from "@/lib/supabase-client";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    success: true,
    message: "Messages API is working",
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, visitor_id } = body;

    if (
      !message ||
      typeof message !== "string" ||
      message.trim().length === 0
    ) {
      return NextResponse.json(
        { success: false, error: "Message is required" },
        { status: 400 }
      );
    }

    let visitor;

    if (visitor_id) {
      const { data, error } = await supabase
        .from("visitors")
        .select("*")
        .eq("id", visitor_id)
        .single();

      if (error || !data) {
        return NextResponse.json(
          { success: false, error: "Visitor ID not found" },
          { status: 404 }
        );
      }

      visitor = data;
    } else {
      const forwardedFor = request.headers.get("x-forwarded-for");
      const realIp = request.headers.get("x-real-ip");

      let ip = forwardedFor
        ? forwardedFor.split(",")[0].trim()
        : realIp || "127.0.0.1";

      if (ip === "::1" || ip === "::ffff:127.0.0.1") {
        ip = "127.0.0.1";
      }

      const { data, error: visitorError } = await supabase
        .from("visitors")
        .select("*")
        .eq("ip_address", ip)
        .single();

      if (visitorError || !data) {
        return NextResponse.json(
          {
            success: false,
            error: "Visitor not found. Please visit the homepage first.",
            ip: ip,
          },
          { status: 404 }
        );
      }

      visitor = data;
    }

    // Insert pesan - DENGAN created_at
    const { data: newMessage, error: messageError } = await supabase
      .from("messages")
      .insert({
        visitor_id: visitor.id,
        message: message.trim(),
        created_at: new Date().toISOString(), // FIX: Tambahkan ini
      })
      .select()
      .single();

    if (messageError) {
      console.error("Error inserting message:", messageError);
      return NextResponse.json(
        {
          success: false,
          error: "Failed to send message",
          details: messageError.message,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: newMessage.message,
        sender: {
          ip: visitor.ip_address,
          city: visitor.city,
          country: visitor.country,
          region: visitor.region,
          total_visits: visitor.visit_count,
          last_visit: visitor.last_visit,
          device: visitor.device,
          browser: visitor.browser,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error in POST /api/messages:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
