import { Contact } from "@/components/main/contact";
import { DeveloperActivity } from "@/components/main/developer-activity";
import { Encryption } from "@/components/main/encryption";
import { Hero } from "@/components/main/hero";
import { OpenSource } from "@/components/main/open-source";
import { Projects } from "@/components/main/projects";
import { Skills } from "@/components/main/skills";

export default function Home() {
  return (
    <main className="h-full w-full">
      <div className="flex flex-col gap-20">
        <Hero />
        <Skills />
        <Encryption />
        <Projects />
        <OpenSource />
        <DeveloperActivity />
        <Contact />
      </div>
    </main>
  );
}
