"use client";

import type { ReactElement } from "react";

import { motion } from "framer-motion";
import Image from "next/image";
import { useInView } from "react-intersection-observer";

type SkillDataProviderProps = {
  src: string;
  name: string;
  width: number;
  height: number;
  index: number;
};

export const SkillDataProvider = ({
  src,
  name,
  width,
  height,
  index,
}: SkillDataProviderProps): ReactElement => {
  const { ref, inView } = useInView({
    triggerOnce: true,
  });

  const imageVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const animationDelay = 0.1;

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      variants={imageVariants}
      animate={inView ? "visible" : "hidden"}
      custom={index}
      transition={{ delay: index * animationDelay }}
      className="group relative flex items-center justify-center"
      title={name}
      aria-label={name}
      role="img"
    >
      <Image
        src={`/skills/${src}`}
        width={width}
        height={height}
        alt={name}
        className="object-contain transition-transform duration-200 group-hover:scale-105"
      />

      <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-[#7042f88b] bg-[#030014]/95 px-2.5 py-1 text-xs font-medium text-gray-200 opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 z-30">
        {name}
      </span>
    </motion.div>
  );
};
