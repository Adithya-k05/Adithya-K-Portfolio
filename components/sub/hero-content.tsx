"use client";

import { useState } from "react";
import {
  ChevronDownIcon,
  EyeIcon,
  SparklesIcon,
} from "@heroicons/react/24/solid";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

import { ResumePreviewModal } from "@/components/sub/resume-preview-modal";
import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/lib/motion";

export const HeroContent = () => {
  const prefersReducedMotion = useReducedMotion();
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <>
      <motion.div
        initial={prefersReducedMotion ? false : "hidden"}
        animate="visible"
        className="flex flex-col items-center justify-center px-6 md:px-20 mt-24 md:mt-32 w-full z-[20]"
      >
      <div className="flex flex-col md:flex-row items-center justify-between gap-10 w-full max-w-7xl">
        <div className="h-full w-full flex flex-col gap-5 justify-center text-start">
          <motion.div
            variants={slideInFromTop}
            className="flex flex-wrap items-center gap-3"
          >
            <div className="Welcome-box py-[8px] px-[12px] border border-[#7042f88b] opacity-[0.9]">
              <SparklesIcon className="text-[#b49bff] mr-2 h-4 w-4 shrink-0" />
              <span className="Welcome-text text-[13px] font-medium">
                Software Developer
              </span>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-950/40 px-3 py-1.5 backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                {!prefersReducedMotion && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                )}
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              <span className="text-xs font-medium text-emerald-200">
                Open to Work · Internships &amp; Full-Time Roles
              </span>
            </div>
          </motion.div>

          <motion.h1
            variants={slideInFromLeft(0.5)}
            className="mt-2 text-4xl sm:text-5xl md:text-6xl font-bold leading-tight tracking-tight text-white max-w-[640px]"
          >
            Turning Ideas into{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
              Intelligent Software Solutions.
            </span>
          </motion.h1>

          <motion.p
            variants={slideInFromLeft(0.8)}
            className="text-base md:text-lg leading-relaxed text-gray-300/90 max-w-[600px]"
          >
            I&apos;m a Computer Science Engineering undergraduate graduating in
            2027, passionate about software development, secure applications,
            and AI-powered technologies. I enjoy solving real-world problems,
            building reliable software solutions, and exploring innovative ways
            to integrate AI into modern software development.
          </motion.p>

          <motion.div
            variants={slideInFromLeft(1)}
            className="flex flex-wrap items-center gap-3.5 pt-1"
          >
            <a
              href="#projects"
              className="py-2.5 px-5 button-primary text-center text-white font-medium cursor-pointer rounded-lg transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-400"
            >
              Explore My Projects
            </a>

            <button
              type="button"
              onClick={() => setIsResumeOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={isResumeOpen}
              className="inline-flex items-center justify-center gap-2 py-2.5 px-5 text-center text-white font-medium border border-cyan-400/50 bg-[#0b0724]/80 hover:bg-cyan-500/15 hover:border-cyan-300 transition rounded-lg cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-400"
            >
              <EyeIcon
                className="h-4 w-4 text-cyan-300 shrink-0"
                aria-hidden="true"
              />
              <span>View Resume</span>
            </button>

            <a
              href="/Adithya_K_General_Resume_V9.pdf"
              download="Adithya_K_Resume.pdf"
              target="_blank"
              rel="noreferrer noopener"
              className="py-2.5 px-5 text-center text-white font-medium border border-[#7042f88b] bg-[#030014]/60 hover:bg-[#7042f8]/25 hover:border-purple-400 transition rounded-lg cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-400"
            >
              Download Resume
            </a>
          </motion.div>
        </div>

        <motion.div
          variants={slideInFromRight(0.8)}
          className="w-full flex justify-center items-center mt-4 md:mt-0"
        >
          <Image
            src="/hero-bg.svg"
            alt="Space and software engineering grid illustration"
            height={580}
            width={580}
            priority
            draggable={false}
            className="select-none w-full max-w-[440px] md:max-w-[540px] h-auto"
          />
        </motion.div>
      </div>

      <motion.div
        variants={slideInFromLeft(1.1)}
        className="mt-8 md:mt-6 flex justify-center"
      >
        <a
          href="#skills"
          aria-label="Scroll to technical skills section"
          className="group inline-flex flex-col items-center gap-1.5 text-xs font-medium text-gray-400 hover:text-purple-300 transition rounded-md px-3 py-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-400"
        >
          <span>Explore Skills</span>
          <ChevronDownIcon
            className={
              prefersReducedMotion
                ? "h-4 w-4 text-purple-400"
                : "h-4 w-4 text-purple-400 animate-bounce"
            }
            aria-hidden="true"
          />
        </a>
      </motion.div>
      </motion.div>

      <ResumePreviewModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </>
  );
};
