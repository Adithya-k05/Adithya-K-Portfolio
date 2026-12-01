"use client";

import type { ReactElement } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useInView } from "react-intersection-observer";

type SkillDataProviderProps = {
  src: string;
  name: string;
  index: number;
};

export const SkillDataProvider = ({ src, name, index }: SkillDataProviderProps): ReactElement => {
  const { ref, inView } = useInView({ triggerOnce: true });
  const reduced = useReducedMotion();

  return (
    <motion.li
      ref={ref}
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: inView || reduced ? 1 : 0 }}
      transition={{ duration: reduced ? 0 : 0.35, delay: reduced ? 0 : index * 0.1 }}
      tabIndex={0}
      className="group relative flex h-12 w-12 shrink-0 items-center justify-center rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-400 sm:h-16 sm:w-16 lg:h-20 lg:w-20"
    >
      <Image
        src={`/skills/${src}`}
        alt={name}
        width={80}
        height={80}
        className="h-full w-full object-contain motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:scale-110 motion-safe:group-focus-visible:scale-110"
      />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-full z-20 mb-1 whitespace-nowrap rounded bg-[#100825] px-2 py-1 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
        {name}
      </span>
    </motion.li>
  );
};
