"use client";

import React, { useState } from "react";
import { Upload } from "lucide-react";

interface ImageUploadFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  defaultPreview?: string;
}

export function ImageUploadField({
  label,
  value,
  onChange,
  defaultPreview = "/images/avatar-default.svg",
}: ImageUploadFieldProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError("");
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Upload failed.");
      } else if (data.url) {
        onChange(data.url);
      }
    } catch {
      setError("Failed to upload image.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-bold text-black">{label}</label>

      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <img
          src={value || defaultPreview}
          alt="Preview"
          className="w-24 h-20 rounded-2xl object-cover border border-neutral-200 bg-neutral-100 shrink-0"
        />

        <div className="flex-1 w-full space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F2F1EC] hover:bg-neutral-200 text-black text-xs sm:text-sm font-bold cursor-pointer transition-colors">
              <Upload className="w-4 h-4 text-[#00AA6C]" />
              {uploading ? "Uploading..." : "Upload Photo"}
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml"
                onChange={handleFileChange}
                className="hidden"
                disabled={uploading}
              />
            </label>
            <span className="text-xs text-neutral-500">
              PNG, JPG, WEBP up to 5MB
            </span>
          </div>

          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Or paste an image URL / path"
            className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 text-sm focus:ring-2 focus:ring-[#00AA6C] outline-none"
          />
          {error && <p className="text-xs text-rose-600">{error}</p>}
        </div>
      </div>
    </div>
  );
}
