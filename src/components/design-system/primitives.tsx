import type { ReactNode } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ImageFrame } from "./image-frame";
import type { PortfolioImage } from "@/types/media";

export function StatusIndicator({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs text-muted-foreground">
      <span className="size-1.5 bg-current" aria-hidden="true" />
      {children}
    </span>
  );
}

export function ProjectVisual({
  image,
  title,
  caption,
}: {
  image?: PortfolioImage;
  title: string;
  caption: string;
}) {
  return (
    <figure>
      <ImageFrame {...(image ? { image } : {})} label="Artwork specimen" ratio="landscape" />
      <figcaption className="mt-4 flex flex-wrap justify-between gap-2 text-sm">
        <span>{title}</span>
        <span className="text-muted-foreground">{caption}</span>
      </figcaption>
    </figure>
  );
}

export function ServicePresentation({
  index,
  title,
  description,
}: {
  index: string;
  title: string;
  description: string;
}) {
  return (
    <div className="grid gap-4 border-t border-border py-7 sm:grid-cols-[3rem_1fr_1fr]">
      <span className="eyebrow text-muted-foreground">{index}</span>
      <h3 className="font-display text-2xl tracking-tight">{title}</h3>
      <p className="text-sm leading-7 text-muted-foreground">{description}</p>
    </div>
  );
}

export function FormField({
  id,
  label,
  hint,
  ...props
}: React.ComponentProps<typeof Input> & { id: string; label: string; hint?: string }) {
  return (
    <div className="grid gap-3">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} {...(hint ? { "aria-describedby": `${id}-hint` } : {})} {...props} />
      {hint && (
        <p id={`${id}-hint`} className="text-xs text-muted-foreground">
          {hint}
        </p>
      )}
    </div>
  );
}
