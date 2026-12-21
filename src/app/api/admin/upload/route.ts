import fs from "fs";
import path from "path";
import { put } from "@vercel/blob";
import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const files = formData.getAll("files") as File[];
    if (!files || files.length === 0) {
      return NextResponse.json({ error: "No files uploaded." }, { status: 400 });
    }

    const uploaded: { src: string; width: number; height: number }[] = [];
    const useBlob = Boolean(process.env.BLOB_READ_WRITE_TOKEN);

    for (const file of files) {
      if (!file.type.startsWith("image/")) continue;
      const safeName = file.name
        .toLowerCase()
        .replace(/[^a-z0-9.\-_]+/g, "-");
      const filename = `${Date.now()}-${safeName}`;

      if (useBlob) {
        const blob = await put(`projects/${filename}`, file, {
          access: "public",
        });
        uploaded.push({
          src: blob.url,
          width: 1600,
          height: 1000,
        });
      } else {
        const uploadDir = path.join(process.cwd(), "public", "uploads");
        if (!fs.existsSync(uploadDir)) {
          fs.mkdirSync(uploadDir, { recursive: true });
        }
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);
        const targetPath = path.join(uploadDir, filename);
        fs.writeFileSync(targetPath, buffer);
        uploaded.push({
          src: `/uploads/${filename}`,
          width: 1600,
          height: 1000,
        });
      }
    }

    return NextResponse.json({ uploaded });
  } catch {
    return NextResponse.json(
      { error: "Failed to upload files." },
      { status: 500 }
    );
  }
}
