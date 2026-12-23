"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, type MouseEvent, type TouchEvent } from "react";
import { Picture } from "@/components/ui/Picture";
import { wedding } from "@/data/wedding";
import { EASE_SILK } from "@/lib/motion";
import type { GalleryPhoto, Locale } from "@/types/wedding";

export interface LightboxItem {
  readonly photo: GalleryPhoto;
  readonly chapterTitle: string;
}

interface LightboxProps {
  readonly items: readonly LightboxItem[];
  readonly activeIndex: number | null;
  readonly onChangeIndex: (index: number) => void;
  readonly onClose: () => void;
  readonly locale: Locale;
}

const SWIPE_THRESHOLD_PX = 48;

export function Lightbox({ items, activeIndex, onChangeIndex, onClose, locale }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const activeIndexRef = useRef<number | null>(activeIndex);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const directionRef = useRef<1 | -1>(1);

  activeIndexRef.current = activeIndex;
  const total = items.length;
  const isOpen = activeIndex !== null;
  const current = activeIndex !== null ? items[activeIndex] : undefined;
  const { ui } = wedding;

  const goPrev = useCallback(() => {
    if (activeIndexRef.current === null || total === 0) return;
    directionRef.current = -1;
    onChangeIndex((activeIndexRef.current - 1 + total) % total);
  }, [onChangeIndex, total]);

  const goNext = useCallback(() => {
    if (activeIndexRef.current === null || total === 0) return;
    directionRef.current = 1;
    onChangeIndex((activeIndexRef.current + 1) % total);
  }, [onChangeIndex, total]);

  // Open native top-layer <dialog> (traps focus & marks background inert) + lock body scroll.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        lastFocusedRef.current =
          document.activeElement instanceof HTMLElement ? document.activeElement : null;
        dialog.showModal();
        closeBtnRef.current?.focus();
      }
      document.body.style.overflow = "hidden";
    }
  }, [isOpen]);

  // Ensure scroll lock & dialog state always clean up on unmount.
  useEffect(() => {
    const dialog = dialogRef.current;
    return () => {
      document.body.style.overflow = "";
      if (dialog?.open) dialog.close();
    };
  }, []);

  // Keyboard navigation while active (handle Escape here as well as dialog onCancel).
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
      } else if (event.key === "Home") {
        event.preventDefault();
        directionRef.current = -1;
        onChangeIndex(0);
      } else if (event.key === "End") {
        event.preventDefault();
        directionRef.current = 1;
        onChangeIndex(total - 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, goNext, goPrev, onChangeIndex, onClose, total]);

  const handleExitComplete = useCallback(() => {
    if (activeIndexRef.current !== null) return;
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
    document.body.style.overflow = "";
    lastFocusedRef.current?.focus();
    lastFocusedRef.current = null;
  }, []);

  const handleBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    if (event.touches.length !== 1) {
      touchStartRef.current = null;
      return;
    }
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || event.changedTouches.length !== 1) return;

    const touch = event.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;

    if (Math.abs(dx) >= SWIPE_THRESHOLD_PX && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label={ui.lightboxLabel[locale]}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="lightbox-dialog surface-dark"
    >
      <AnimatePresence onExitComplete={handleExitComplete}>
        {isOpen && current && activeIndex !== null && (
          <motion.div
            key="lightbox-shell"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32, ease: EASE_SILK }}
            onClick={handleBackdropClick}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="fixed inset-0 flex flex-col justify-between bg-espresso/95 text-ivory backdrop-blur-sm"
          >
            {/* Top bar: counter, chapter label, close control */}
            <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-8 sm:py-5">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-lg tracking-wider text-gold tabular-nums sm:text-xl">
                  {activeIndex + 1} / {total}
                </span>
                <span aria-hidden="true" className="hidden h-3 w-px bg-gold/40 sm:inline-block" />
                <span className="eyebrow hidden text-ivory/75 sm:inline">{current.chapterTitle}</span>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label={ui.close[locale]}
                className="grid size-11 place-items-center rounded-full border border-gold/40 text-ivory transition-colors duration-300 hover:border-gold hover:bg-ivory/10"
              >
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M3 3l12 12M15 3 3 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            {/* Center photo stage */}
            <div
              onClick={handleBackdropClick}
              className="relative flex min-h-0 flex-1 items-center justify-center px-3 sm:px-20"
            >
              {/* Previous */}
              <button
                type="button"
                onClick={goPrev}
                aria-label={ui.previous[locale]}
                className="absolute left-2 z-10 grid size-11 place-items-center rounded-full border border-gold/40 bg-espresso/75 text-ivory backdrop-blur-xs transition-colors duration-300 hover:border-gold hover:bg-espresso sm:left-6 sm:size-12"
              >
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M11.5 3.5 6 9l5.5 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              <AnimatePresence mode="wait" initial={false}>
                <motion.figure
                  key={current.photo.id}
                  initial={{ opacity: 0, scale: 0.96, x: directionRef.current * 18 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.97, x: directionRef.current * -18 }}
                  transition={{ duration: 0.36, ease: EASE_SILK }}
                  className="flex max-h-full max-w-full flex-col items-center justify-center"
                >
                  <Picture
                    id={current.photo.id}
                    alt={current.photo.alt[locale]}
                    sizes="(max-width: 768px) 94vw, 84vw"
                    priority
                    imgClassName="block h-auto max-h-[74dvh] w-auto max-w-[92vw] border border-gold/30 object-contain shadow-[0_24px_80px_-20px_rgba(0,0,0,0.75)] sm:max-h-[78dvh] sm:max-w-[80vw]"
                  />
                  {current.photo.caption && (
                    <figcaption className="mt-4 max-w-xl px-4 text-center font-display text-base text-ivory/90 italic sm:text-lg">
                      {current.photo.caption[locale]}
                    </figcaption>
                  )}
                </motion.figure>
              </AnimatePresence>

              {/* Next */}
              <button
                type="button"
                onClick={goNext}
                aria-label={ui.next[locale]}
                className="absolute right-2 z-10 grid size-11 place-items-center rounded-full border border-gold/40 bg-espresso/75 text-ivory backdrop-blur-xs transition-colors duration-300 hover:border-gold hover:bg-espresso sm:right-6 sm:size-12"
              >
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M6.5 3.5 12 9l-5.5 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>

            {/* Bottom bar: chapter title on mobile */}
            <div className="flex min-h-11 items-center justify-center px-6 py-3 text-center">
              <p className="eyebrow text-ivory/65 sm:hidden">{current.chapterTitle}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </dialog>
  );
}
