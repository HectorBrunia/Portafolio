interface SectionHeadingProps {
  id: string;
  kicker: string;
  title: string;
  intro?: string;
}

export default function SectionHeading({ id, kicker, title, intro }: SectionHeadingProps) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="font-mono text-xs uppercase tracking-wider text-accentSoft">{kicker}</p>
      <h2
        id={id}
        className="mt-2 font-heading text-[2rem] font-bold leading-tight tracking-tight text-ink md:text-[2.7rem]"
      >
        {title}
        <span aria-hidden="true" className="text-accent">
          .
        </span>
      </h2>
      {intro && <p className="mt-3 text-muted">{intro}</p>}
    </div>
  );
}
