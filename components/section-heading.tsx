type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description
}: SectionHeadingProps) {
  return (
    <div className="max-w-3xl space-y-4">
      <p className="display-font text-xs uppercase tracking-[0.45em] text-cyan-300/80">
        {eyebrow}
      </p>
      <h2 className="display-font text-3xl font-semibold tracking-tight text-white md:text-5xl">
        {title}
      </h2>
      <p className="max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
        {description}
      </p>
    </div>
  );
}
