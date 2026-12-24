"use client";

import { useState, type ChangeEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, ImageIcon, Loader2, Trash2, Upload } from "lucide-react";
import { ServiceForm } from "@/components/services/service-form";
import { useService } from "@/hooks/use-services";
import {
  useRemoveServiceImage,
  useUpdateService,
  useUploadServiceImage,
} from "@/hooks/use-provider";
import type { ServiceFormValues } from "@/lib/validations/service";

export default function EditProviderServicePage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const serviceId = params?.id ?? "";

  const { data, isLoading, isError, error } = useService(serviceId);
  const updateService = useUpdateService();
  const uploadImage = useUploadServiceImage();
  const removeImage = useRemoveServiceImage();
  const [imageError, setImageError] = useState<string | null>(null);

  const service = data?.data?.service;

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    setImageError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setImageError("Only JPEG, PNG, and WebP images are allowed.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setImageError("Image must be 5 MB or smaller.");
      return;
    }
    uploadImage.mutate({ id: serviceId, file });
  };

  const handleSubmit = (values: ServiceFormValues) => {
    updateService.mutate(
      { id: serviceId, values },
      {
        onSuccess: () => {
          router.push("/dashboard/provider/services");
        },
      }
    );
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  if (isError || !service) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <Link
          href="/dashboard/provider/services"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back to services
        </Link>
        <div className="mt-6 rounded-lg border border-destructive/30 bg-destructive/5 p-6 text-center text-sm text-destructive">
          {error instanceof Error ? error.message : "Service not found."}
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/dashboard/provider/services"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Back to services
      </Link>

      <div className="mt-6 rounded-lg border bg-card p-6 shadow-sm sm:p-8">
        <h1 className="mb-6 text-2xl font-bold text-card-foreground">
          Edit Service
        </h1>
        <ServiceForm
          defaultValues={{
            title: service.title,
            description: service.description,
            category: service.category,
            price: Number(service.price),
            durationMinutes: service.durationMinutes,
          }}
          onSubmit={handleSubmit}
          isPending={updateService.isPending}
          error={updateService.error}
          submitLabel="Save Changes"
        />

        <div className="mt-8 border-t pt-6">
          <h2 className="text-base font-semibold text-foreground">
            Service Image
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            JPEG, PNG, or WebP up to 5 MB.
          </p>

          {(imageError || uploadImage.error || removeImage.error) && (
            <div className="mt-3 rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
              {imageError ||
                (uploadImage.error instanceof Error
                  ? uploadImage.error.message
                  : removeImage.error instanceof Error
                    ? removeImage.error.message
                    : "Image action failed.")}
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-4">
            <div className="relative h-28 w-44 overflow-hidden rounded-md border bg-muted">
              {service.imageUrl ? (
                <Image
                  src={service.imageUrl}
                  alt={service.title}
                  fill
                  sizes="176px"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-muted-foreground/50">
                  <ImageIcon className="h-6 w-6" />
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              <label className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-md border px-3 text-xs font-medium hover:bg-secondary">
                {uploadImage.isPending ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Upload className="h-3.5 w-3.5" />
                )}
                {service.imageUrl ? "Replace Image" : "Upload Image"}
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleImageChange}
                  disabled={uploadImage.isPending}
                  className="hidden"
                />
              </label>

              {service.imageUrl && (
                <button
                  type="button"
                  disabled={removeImage.isPending}
                  onClick={() => removeImage.mutate(serviceId)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-md border border-destructive/40 px-3 text-xs font-medium text-destructive hover:bg-destructive/10 disabled:opacity-50"
                >
                  {removeImage.isPending ? (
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
      </div>
    </main>
  );
}
