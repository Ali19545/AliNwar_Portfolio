import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Container({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("page-container", className)} {...props} />;
}

export function Section({
  children,
  tone = "light",
  className,
  ...props
}: HTMLAttributes<HTMLElement> & { tone?: "light" | "soft" | "dark" }) {
  return (
    <section
      className={cn(
        "section-space",
        tone === "dark"
          ? "dark bg-background text-foreground"
          : tone === "soft"
            ? "bg-secondary"
            : "bg-background",
        className,
      )}
      {...props}
    >
      {children}
    </section>
  );
}
export function SectionHeading({
  number,
  title,
  description,
}: {
  number?: string;
  title: string;
  description?: ReactNode;
}) {
  return (
    <div className="section-heading">
      {number ? (
        <p className="eyebrow text-muted-foreground">{number} /</p>
      ) : (
        <div aria-hidden="true" />
      )}
      <div>
        <h2 className="heading-section">{title}</h2>
        {description && (
          <p className="mt-4 max-w-xl text-base leading-8 text-muted-foreground">{description}</p>
        )}
      </div>
    </div>
  );
}

// export function SectionHeading({
//   number,
//   title,
//   description,
// }: {
//   number: string;
//   title: string;
//   description?: ReactNode;
// }) {
//   return (
//     <div className="section-heading">
//       <p className="eyebrow text-muted-foreground">{number} /</p>
//       <div>
//         <h2 className="heading-section">{title}</h2>
//         {description && (
//           <p className="mt-5 max-w-lg leading-relaxed text-muted-foreground">{description}</p>
//         )}
//       </div>
//     </div>
//   );
// }
