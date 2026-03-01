import SectionHeader from "./SectionHeader";

const experiences = [
  {
    date: "Feb 2026 — Present",
    role: "Software Development Intern",
    company: "Solvimate",
    desc: "Currently interning at Solvimate, contributing to the active development of Teja — an AI-powered translation and transcription platform. Involved in building and iterating on core product features, working across the full stack to deliver accurate real-time transcription and multilingual translation capabilities. Applying both frontend and backend skills in a fast-moving, product-focused engineering environment.",
  },
  {
    date: "May 2025 — July 2025",
    role: "Summer Intern",
    company: "Accenture Solutions Pvt Ltd",
    desc: "CCompleted structured training across cybersecurity fundamentals, Java, RPA using Blue Prism, and generative AI prompt engineering. Gained hands-on exposure to IBM Sterling Order Management System — covering end-to-end order flows, payment integrations, inventory management, and OMNI deployment processes. Practised version control and configuration management workflows using Bitbucket in a collaborative enterprise environment.",
  },
  {
    date: "2022 — 2026",
    role: "BE - CSE (CyberSecurity)",
    company: "ACS College of Engineering",
    desc: "Final year undergraduate student with a CGPA of 7.87. Core coursework spans network security, cryptography, operating systems, database management, data structures & algorithms, and software engineering.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="px-16 py-32 bg-bg">
      <SectionHeader num="04" eyebrow="My Journey" title="Experience" />

      {/* Timeline */}
      <div
        className="relative pl-16"
        style={{
          borderLeft: "1px solid",
          borderImage: "linear-gradient(to bottom, #b5c6fe, transparent) 1",
        }}
      >
        {experiences.map(({ date, role, company, desc }, i) => (
          <div key={i} className="relative mb-16 timeline-dot reveal">
            <p className="text-[0.65rem] tracking-[0.3em] uppercase text-gold mb-3">
              {date}
            </p>
            <h3 className="font-cormorant text-[1.6rem] font-normal text-[#e8e8f0] mb-1">
              {role}
            </h3>
            <p className="text-[0.75rem] tracking-[0.15em] uppercase text-accent mb-4">
              {company}
            </p>
            <p className="text-[0.82rem] leading-loose text-[#7a7a9a] max-w-2xl">
              {desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
