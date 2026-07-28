interface SectionHeadingProps {
  overline?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  overline,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const alignClass =
    align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex max-w-3xl flex-col gap-5 ${alignClass}`}>
      {overline && (
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-accent-light">
          {overline}
        </span>
      )}
      <div className={`accent-line ${align === "center" ? "mx-auto" : ""}`} />
      <h2 className="font-display text-3xl font-light leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[3rem]">
        {title}
      </h2>
      {description && (
        <p className="prose-width text-base leading-[1.75] text-white/65 sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
