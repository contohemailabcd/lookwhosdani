import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

interface Project {
  id?: string;
  admin_id: string;
  title: string;
  description: string;
  images_url?: string | null;
  technologies?: string[];
  demo_url?: string | null;
  github_url?: string | null;
  category?: string | null;
  is_published?: boolean;
  view_count?: number;
}

export async function GET(request: NextRequest) {
  try {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      return NextResponse.json(
        {
          success: false,
          message: "Failed to fetch projects",
          error: error.message,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true, data, count: data?.length || 0 },
      { status: 200 }
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { success: false, message: "Internal server error", error: message },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body: Project = await request.json();

    if (!body.title || !body.description || !body.admin_id) {
      return NextResponse.json(
        {
          success: false,
          message: "Missing required fields: title, description, admin_id",
        },
        { status: 400 }
      );
    }

    const projectData: Project = {
      admin_id: body.admin_id,
      title: body.title,
      description: body.description,
      images_url: body.images_url || null,
      technologies: body.technologies || [],
      demo_url: body.demo_url || null,
      github_url: body.github_url || null,
      category: body.category || null,
      is_published: body.is_published ?? true,
      view_count: 0,
    };

    const { data, error } = await supabase
      .from("projects")
      .insert([projectData])
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        {
          success: false,
          message: "Failed to create project",
          error: error.message,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true, message: "Project created successfully", data },
      { status: 201 }
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { success: false, message: "Internal server error", error: message },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body: Partial<Project> & { id: string } = await request.json();

    if (!body.id) {
      return NextResponse.json(
        { success: false, message: "Missing required field: id" },
        { status: 400 }
      );
    }

    const { id, ...updateData } = body;

    const { data, error } = await supabase
      .from("projects")
      .update(updateData)
      .eq("id", id)
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        {
          success: false,
          message: "Failed to update project",
          error: error.message,
        },
        { status: 500 }
      );
    }

    if (!data) {
      return NextResponse.json(
        { success: false, message: "Project not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, message: "Project updated successfully", data },
      { status: 200 }
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { success: false, message: "Internal server error", error: message },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const body: { id: string } = await request.json();

    if (!body.id) {
      return NextResponse.json(
        { success: false, message: "Missing required field: id" },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from("projects")
      .delete()
      .eq("id", body.id)
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        {
          success: false,
          message: "Failed to delete project",
          error: error.message,
        },
        { status: 500 }
      );
    }

    if (!data) {
      return NextResponse.json(
        { success: false, message: "Project not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, message: "Project deleted successfully", data },
      { status: 200 }
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { success: false, message: "Internal server error", error: message },
      { status: 500 }
    );
  }
}
