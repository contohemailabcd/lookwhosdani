// File: app/api/visitors/[visitorId]/route.ts

import { supabase } from "@/lib/supabase-client";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  request: NextRequest,
  { params }: { params: { visitorId: string } }
) {
  try {
    const { visitorId } = params;

    const { data: visitor, error } = await supabase
      .from("visitors")
      .select("*")
      .eq("fingerprint", visitorId)
      .single();

    if (error?.code === "PGRST116") {
      return NextResponse.json({ error: "Visitor not found" }, { status: 404 });
    }

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      data: visitor,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { visitorId: string } }
) {
  try {
    const { visitorId } = params;

    const { error } = await supabase
      .from("visitors")
      .delete()
      .or(`id.eq.${visitorId},fingerprint.eq.${visitorId}`);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      message: "Visitor deleted successfully",
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
