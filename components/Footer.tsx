export default function Footer() {
  return (
    <footer className="px-16 py-10 flex justify-between items-center border-t border-[rgba(181,198,254,0.12)]">
      <p className="text-[0.7rem] text-[#7a7a9a] tracking-[0.1em]">
        © 2025 Sara Maryam — All rights reserved
      </p>
      <div className="flex gap-8">
        {["LinkedIn", "GitHub", "WhatsApp", "Instagram"].map((s) => (
          <a
            key={s}
            href="#"
            className="text-[0.65rem] tracking-[0.2em] uppercase text-[#7a7a9a] hover:text-accent transition-colors duration-300"
          >
            {s}
          </a>
        ))}
      </div>
    </footer>
  );
}
