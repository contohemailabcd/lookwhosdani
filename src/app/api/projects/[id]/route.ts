import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

// Type definition untuk context dengan Promise
type Context = {
  params: Promise<{
    id: string;
  }>;
};

interface ProjectUpdateData {
  title?: string;
  description?: string;
  tech_stack?: string[];
  image_url?: string;
  github_url?: string;
  demo_url?: string;
  is_featured?: boolean;
  status?: string;
  updated_at?: string;
}

/**
 * GET /api/projects/[id]
 */
export async function GET(request: NextRequest, context: Context) {
  try {
    const { id } = await context.params;

    if (!id) {
      return NextResponse.json(
        { error: "Project ID is required" },
        { status: 400 }
      );
    }

    const { data: project, error } = await supabase
      .from("projects")
      .select("*")
      .eq("id", id)
      .single();

    if (error || !project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      data: project,
    });
  } catch (error) {
    console.error("Error fetching project:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/projects/[id]
 */
export async function PUT(request: NextRequest, context: Context) {
  console.log("PUT request received"); // Debug log
  console.log("Context:", context);
  try {
    const { id } = await context.params;

    if (!id) {
      return NextResponse.json(
        { error: "Project ID is required" },
        { status: 400 }
      );
    }

    const body = await request.json();
    const {
      title,
      description,
      tech_stack,
      image_url,
      github_url,
      demo_url,
      is_featured,
      status,
    } = body;

    // Validate at least one field is provided
    if (
      !title &&
      !description &&
      !tech_stack &&
      !image_url &&
      !github_url &&
      !demo_url &&
      is_featured === undefined &&
      !status
    ) {
      return NextResponse.json(
        { error: "At least one field must be provided for update" },
        { status: 400 }
      );
    }

    // Check if project exists
    const { data: existingProject, error: fetchError } = await supabase
      .from("projects")
      .select("id")
      .eq("id", id)
      .single();

    if (fetchError || !existingProject) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    // Prepare update data
    const updateData: ProjectUpdateData = {
      updated_at: new Date().toISOString(),
    };

    if (title !== undefined) updateData.title = title;
    if (description !== undefined) updateData.description = description;
    if (tech_stack !== undefined) updateData.tech_stack = tech_stack;
    if (image_url !== undefined) updateData.image_url = image_url;
    if (github_url !== undefined) updateData.github_url = github_url;
    if (demo_url !== undefined) updateData.demo_url = demo_url;
    if (is_featured !== undefined) updateData.is_featured = is_featured;
    if (status !== undefined) updateData.status = status;

    // Update project
    const { data: updatedProject, error: updateError } = await supabase
      .from("projects")
      .update(updateData)
      .eq("id", id)
      .select()
      .single();

    if (updateError) {
      console.error("Error updating project:", updateError);
      return NextResponse.json(
        { error: "Failed to update project" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Project updated successfully",
      data: updatedProject,
    });
  } catch (error) {
    console.error("Error updating project:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/projects/[id]
 */
export async function DELETE(request: NextRequest, context: Context) {
  try {
    const { id } = await context.params;

    if (!id) {
      return NextResponse.json(
        { error: "Project ID is required" },
        { status: 400 }
      );
    }

    // Check if project exists
    const { data: existingProject, error: fetchError } = await supabase
      .from("projects")
      .select("id, title")
      .eq("id", id)
      .single();

    if (fetchError || !existingProject) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    // Delete project
    const { error: deleteError } = await supabase
      .from("projects")
      .delete()
      .eq("id", id);

    if (deleteError) {
      console.error("Error deleting project:", deleteError);
      return NextResponse.json(
        { error: "Failed to delete project" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Project deleted successfully",
      data: {
        id,
        title: existingProject.title,
      },
    });
  } catch (error) {
    console.error("Error deleting project:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
