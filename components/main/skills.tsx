import { SKILL_ROWS } from "@/constants";
import { SkillDataProvider } from "@/components/sub/skill-data-provider";
import { SkillText } from "@/components/sub/skill-text";

export const Skills = () => {
  return (
    <section
      id="skills"
      style={{ transform: "scale(0.9)" }}
      className="flex flex-col items-center justify-center gap-3 h-full relative overflow-hidden py-20"
    >
      <SkillText />

      <div className="relative z-10 mx-auto flex w-full max-w-[1160px] flex-col items-center gap-5 px-3 pt-5 sm:gap-7">
        {SKILL_ROWS.map((row) => (
          <ul key={row[0].name} className="flex w-full flex-wrap items-center justify-center gap-x-4 gap-y-5 sm:gap-x-5 lg:gap-x-7">
            {row.map((skill, index) => (
              <SkillDataProvider key={skill.name} name={skill.name} src={skill.image} index={index} />
            ))}
          </ul>
        ))}
      </div>

      <div aria-hidden="true" className="pointer-events-none w-full h-full absolute">
        <div className="w-full h-full z-[-10] opacity-30 absolute flex items-center justify-center bg-cover">
          <video
            className="w-full h-auto"
            preload="false"
            playsInline
            loop
            muted
            autoPlay
          >
            <source src="/videos/skills-bg.webm" type="video/webm" />
          </video>
        </div>
      </div>
    </section>
  );
};
