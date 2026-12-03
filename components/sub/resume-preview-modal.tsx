"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowDownTrayIcon,
  ArrowTopRightOnSquareIcon,
  DocumentTextIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

interface ResumePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  resumeUrl?: string;
  downloadFileName?: string;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export const ResumePreviewModal = ({
  isOpen,
  onClose,
  resumeUrl = "/Adithya_K_General_Resume_V9.pdf",
  downloadFileName = "Adithya_K_Resume.pdf",
}: ResumePreviewModalProps) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [forceFallback, setForceFallback] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const html = document.documentElement;
    const body = document.body;
    const doc = document.scrollingElement ?? html;
    const savedScrollY = Math.max(
      0,
      window.scrollY || doc.scrollTop || body.scrollTop || 0
    );

    const prevHtmlOverflow = html.style.overflow;
    const prevHtmlOverscroll = html.style.overscrollBehavior;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyPosition = body.style.position;
    const prevBodyTop = body.style.top;
    const prevBodyLeft = body.style.left;
    const prevBodyRight = body.style.right;
    const prevBodyWidth = body.style.width;
    const prevBodyPaddingRight = body.style.paddingRight;

    const scrollbarWidth = window.innerWidth - html.clientWidth;
    if (scrollbarWidth > 0) {
      const computedPaddingRight = Number.parseFloat(
        window.getComputedStyle(body).paddingRight || "0"
      );
      body.style.paddingRight = `${computedPaddingRight + scrollbarWidth}px`;
    }

    html.dataset.scrollLocked = "true";
    html.style.overflow = "hidden";
    html.style.overscrollBehavior = "none";
    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${savedScrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key !== "Tab") return;

      const dialog = dialogRef.current;
      if (!dialog) return;

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((el) => el.offsetParent !== null);

      if (focusable.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || !dialog.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !dialog.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);

      const prevScrollBehavior = html.style.scrollBehavior;
      html.style.scrollBehavior = "auto";
      html.style.overflow = prevHtmlOverflow;
      html.style.overscrollBehavior = prevHtmlOverscroll;
      body.style.overflow = prevBodyOverflow;
      body.style.position = prevBodyPosition;
      body.style.top = prevBodyTop;
      body.style.left = prevBodyLeft;
      body.style.right = prevBodyRight;
      body.style.width = prevBodyWidth;
      body.style.paddingRight = prevBodyPaddingRight;

      window.scrollTo(0, savedScrollY);
      html.style.scrollBehavior = prevScrollBehavior;
      delete html.dataset.scrollLocked;

      const previousFocus = previousFocusRef.current;
      if (previousFocus && previousFocus.isConnected) {
        previousFocus.focus();
      }
    };
  }, [isOpen]);

  if (!isOpen || typeof document === "undefined") {
    return null;
  }

  const browserDisablesPdf =
    typeof navigator !== "undefined" &&
    "pdfViewerEnabled" in navigator &&
    (navigator as Navigator & { pdfViewerEnabled?: boolean })
      .pdfViewerEnabled === false;

  const showFallbackCard = forceFallback || browserDisablesPdf;

  const handleClose = () => {
    setForceFallback(false);
    onClose();
  };

  const fallbackPanel = (
    <div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-purple-500/40 bg-purple-950/60 text-purple-300">
        <DocumentTextIcon className="h-6 w-6" aria-hidden="true" />
      </div>
      <div className="max-w-md space-y-1.5">
        <h3 className="text-base font-semibold text-white">
          Embedded PDF Preview Unavailable
        </h3>
        <p className="text-sm text-gray-300">
          Your browser does not support inline PDF viewing here or inline
          preview was switched to direct actions. Open the PDF in a new tab or
          download a copy below.
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <a
          href={resumeUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/50 bg-cyan-950/40 px-4 py-2 text-sm font-medium text-cyan-200 hover:bg-cyan-900/50 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-400"
        >
          <ArrowTopRightOnSquareIcon
            className="h-4 w-4 shrink-0"
            aria-hidden="true"
          />
          <span>Open PDF in New Tab</span>
        </a>
        <a
          href={resumeUrl}
          download={downloadFileName}
          className="inline-flex items-center gap-1.5 rounded-lg button-primary px-4 py-2 text-sm font-medium text-white transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-400"
        >
          <ArrowDownTrayIcon
            className="h-4 w-4 shrink-0"
            aria-hidden="true"
          />
          <span>Download Resume</span>
        </a>
      </div>
    </div>
  );

  return createPortal(
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center overscroll-contain bg-[#030014]/85 p-3 sm:p-6 backdrop-blur-md ${
        prefersReducedMotion ? "" : "transition-opacity duration-200"
      }`}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          handleClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-preview-title"
        aria-describedby="resume-preview-description"
        tabIndex={-1}
        className="relative flex h-[90vh] max-h-[860px] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#7042f8]/45 bg-[#09051d]/95 shadow-[0_0_50px_rgba(112,66,248,0.28)] outline-none"
      >
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#7042f8]/30 bg-[#0d0728]/90 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-purple-500/40 bg-purple-950/50 text-purple-300">
              <DocumentTextIcon className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2
                id="resume-preview-title"
                className="text-base sm:text-lg font-semibold text-white truncate"
              >
                Resume Preview
              </h2>
              <p
                id="resume-preview-description"
                className="text-xs text-gray-400 truncate"
              >
                {downloadFileName} · Sanitized public resume
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={resumeUrl}
              download={downloadFileName}
              className="inline-flex items-center gap-1.5 rounded-lg border border-purple-400/50 bg-gradient-to-r from-purple-600/80 to-cyan-600/80 px-3 py-1.5 text-xs sm:text-sm font-medium text-white hover:from-purple-500 hover:to-cyan-500 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-400"
            >
              <ArrowDownTrayIcon
                className="h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              <span>Download Resume</span>
            </a>

            <a
              href={resumeUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#7042f8]/50 bg-[#030014]/70 px-3 py-1.5 text-xs sm:text-sm font-medium text-gray-200 hover:border-cyan-400/60 hover:text-white hover:bg-[#7042f8]/20 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-400"
            >
              <ArrowTopRightOnSquareIcon
                className="h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              <span>Open PDF in New Tab</span>
            </a>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={handleClose}
              aria-label="Close resume preview"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs sm:text-sm font-medium text-gray-200 hover:bg-white/15 hover:text-white transition cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-400"
            >
              <XMarkIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Close</span>
            </button>
          </div>
        </div>

        {/* Embedded PDF Area with Built-in Fallback */}
        <div className="flex-1 overflow-hidden bg-[#050214] p-3 sm:p-4">
          {showFallbackCard ? (
            <div className="h-full w-full rounded-xl border border-[#7042f8]/25 bg-[#0b0724]">
              {fallbackPanel}
            </div>
          ) : (
            <object
              data={`${resumeUrl}#view=FitH`}
              type="application/pdf"
              aria-label="Adithya K Resume PDF Preview"
              className="h-full w-full rounded-xl border border-[#7042f8]/25 bg-[#0b0724]"
            >
              {fallbackPanel}
            </object>
          )}
        </div>

        {/* Helpful Footer Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#7042f8]/25 bg-[#070318] px-4 py-2 text-xs text-gray-400 sm:px-6">
          <span>Press Esc to close · Tab cycles modal controls</span>
          <div className="flex flex-wrap items-center gap-3">
            {!browserDisablesPdf && (
              <button
                type="button"
                onClick={() => setForceFallback((prev) => !prev)}
                className="text-purple-300 hover:text-purple-200 underline underline-offset-2 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-400 rounded"
              >
                {forceFallback
                  ? "Switch back to inline PDF viewer"
                  : "Inline preview blank? Show fallback options"}
              </button>
            )}
            <a
              href={resumeUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="text-cyan-300 hover:text-cyan-200 underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-400 rounded"
            >
              Open PDF in New Tab
            </a>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};
