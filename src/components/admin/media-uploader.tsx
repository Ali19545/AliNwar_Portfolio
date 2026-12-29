import { useState, type ChangeEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { deleteCmsImageByUrl, uploadCmsImage } from "@/lib/admin-cms-api";

export function MediaUploader({
  label,
  folder,
  value,
  onChange,
  helperText,
}: {
  label: string;
  folder: string;
  value: string;
  onChange: (nextUrl: string) => void;
  helperText?: string;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFileSelect(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setError(null);
    setUploading(true);
    try {
      const uploadedUrl = await uploadCmsImage(file, folder);
      if (value) {
        void deleteCmsImageByUrl(value);
      }
      onChange(uploadedUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Image upload failed.");
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  async function handleRemove() {
    if (!value) return;
    setError(null);
    await deleteCmsImageByUrl(value);
    onChange("");
  }

  return (
    <div className="space-y-3 border border-border bg-secondary/20 p-4">
      <div className="flex items-center justify-between gap-2">
        <Label className="eyebrow text-muted-foreground">{label}</Label>
        {value && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-7 px-2 text-xs text-destructive"
            onClick={() => void handleRemove()}
          >
            Remove
          </Button>
        )}
      </div>

      {value && (
        <div className="overflow-hidden border border-border bg-background">
          <img src={value} alt={label} className="max-h-48 w-full object-contain" />
        </div>
      )}

      <div className="space-y-2">
        <Input
          type="file"
          accept="image/webp,image/png,image/jpeg,image/svg+xml,image/avif"
          disabled={uploading}
          onChange={(e) => void handleFileSelect(e)}
          className="cursor-pointer text-xs"
        />
        <Input
          type="url"
          placeholder="Or paste image URL (https://...)"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-9 text-xs"
        />
      </div>

      {uploading && <p className="text-xs text-muted-foreground">Uploading image to storage...</p>}
      {helperText && !error && <p className="text-[11px] text-muted-foreground">{helperText}</p>}
      {error && (
        <p role="alert" className="text-xs font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
