import { SkillGrid } from "@/components/sub/skill-grid";
import { SkillText } from "@/components/sub/skill-text";
import { ViewportVideo } from "@/components/sub/viewport-video";

export const Skills = () => {
  return (
    <section
      id="skills"
      style={{ transform: "scale(0.9)" }}
      className="flex flex-col items-center justify-center gap-3 h-full relative overflow-hidden py-20"
    >
      <SkillText />

      <SkillGrid />

      <div aria-hidden="true" className="pointer-events-none w-full h-full absolute">
        <div className="w-full h-full z-[-10] opacity-30 absolute flex items-center justify-center bg-cover">
          <ViewportVideo
            src="/videos/skills-bg.webm"
            deferLoad
            className="w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
};
