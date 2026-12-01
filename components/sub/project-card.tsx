import Image from "next/image";
import Link from "next/link";

type ProjectCardProps = {
  src: string;
  title: string;
  subtitle?: string;
  description: string;
  techStack?: readonly string[];
  link?: string;
};

export const ProjectCard = ({
  src,
  title,
  subtitle,
  description,
  techStack,
  link,
}: ProjectCardProps) => {
  const cardClasses =
    "relative w-full max-w-3xl flex flex-col overflow-hidden rounded-lg shadow-lg border border-[#2A0E61] bg-[#0c0622]/60 backdrop-blur-sm hover:border-purple-500/70 transition-all duration-300 z-20";

  const content = (
    <>
      <Image
        src={src}
        alt={title}
        width={1200}
        height={675}
        className="w-full object-contain"
      />

      <div className="relative p-6">
        <h1 className="text-2xl font-semibold text-white">{title}</h1>
        {subtitle && (
          <p className="mt-1 text-sm font-medium text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
            {subtitle}
          </p>
        )}
        <p className="mt-3 text-gray-300 leading-relaxed">{description}</p>

        {techStack && techStack.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-5">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 text-xs font-medium rounded-full border border-[#7042f88b] bg-[#030014]/80 text-purple-200"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
    </>
  );

  if (link) {
    return (
      <Link
        href={link}
        target="_blank"
        rel="noreferrer noopener"
        className={cardClasses}
      >
        {content}
      </Link>
    );
  }

  return <div className={cardClasses}>{content}</div>;
};
