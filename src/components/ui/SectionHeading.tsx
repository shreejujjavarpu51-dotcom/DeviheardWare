import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
  as?: "h1" | "h2";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "dark",
  className,
  as: Tag = "h2",
}: Props) {
  return (
    <Reveal
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      {eyebrow && <p className={cn("eyebrow", tone === "light" && "text-white/90 before:bg-brand-red")}>{eyebrow}</p>}
      <Tag
        className={cn(
          "mt-4 text-3xl font-extrabold leading-[1.15] sm:text-4xl lg:text-[2.75rem]",
          tone === "light" ? "text-white" : "text-navy",
        )}
      >
        {title}
      </Tag>
      {description && (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed sm:text-lg",
            tone === "light" ? "text-white/75" : "text-slate-text",
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
