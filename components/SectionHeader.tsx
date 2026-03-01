interface SectionHeaderProps {
  num: string;
  eyebrow: string;
  title: React.ReactNode;
}

export default function SectionHeader({ num, eyebrow, title }: SectionHeaderProps) {
  return (
    <div className="flex items-center gap-6 mb-20 reveal">
      <span
        className="font-cormorant font-light leading-none select-none"
        style={{ fontSize: "5rem", color: "rgba(181,198,254,0.08)" }}
      >
        {num}
      </span>
      <div>
        <p className="text-[0.6rem] tracking-[0.4em] uppercase text-gold mb-2">
          {eyebrow}
        </p>
        <h2
          className="font-cormorant font-light leading-tight text-[#e8e8f0]"
          style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
        >
          {title}
        </h2>
      </div>
    </div>
  );
}
