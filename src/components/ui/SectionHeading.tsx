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
  const alignClass = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col gap-4 ${alignClass}`}>
      {overline && (
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-amber">
          {overline}
        </span>
      )}
      <div className={`accent-line ${align === "center" ? "mx-auto" : ""}`} />
      <h2 className="font-display text-3xl font-light leading-tight text-white sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {description && (
        <p className="max-w-2xl text-base leading-relaxed text-white/60 sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
