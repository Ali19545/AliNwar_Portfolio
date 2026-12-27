import type { PortfolioImage } from "@/types/media";
import { cn } from "@/lib/utils";

export function ImageFrame({
  image,
  label,
  ratio = "portrait",
  priority = false,
  className,
}: {
  image?: PortfolioImage;
  label: string;
  ratio?: "portrait" | "landscape" | "square";
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("image-frame", `image-frame-${ratio}`, className)}>
      {image ? (
        <img
          src={image.url}
          alt={image.alt}
          width={image.width ?? 1200}
          height={image.height ?? 1500}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          className="h-full w-full object-contain"
        />
      ) : (
        <div className="image-placeholder">
          <span className="placeholder-cross" aria-hidden="true" />
          <span className="eyebrow">{label}</span>
          <span className="mt-2 text-xs opacity-70">Client asset to be added</span>
        </div>
      )}
    </div>
  );
}
