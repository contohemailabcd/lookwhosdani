import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

// Interface untuk update data gallery
interface GalleryUpdateData {
  title?: string | null;
  caption?: string | null;
  url?: string;
  category?: string | null;
  sort_order?: number;
  active?: boolean;
}

// GET - Mengambil satu item gallery berdasarkan id
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    const { data, error } = await supabase
      .from("gallery")
      .select("*")
      .eq("id", id)
      .single();

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json(
        {
          success: false,
          message: "Data galeri tidak ditemukan",
        },
        { status: 404 }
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
    console.error("Error fetching gallery item:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Gagal mengambil data galeri",
      },
      { status: 500 }
    );
  }
}

// PUT - Update item gallery berdasarkan id
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const body = await request.json();
    const { title, caption, url, category, sort_order, active } = body;

    // Buat object update hanya untuk field yang dikirim
    const updateData: GalleryUpdateData = {};
    if (title !== undefined) updateData.title = title;
    if (caption !== undefined) updateData.caption = caption;
    if (url !== undefined) updateData.url = url;
    if (category !== undefined) updateData.category = category;
    if (sort_order !== undefined) updateData.sort_order = sort_order;
    if (active !== undefined) updateData.active = active;

    // Validasi: pastikan ada data yang akan diupdate
    if (Object.keys(updateData).length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Tidak ada data yang akan diperbarui",
        },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from("gallery")
      .update(updateData)
      .eq("id", id)
      .select()
      .single();

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json(
        {
          success: false,
          message: "Gagal memperbarui data galeri",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Data galeri berhasil diperbarui",
        data: data,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error updating gallery item:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Gagal memperbarui data galeri",
      },
      { status: 500 }
    );
  }
}

// DELETE - Hapus item gallery berdasarkan id
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    const { error } = await supabase.from("gallery").delete().eq("id", id);

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json(
        {
          success: false,
          message: "Gagal menghapus data galeri",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Data galeri berhasil dihapus",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error deleting gallery item:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Gagal menghapus data galeri",
      },
      { status: 500 }
    );
  }
}
