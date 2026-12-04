import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
  "image/svg+xml": ".svg",
};

// Keep under Vercel's 4.5MB serverless body cap
const MAX_BYTES = 4 * 1024 * 1024;

export async function POST(req: NextRequest) {
  const auth = await requireAuth();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json(
        { error: "No image file provided." },
        { status: 400 }
      );
    }

    const ext = ALLOWED_TYPES[file.type];
    if (!ext) {
      return NextResponse.json(
        { error: "Unsupported image format. Use PNG, JPG, WEBP, GIF, or SVG." },
        { status: 400 }
      );
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "Image must be 4MB or smaller." },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const filename = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}${ext}`;

    // 1. Use Vercel Blob if BLOB_READ_WRITE_TOKEN is configured
    const blobToken = process.env.BLOB_READ_WRITE_TOKEN?.trim();
    if (blobToken) {
      const blobRes = await fetch(
        `https://blob.vercel-storage.com/uploads/${filename}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${blobToken}`,
            "x-api-version": "7",
            "x-content-type": file.type,
            "x-add-random-suffix": "0",
          },
          body: buffer,
        }
      );

      if (blobRes.ok) {
        const blobData = await blobRes.json();
        if (blobData?.url) {
          return NextResponse.json({ url: blobData.url }, { status: 201 });
        }
      }
    }

    // 2. Database-backed asset fallback (serverless-safe on Vercel with zero extra keys)
    const asset = await prisma.uploadedAsset.create({
      data: {
        filename,
        mimeType: file.type,
        data: buffer,
      },
      select: { id: true },
    });

    return NextResponse.json({ url: `/api/uploads/${asset.id}` }, { status: 201 });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: "Failed to upload file." },
      { status: 500 }
    );
  }
}
