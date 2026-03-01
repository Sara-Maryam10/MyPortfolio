"use client";
import { useEffect, useState } from "react";

const links = ["about", "skills", "projects", "experience", "contact"];

export default function Nav() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      const sections = document.querySelectorAll("section[id]");
      let current = "";
      sections.forEach((s) => {
        if (window.scrollY >= (s as HTMLElement).offsetTop - 200)
          current = s.id;
      });
      setActive(current);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-[500] px-16 py-7 flex justify-between items-center bg-gradient-to-b from-bg/95 to-transparent">
      {/* Logo */}
      <div className="relative font-cormorant text-3xl font-semibold tracking-widest text-accent">
        SM
        <span className="absolute -bottom-1 left-0 w-full h-px bg-gold" />
      </div>

      {/* Links */}
      <ul className="flex gap-12 list-none">
        {links.map((l) => (
          <li key={l}>
            <a
              href={`#${l}`}
              className={`relative text-[0.72rem] tracking-[0.2em] uppercase transition-colors duration-300 group ${
                active === l ? "text-[#e8e8f0]" : "text-[#7a7a9a]"
              } hover:text-[#e8e8f0]`}
            >
              {l}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
