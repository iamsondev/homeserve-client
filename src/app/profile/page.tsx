"use client";

import { useState, type ChangeEvent } from "react";
import Image from "next/image";
import { Loader2, Trash2, Upload, User } from "lucide-react";
import { AuthGuard } from "@/components/auth/auth-guard";
import {
  useCurrentUser,
  useRemoveAvatar,
  useUploadAvatar,
} from "@/hooks/use-auth";

function ProfileContent() {
  const { data: user } = useCurrentUser();
  const uploadAvatar = useUploadAvatar();
  const removeAvatar = useRemoveAvatar();
  const [fileError, setFileError] = useState<string | null>(null);

  if (!user) return null;

  const canManageAvatar =
    user.role === "CUSTOMER" || user.role === "SERVICE_PROVIDER";

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFileError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setFileError("Only JPEG, PNG, and WebP images are allowed.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setFileError("Avatar must be 5 MB or smaller.");
      return;
    }
    uploadAvatar.mutate(file);
  };

  const activeError = fileError || uploadAvatar.error || removeAvatar.error;

  return (
    <main className="mx-auto max-w-2xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-lg border bg-card p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold text-card-foreground">My Profile</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {user.name} • {user.email} ({user.role})
        </p>

        {canManageAvatar && (
          <div className="mt-6 border-t pt-6">
            <h2 className="text-base font-semibold text-foreground">
              Profile Avatar
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              JPEG, PNG, or WebP up to 5 MB.
            </p>

            {activeError && (
              <div className="mt-3 rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
                {typeof activeError === "string"
                  ? activeError
                  : activeError instanceof Error
                    ? activeError.message
                    : "Avatar update failed."}
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-5">
              <div className="relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border bg-muted">
                {user.avatarUrl ? (
                  <Image
                    src={user.avatarUrl}
                    alt={user.name}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                ) : (
                  <User className="h-8 w-8 text-muted-foreground" />
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                <label className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-md border px-3 text-xs font-medium hover:bg-secondary">
                  {uploadAvatar.isPending ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Upload className="h-3.5 w-3.5" />
                  )}
                  {user.avatarUrl ? "Replace Avatar" : "Upload Avatar"}
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleFileChange}
                    disabled={uploadAvatar.isPending}
                    className="hidden"
                  />
                </label>

                {user.avatarUrl && (
                  <button
                    type="button"
                    disabled={removeAvatar.isPending}
                    onClick={() => removeAvatar.mutate()}
                    className="inline-flex h-9 items-center gap-1.5 rounded-md border border-destructive/40 px-3 text-xs font-medium text-destructive hover:bg-destructive/10 disabled:opacity-50"
                  >
                    {removeAvatar.isPending ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Trash2 className="h-3.5 w-3.5" />
                    )}
                    Remove
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export default function ProfilePage() {
  return (
    <AuthGuard>
      <ProfileContent />
    </AuthGuard>
  );
}
