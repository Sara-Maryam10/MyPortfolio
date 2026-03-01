import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen grid grid-cols-2 items-center px-16 pt-32 pb-20 overflow-hidden"
    >
      {/* Grid background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(181,198,254,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(181,198,254,0.04) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      {/* Glow */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(143,163,247,0.08) 0%, transparent 70%)",
          top: "50%",
          left: "25%",
          transform: "translate(-50%, -50%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 animate-[fadeUp_1s_ease_forwards]">
        {/* Eyebrow */}
        <div className="flex items-center gap-4 text-[0.65rem] tracking-[0.4em] uppercase text-gold mb-6">
          <span className="w-10 h-px bg-gold" />
          Available for opportunities · 2026 Graduate
        </div>

        {/* Name */}
        <h1 className="font-cormorant font-light leading-none mb-2 text-[#e8e8f0]"
          style={{ fontSize: "clamp(4rem, 7vw, 7rem)" }}>
          Sara
          <br />
          <span className="text-accent italic">Maryam</span>
        </h1>

        {/* Title */}
        <p
          className="font-cormorant font-light italic text-[#7a7a9a] mb-8"
          style={{ fontSize: "clamp(1.2rem, 2.5vw, 1.8rem)" }}
        >
          Fullstack Developer & Cybersecurity Engineer
        </p>

        {/* Description */}
        <p className="text-sm leading-loose text-[#7a7a9a] max-w-md mb-12">
          I build secure, scalable web applications — from pixel-perfect frontends to
          robust backend systems. 
          Final year CSE student specialising in Cybersecurity,
          with a passion for shipping products that are fast, intuitive, and
          resilient by design.
        </p>

        {/* CTA */}
        <a
          href="#projects"
          className="relative inline-flex items-center gap-4 px-10 py-4 border border-[rgba(181,198,254,0.12)] text-[#e8e8f0] text-[0.72rem] tracking-[0.2em] uppercase overflow-hidden group transition-all duration-300 hover:text-bg hover:border-accent"
        >
          <span className="absolute inset-0 bg-accent -translate-x-full group-hover:translate-x-0 transition-transform duration-300 -z-10" />
          View My Work →
        </a>
      </div>

      {/* Profile Image */}
      <div className="relative z-10 flex justify-end items-end animate-[fadeIn_1.2s_ease_forwards]">
        <div className="relative w-[420px]">
          {/* Corner borders */}
          <div className="absolute -top-5 -right-5 w-full h-full border border-[rgba(181,198,254,0.12)] -z-10" />
          <div className="absolute -bottom-5 -left-5 w-[60%] h-[60%] border-b border-l border-gold -z-10" />

          <Image
            src="/profile.png"
            alt="Sara Mahmoud"
            width={420}
            height={560}
            className="w-full block"
            style={{ filter: "grayscale(10%) contrast(1.05)" }}
            priority
          />
          {/* Overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, rgba(10,10,15,0.3) 0%, transparent 60%)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
