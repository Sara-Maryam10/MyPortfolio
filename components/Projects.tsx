import SectionHeader from "./SectionHeader";

const projects = [
  {
    num: "001 — Featured",
    title: "Teja - AI Translation & Transcription Services (Frontend)",
    desc: "Teja is an AI-powered platform that delivers real-time audio transcription and multilingual translation. Built to handle diverse accents and language pairs accurately, it leverages modern AI APIs to make content accessible across linguistic barriers.",
    tags: ["Next.js", "Node.js", "Tailwind CSS"],
    featured: true,
    symbol: "✦",
  },
  {
    num: "002",
    title: "Personal Portfolio",
    desc: "The very site you're on. Designed and developed from scratch with a luxury dark editorial aesthetic. Built with Next.js 14, Tailwind CSS, and TypeScript — featuring a custom animated cursor, scroll-triggered reveals, and a fully responsive layout.",
    tags: ["TypeScript", "Next.js", "Tailwind CSS"],
    featured: false,
    symbol: "◈",
  },
  {
    num: "003 — In Progress",
    title: "Vendra - Fashion Quick Commerce Platform",
    desc: "Vendra is a hyperlocal quick-commerce platform for fashion — enabling users to browse, order, and receive clothing and accessories from nearby stores within hours. Currently in active development.",
    tags: ["Next.js", "TypeScript", "MongoDB", "Node.js"],
    featured: false,
    symbol: "◇",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="px-16 py-32 bg-bg2">
      <SectionHeader num="03" eyebrow="My Work" title={<>Featured<br />Projects</>} />

      <div className="grid grid-cols-2 gap-[2px]">
        {projects.map(({ num, title, desc, tags, featured, symbol }) => (
          <div
            key={title}
            className={`relative bg-bg p-14 overflow-hidden group transition-transform duration-500 hover:-translate-y-1 ${
              featured ? "col-span-2 grid grid-cols-2 gap-16 items-center" : ""
            }`}
          >
            {/* Corner accent on hover */}
            <div className="absolute bottom-0 right-0 w-20 h-20 border-b border-r border-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div>
              <p className="font-cormorant text-sm text-gold tracking-[0.2em] mb-6">
                {num}
              </p>
              <h3 className="font-cormorant text-[2.2rem] font-normal text-[#e8e8f0] leading-tight mb-4">
                {title}
              </h3>
              <p className="text-[0.82rem] leading-loose text-[#7a7a9a] mb-8">
                {desc}
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[0.62rem] tracking-[0.15em] uppercase px-3 py-1 border border-[rgba(181,198,254,0.12)] text-[#7a7a9a]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href="#"
                className="inline-flex items-center gap-3 text-[0.7rem] tracking-[0.2em] uppercase text-accent transition-all duration-300 hover:gap-5"
              >
                {featured ? "View Case Study →" : "Explore →"}
              </a>
            </div>

            {/* Visual placeholder */}
            <div
              className={`border border-[rgba(181,198,254,0.12)] flex items-center justify-center font-cormorant text-[rgba(181,198,254,0.2)] ${
                featured ? "h-[300px] text-6xl" : "h-[160px] text-4xl mb-6"
              }`}
              style={{
                background:
                  "linear-gradient(135deg, rgba(181,198,254,0.05), rgba(201,169,110,0.05))",
              }}
            >
              {symbol}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
