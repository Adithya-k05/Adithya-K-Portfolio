import Link from "next/link";

import { FOOTER_DATA } from "@/constants";

export const Footer = () => {
  return (
    <footer className="w-full h-full bg-transparent text-gray-200 shadow-lg p-[15px] relative z-20">
      <div className="w-full flex flex-col items-center justify-center m-auto">
        <div className="w-full h-full flex flex-row items-start justify-around flex-wrap gap-6">
          {FOOTER_DATA.map((column) => (
            <div
              key={column.title}
              className="min-w-[200px] h-auto flex flex-col items-center justify-start"
            >
              <h3 className="font-bold text-[16px]">{column.title}</h3>
              {column.data.map(({ icon: Icon, name, link }) => {
                if (!link) {
                  return (
                    <div
                      key={`${column.title}-${name}`}
                      className="flex flex-row items-center my-[15px] text-gray-300"
                    >
                      {Icon && <Icon />}
                      <span className="text-[15px] ml-[6px]">{name}</span>
                    </div>
                  );
                }

                const isHash = link.startsWith("#");
                const isExternal = link.startsWith("http");
                if (isHash) {
                  return (
                    <a
                      key={`${column.title}-${name}`}
                      href={link}
                      className="flex flex-row items-center my-[15px] hover:text-purple-400 transition-colors"
                    >
                      {Icon && <Icon />}
                      <span className="text-[15px] ml-[6px]">{name}</span>
                    </a>
                  );
                }

                return (
                  <Link
                    key={`${column.title}-${name}`}
                    href={link}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noreferrer noopener" : undefined}
                    className="flex flex-row items-center my-[15px] hover:text-purple-400 transition-colors"
                  >
                    {Icon && <Icon />}
                    <span className="text-[15px] ml-[6px]">{name}</span>
                  </Link>
                );
              })}
            </div>
          ))}
        </div>

        <div className="mt-[15px] mb-[6px] text-[14px] text-center text-gray-400">
          Built with Code, Curiosity, and AI.
        </div>

        <div className="mb-[20px] text-[15px] text-center">
          &copy; {new Date().getFullYear()} Adithya K. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
