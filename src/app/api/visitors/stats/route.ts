// File: app/api/visitors/stats/route.ts

import { supabase } from "@/lib/supabase-client";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const { data: allVisitors, error: allError } = await supabase
      .from("visitors")
      .select("*");

    if (allError) {
      return NextResponse.json({ error: allError.message }, { status: 500 });
    }

    const totalVisitors = allVisitors?.length || 0;
    const uniqueFingerprints = new Set(
      allVisitors?.map((v) => v.fingerprint) || []
    ).size;
    const repeatVisitors = totalVisitors - uniqueFingerprints;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todayVisitors =
      allVisitors?.filter((v) => {
        const lastVisit = new Date(v.last_visit);
        return lastVisit >= today;
      }).length || 0;

    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    weekAgo.setHours(0, 0, 0, 0);

    const weekVisitors =
      allVisitors?.filter((v) => {
        const lastVisit = new Date(v.last_visit);
        return lastVisit >= weekAgo;
      }).length || 0;

    const monthAgo = new Date();
    monthAgo.setDate(monthAgo.getDate() - 30);
    monthAgo.setHours(0, 0, 0, 0);

    const monthVisitors =
      allVisitors?.filter((v) => {
        const lastVisit = new Date(v.last_visit);
        return lastVisit >= monthAgo;
      }).length || 0;

    return NextResponse.json({
      success: true,
      data: {
        totalVisitors,
        uniqueVisitors: uniqueFingerprints,
        repeatVisitors,
        todayVisitors,
        weekVisitors,
        monthVisitors,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
