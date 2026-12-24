"use client";

import { useEffect, useState, type ChangeEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowLeft, ImageIcon, Trash2, Upload } from "lucide-react";
import { ServiceForm } from "@/components/services/service-form";
import {
  useCreateService,
  useUploadServiceImage,
} from "@/hooks/use-provider";
import type { ServiceFormValues } from "@/lib/validations/service";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE_BYTES = 5 * 1024 * 1024;

export default function NewProviderServicePage() {
  const router = useRouter();
  const createService = useCreateService();
  const uploadImage = useUploadServiceImage();

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);
  const [createdServiceId, setCreatedServiceId] = useState<string | null>(null);
  const [createdServiceId, setCreatedServiceId] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    setImageError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      setImageError("Only JPEG, PNG, and WebP images are allowed.");
      return;
    }
    if (file.size > MAX_SIZE_BYTES) {
      setImageError("Image must be 5 MB or smaller.");
      return;
    }

    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleRemoveImage = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setSelectedFile(null);
    setPreviewUrl(null);
    setImageError(null);
  };

  const handleSubmit = async (values: ServiceFormValues) => {
    let serviceId = createdServiceId;

    if (!serviceId) {
      const res = await createService.mutateAsync(values);
      serviceId = res?.data?.service?.id ?? null;
      if (serviceId) {
        setCreatedServiceId(serviceId);
      }
    }

    if (selectedFile && serviceId) {
      await uploadImage.mutateAsync({ id: serviceId, file: selectedFile });
    }

    router.push("/dashboard/provider/services");
  };

  const handleRetryImageUpload = async () => {
    if (!createdServiceId || !selectedFile || isPending) return;
    await uploadImage.mutateAsync({ id: createdServiceId, file: selectedFile });
    router.push("/dashboard/provider/services");
  };

  const handleRetryImageUpload = async () => {
    if (!createdServiceId || !selectedFile) return;
    await uploadImage.mutateAsync({ id: createdServiceId, file: selectedFile });
    router.push("/dashboard/provider/services");
  };

  const isPending = createService.isPending || uploadImage.isPending;
  const activeError = createService.error || uploadImage.error;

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
          Create New Service
        </h1>

        <div className="mb-6 rounded-lg border bg-secondary/20 p-4">
          <p className="text-sm font-medium text-foreground">
            Service Image <span className="text-xs text-muted-foreground">(optional)</span>
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            JPEG, PNG, or WebP up to 5 MB.
          </p>

          {imageError && (
            <p className="mt-2 text-xs text-destructive">{imageError}</p>
          )}

          {createdServiceId && uploadImage.isError && (
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-md border border-destructive/40 bg-destructive/5 p-3 text-xs text-destructive">
              <span>
                Service was created successfully, but image upload failed. You can retry uploading the image without creating a duplicate service.
              </span>
              {selectedFile && (
                <button
                  type="button"
                  onClick={handleRetryImageUpload}
                  disabled={isPending}
                  className="rounded-md bg-primary px-3 py-1.5 font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                >
                  {uploadImage.isPending ? "Retrying..." : "Retry Image Upload"}
                </button>
              )}
            </div>
          )}

          <div className="mt-3 flex flex-wrap items-center gap-4">
            <div className="relative h-24 w-40 overflow-hidden rounded-md border bg-muted">
              {previewUrl ? (
                <Image
                  src={previewUrl}
                  alt="Service preview"
                  fill
                  unoptimized
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-muted-foreground/50">
                  <ImageIcon className="h-6 w-6" />
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              <label className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-md border bg-background px-3 text-xs font-medium hover:bg-secondary">
                <Upload className="h-3.5 w-3.5" />
                {previewUrl ? "Replace Image" : "Select Image"}
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleFileChange}
                  disabled={isPending}
                  className="hidden"
                />
              </label>

              {previewUrl && (
                <button
                  type="button"
                  onClick={handleRemoveImage}
                  disabled={isPending}
                  className="inline-flex h-9 items-center gap-1.5 rounded-md border border-destructive/40 px-3 text-xs font-medium text-destructive hover:bg-destructive/10 disabled:opacity-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove
                </button>
              )}

              {createdServiceId && selectedFile && uploadImage.isError && (
                <button
                  type="button"
                  onClick={handleRetryImageUpload}
                  disabled={isPending}
                  className="inline-flex h-9 items-center gap-1.5 rounded-md bg-primary px-3 text-xs font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                >
                  <Upload className="h-3.5 w-3.5" />
                  Retry Image Upload
                </button>
              )}
            </div>
          </div>

          {createdServiceId && uploadImage.isError && (
            <p className="mt-3 text-xs text-destructive">
              Service was created, but image upload failed. You can retry uploading the image without creating a duplicate service.
            </p>
          )}
        </div>

        <ServiceForm
          onSubmit={handleSubmit}
          isPending={isPending}
          error={activeError}
          submitLabel={isPending ? "Creating..." : "Create Service"}
        />
      </div>
    </main>
  );
}
