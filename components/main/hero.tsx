import { HeroContent } from "@/components/sub/hero-content";
import { ViewportVideo } from "@/components/sub/viewport-video";

export const Hero = () => {
  return (
    <div id="about-me" className="relative flex flex-col h-full w-full">
      <ViewportVideo
        src="/videos/blackhole.webm"
        className="rotate-180 absolute top-[-340px] left-0 w-full h-full object-cover -z-20"
      />

      <HeroContent />
    </div>
  );
};
