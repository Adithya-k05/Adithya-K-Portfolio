"use client";

import type { ReactElement } from "react";
import Image from "next/image";

type SkillDataProviderProps = {
  src: string;
  name: string;
  index: number;
  revealed?: boolean;
};

export const SkillDataProvider = ({
  src,
  name,
  index,
  revealed = true,
}: SkillDataProviderProps): ReactElement => {
  return (
    <li
      tabIndex={0}
      style={{
        transitionDelay: revealed ? `${Math.min(index, 9) * 45}ms` : "0ms",
      }}
      className={`group relative flex h-12 w-12 shrink-0 items-center justify-center rounded-sm motion-safe:transition-opacity motion-safe:duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-400 sm:h-16 sm:w-16 lg:h-20 lg:w-20 ${
        revealed ? "opacity-100" : "opacity-0 motion-reduce:opacity-100"
      }`}
    >
      <Image
        src={`/skills/${src}`}
        alt={name}
        width={80}
        height={80}
        className="h-full w-full object-contain motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:scale-110 motion-safe:group-focus-visible:scale-110"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-full z-20 mb-1 whitespace-nowrap rounded bg-[#100825] px-2 py-1 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        {name}
      </span>
    </li>
  );
};
