import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// GET - Mengambil semua data galeri
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");

    let query = supabase.from("gallery").select("*").eq("active", true);

    // Filter berdasarkan kategori jika ada
    if (category) {
      query = query.eq("category", category);
    }

    // Urutkan berdasarkan sort_order (asc) dan uploaded_at (desc)
    query = query
      .order("sort_order", { ascending: true })
      .order("uploaded_at", { ascending: false });

    const { data, error } = await query;

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json(
        {
          success: false,
          message: "Gagal mengambil data galeri",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Data galeri berhasil diambil",
        data: data,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching gallery:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Gagal mengambil data galeri",
      },
      { status: 500 }
    );
  }
}

// POST - Menambahkan data galeri baru (admin only)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { url, caption, title, category, sort_order } = body;

    // Validasi input
    if (!url) {
      return NextResponse.json(
        {
          success: false,
          message: "URL gambar wajib diisi",
        },
        { status: 400 }
      );
    }

    // Insert data galeri baru
    const { data, error } = await supabase
      .from("gallery")
      .insert([
        {
          url,
          caption: caption || null,
          title: title || null,
          category: category || null,
          sort_order: sort_order || 0,
          active: true,
        },
      ])
      .select()
      .single();

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json(
        {
          success: false,
          message: "Gagal menambahkan data galeri",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Data galeri berhasil ditambahkan",
        data: data,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating gallery:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Gagal menambahkan data galeri",
      },
      { status: 500 }
    );
  }
}
