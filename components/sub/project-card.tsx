"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  ArrowsPointingOutIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  CodeBracketIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { AnimatePresence, m } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

import { ProjectArchitecture } from "@/components/sub/project-architecture";
import type { ProjectItem } from "@/constants";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

type ProjectCardProps = Omit<ProjectItem, "image"> & {
  src: string;
};

export const ProjectCard = ({
  src,
  title,
  subtitle,
  description,
  techStack,
  link,
  problem,
  solution,
  contributions,
  features,
  hasArchitecture,
}: ProjectCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  const detailsId = useId();
  const modalTitleId = useId();
  const screenshotBtnRef = useRef<HTMLButtonElement | null>(null);
  const closeModalBtnRef = useRef<HTMLButtonElement | null>(null);

  const hasDetails = Boolean(
    problem || solution || contributions?.length || features?.length || hasArchitecture
  );

  useEffect(() => {
    if (!isModalOpen) return;

    const triggerEl = screenshotBtnRef.current;
    closeModalBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsModalOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    const html = document.documentElement;
    html.dataset.scrollLocked = "true";
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      delete html.dataset.scrollLocked;
      triggerEl?.focus();
    };
  }, [isModalOpen]);

  return (
    <>
      <article className="relative w-full max-w-4xl flex flex-col overflow-hidden rounded-xl shadow-lg border border-[#2A0E61] bg-[#0c0622]/92 hover:border-purple-500/70 transition-colors duration-300 z-20">
        <div className="relative group overflow-hidden border-b border-[#2A0E61]/80 bg-[#050114]">
          <Image
            src={src}
            alt={`${title} application screenshot`}
            width={1200}
            height={675}
            sizes="(max-width: 896px) 100vw, 896px"
            className="w-full h-auto object-contain"
          />
          <button
            ref={screenshotBtnRef}
            type="button"
            onClick={() => setIsModalOpen(true)}
            aria-label={`Preview full ${title} screenshot`}
            className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg border border-[#7042f88b] bg-[#030014]/92 px-3 py-1.5 text-xs font-medium text-gray-100 hover:border-purple-400 hover:bg-[#14083b] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-400"
          >
            <ArrowsPointingOutIcon className="h-4 w-4 text-purple-300" aria-hidden="true" />
            <span>View Project Screenshot</span>
          </button>
        </div>

        <div className="relative p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold text-white">
                {title}
              </h2>
              {subtitle && (
                <p className="mt-1 text-sm font-medium text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
                  {subtitle}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {link && (
                <Link
                  href={link}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 py-2 px-4 button-primary text-white text-xs sm:text-sm font-medium rounded-lg transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-400"
                >
                  <CodeBracketIcon className="h-4 w-4" aria-hidden="true" />
                  <span>View GitHub Repository</span>
                </Link>
              )}

              {hasDetails && (
                <button
                  type="button"
                  onClick={() => setIsExpanded((prev) => !prev)}
                  aria-expanded={isExpanded}
                  aria-controls={detailsId}
                  className="inline-flex items-center gap-1.5 py-2 px-4 text-xs sm:text-sm font-medium text-gray-200 rounded-lg border border-[#7042f88b] bg-[#030014]/70 hover:bg-[#7042f8]/20 hover:border-purple-400 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-400"
                >
                  <span>{isExpanded ? "Hide Architecture & Details" : "Architecture & Details"}</span>
                  {isExpanded ? (
                    <ChevronUpIcon className="h-4 w-4 text-purple-300" aria-hidden="true" />
                  ) : (
                    <ChevronDownIcon className="h-4 w-4 text-purple-300" aria-hidden="true" />
                  )}
                </button>
              )}
            </div>
          </div>

          <p className="mt-4 text-gray-300 leading-relaxed">{description}</p>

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

          <AnimatePresence initial={false}>
            {isExpanded && hasDetails && (
              <m.div
                id={detailsId}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="mt-6 pt-6 border-t border-[#2A0E61] space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {problem && (
                      <div className="rounded-lg border border-[#7042f844] bg-[#06021a]/70 p-4">
                        <h3 className="text-sm font-semibold text-purple-300">
                          Problem
                        </h3>
                        <p className="mt-2 text-sm text-gray-300 leading-relaxed">
                          {problem}
                        </p>
                      </div>
                    )}

                    {solution && (
                      <div className="rounded-lg border border-cyan-500/30 bg-[#06021a]/70 p-4">
                        <h3 className="text-sm font-semibold text-cyan-300">
                          Solution
                        </h3>
                        <p className="mt-2 text-sm text-gray-300 leading-relaxed">
                          {solution}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {contributions && contributions.length > 0 && (
                      <div className="rounded-lg border border-[#7042f844] bg-[#06021a]/70 p-4">
                        <h3 className="text-sm font-semibold text-purple-300">
                          My Contribution (Adapted Project)
                        </h3>
                        <ul className="mt-2 space-y-2 text-sm text-gray-300 list-disc pl-4">
                          {contributions.map((item) => (
                            <li key={item} className="leading-relaxed">
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {features && features.length > 0 && (
                      <div className="rounded-lg border border-emerald-500/30 bg-[#06021a]/70 p-4">
                        <h3 className="text-sm font-semibold text-emerald-300">
                          Verified Key Features
                        </h3>
                        <ul className="mt-2 space-y-2 text-sm text-gray-300 list-disc pl-4">
                          {features.map((feat) => (
                            <li key={feat} className="leading-relaxed">
                              {feat}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {hasArchitecture && <ProjectArchitecture />}
                </div>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </article>

      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={modalTitleId}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative w-full max-w-5xl rounded-xl border border-[#7042f88b] bg-[#09041d] p-4 sm:p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <h3 id={modalTitleId} className="text-base sm:text-lg font-semibold text-white">
                {title} — Project Screenshot
              </h3>
              <button
                ref={closeModalBtnRef}
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close screenshot preview"
                className="rounded-lg border border-[#7042f88b] bg-[#030014] p-1.5 text-gray-200 hover:border-purple-400 hover:text-white transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-400"
              >
                <XMarkIcon className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="overflow-hidden rounded-lg border border-[#2A0E61] bg-black">
              <Image
                src={src}
                alt={`${title} full preview`}
                width={1907}
                height={881}
                className="w-full h-auto max-h-[75vh] object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};
