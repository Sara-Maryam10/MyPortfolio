import SectionHeader from "./SectionHeader";

const stats = [
  { num: "7.87", label: "CGPA" },
  { num: "4+", label: "Projects" },
  { num: "2+", label: "Internships" },
  { num: "8+", label: "Technologies" },
];

export default function About() {
  return (
    <section id="about" className="px-16 py-32 bg-bg2">
      <SectionHeader num="01" eyebrow="Who I Am" title="About Me" />

      <div className="grid grid-cols-2 gap-20 items-center">
        {/* Text */}
        <div className="reveal space-y-6">
          {[
            "I build secure, scalable web applications — from pixel-perfect frontends to robust backend systems. Final year CSE student specialising in Cybersecurity, with a passion for shipping products that are fast, intuitive, and resilient by design.",
            "My cybersecurity background shapes how I approach every project: authentication, data integrity, and secure architecture aren't afterthoughts — they're built in from the start. I've applied this thinking across real-world projects ranging from AI-powered translation tools to blockchain-based asset management systems.",
            "When I'm not writing code, I'm exploring emerging tech — currently deep-diving into Web3, AI/ML integrations, and building Vendra, a fashion-focused quick-commerce platform inspired by the Blinkit model.",
          ].map((text, i) => (
            <p key={i} className="text-sm leading-loose text-[#7a7a9a]">
              {text}
            </p>
          ))}
        </div>

        {/* Stats */}
        <div className="reveal grid grid-cols-2 gap-10">
          {stats.map(({ num, label }) => (
            <div
              key={label}
              className="border-l border-[rgba(181,198,254,0.12)] pl-6"
            >
              <div className="font-cormorant font-light text-5xl text-accent leading-none mb-2">
                {num}
              </div>
              <div className="text-[0.68rem] tracking-[0.2em] uppercase text-[#7a7a9a]">
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
