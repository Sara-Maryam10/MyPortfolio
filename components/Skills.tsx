import SectionHeader from "./SectionHeader";

const skills = [
  {
    icon: "◈",
    name: "Frontend Development",
    desc: "Crafting responsive, accessible, and visually refined interfaces.",
    tags: ["Html", "CSS", "Tailwind CSS", "JavaScript", "React", "Next.js"],
  },
  {
    icon: "◇",
    name: "Backend & APIs",
    desc: "Building the systems that power products — RESTful APIs, database design, server logic, and authentication.",
    tags: ["Node.js", "Express", "MongoDB", "REST APIs", "Git"],
  },
  {
    icon: "○",
    name: "Languages",
    desc: "Comfortable across multiple paradigms — from systems-level C to high-level.",
    tags: ["Java", "Python", "C", "SQL", "JavaScript"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="px-16 py-32 bg-bg">
      <SectionHeader num="02" eyebrow="What I Do" title={<>Skills &amp;<br />Expertise</>} />

      <div className="grid grid-cols-3 gap-[2px]">
        {skills.map(({ icon, name, desc, tags }) => (
          <div
            key={name}
            className="relative bg-bg2 p-12 overflow-hidden group transition-transform duration-500 hover:-translate-y-1"
          >
            {/* Top shimmer line */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />

            <div className="text-3xl mb-6 text-[#7a7a9a]">{icon}</div>
            <h3 className="font-cormorant text-2xl font-normal text-[#e8e8f0] mb-3">
              {name}
            </h3>
            <p className="text-xs leading-loose text-[#7a7a9a] mb-6">{desc}</p>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[0.62rem] tracking-[0.15em] uppercase px-3 py-1 border border-[rgba(181,198,254,0.12)] text-[#7a7a9a] group-hover:border-[rgba(181,198,254,0.3)] group-hover:text-accent transition-all duration-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
