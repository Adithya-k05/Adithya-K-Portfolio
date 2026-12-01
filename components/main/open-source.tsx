import Link from "next/link";

import { OPEN_SOURCE } from "@/constants";

export const OpenSource = () => {
  return (
    <section
      id="open-source"
      className="flex flex-col items-center justify-center py-20 px-10 relative z-20"
    >
      <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 pb-12 text-center">
        Open Source Contributions
      </h1>

      <div className="w-full max-w-4xl flex flex-col gap-6">
        {OPEN_SOURCE.map((item) => (
          <div
            key={item.pullRequestUrl}
            className="relative overflow-hidden rounded-lg shadow-lg border border-[#2A0E61] bg-[#0c0622]/60 backdrop-blur-sm p-6 md:p-8 hover:border-purple-500/70 transition-all duration-300"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
              <div className="Welcome-box py-[6px] px-[14px] border border-[#7042f88b] opacity-[0.9]">
                <span className="Welcome-text text-[12px] font-medium">
                  Repository: {item.repository}
                </span>
              </div>

              <Link
                href={item.pullRequestUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="py-2 px-4 button-primary text-center text-white text-sm font-medium rounded-lg w-fit transition"
              >
                View Pull Request #167827
              </Link>
            </div>

            <h2 className="text-2xl font-semibold text-white mt-5">
              {item.contribution}
            </h2>

            <p className="mt-3 text-gray-300 leading-relaxed">
              {item.description}
            </p>

            <div className="flex flex-wrap gap-2 mt-5">
              {item.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-xs font-medium rounded-full border border-[#7042f88b] bg-[#030014]/80 text-purple-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
