import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function SplashScreen({ onComplete }) {
  const containerRef = useRef(null);
  const counterRef = useRef(null);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const [done, setDone] = useState(() => {
    if (typeof window === "undefined") return false;
    return (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      Boolean(sessionStorage.getItem("splash_seen"))
    );
  });

  useEffect(() => {
    if (done) {
      onCompleteRef.current?.();
      return;
    }

    sessionStorage.setItem("splash_seen", "1");
    document.body.style.overflow = "hidden";

    const ctx = gsap.context(() => {
      const paths = gsap.utils.toArray(".splash-lung-path");
      paths.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });

      const counter = { value: 0 };

      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = "";
          setDone(true);
          onCompleteRef.current?.();
        },
      });

      // 1. Draw lungs SVG + counter 00 -> 100 in parallel
      tl.to(paths, {
        strokeDashoffset: 0,
        duration: 0.95,
        stagger: 0.08,
        ease: "power2.inOut",
      })
        .to(
          counter,
          {
            value: 100,
            duration: 1.25,
            ease: "power2.inOut",
            onUpdate: () => {
              if (counterRef.current) {
                counterRef.current.textContent = String(
                  Math.round(counter.value),
                ).padStart(2, "0");
              }
            },
          },
          0,
        )
        .to(
          ".splash-progress-bar",
          {
            scaleX: 1,
            duration: 1.25,
            ease: "power2.inOut",
          },
          0,
        )
        // 2. Masked text reveal
        .from(
          ".splash-reveal-line",
          {
            yPercent: 115,
            duration: 0.75,
            stagger: 0.1,
            ease: "power4.out",
          },
          0.3,
        )
        // 3. Subtle breath pulse on lungs emblem
        .to(
          ".splash-emblem",
          {
            scale: 1.07,
            duration: 0.32,
            yoyo: true,
            repeat: 1,
            ease: "sine.inOut",
          },
          0.95,
        )
        // 4. Fade out center content cleanly before curtain lifts
        .to(
          ".splash-content",
          {
            y: -24,
            opacity: 0,
            duration: 0.4,
            ease: "power2.in",
          },
          1.45,
        )
        // 5. Awwwards dual-curtain wipe upward
        .to(
          ".splash-curtain-main",
          {
            yPercent: -100,
            duration: 0.85,
            ease: "expo.inOut",
          },
          1.62,
        )
        .to(
          ".splash-curtain-accent",
          {
            yPercent: -100,
            duration: 0.85,
            ease: "expo.inOut",
          },
          1.72,
        );
    }, containerRef);

    return () => {
      document.body.style.overflow = "";
      ctx.revert();
    };
  }, [done]);

  if (done) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-100 overflow-hidden"
    >
      {/* Secondary trailing accent curtain */}
      <div className="splash-curtain-accent absolute inset-0 bg-[#2C7DA0]" />

      {/* Main deep-navy curtain */}
      <div className="splash-curtain-main absolute inset-0 flex flex-col justify-between bg-action-hover px-6 py-8 text-white sm:px-12 sm:py-10">
        {/* Ambient radial glow */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 size-105 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2C7DA0]/20 blur-3xl" />

        {/* Top Bar */}
        <div className="splash-content relative z-10 flex items-center justify-between text-xs font-medium uppercase tracking-[0.22em] text-accent-sky/80">
          <span>Inezgane · Maroc</span>
          <span>Cabinet Médical</span>
        </div>

        {/* Centerpiece: Animated Lungs + Masked Typography */}
        <div className="splash-content relative z-10 mx-auto flex flex-col items-center text-center">
          <div className="splash-emblem mb-7 flex size-24 items-center justify-center rounded-3xl border border-white/12 bg-white/5 shadow-2xl backdrop-blur-md sm:size-28">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#A8D5E5"
              strokeWidth={1.6}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-12 sm:size-14"
            >
              <path className="splash-lung-path" d="M12 3v7" />
              <path className="splash-lung-path" d="M12 10l-3.8 2.8" />
              <path className="splash-lung-path" d="M12 10l3.8 2.8" />
              <path
                className="splash-lung-path"
                d="M9 6.5C7 6.5 4.2 8.5 3.6 13c-.5 3.6.3 6.5 2.6 7.3 1.8.6 3.5-.3 3.8-2.2V8.2c0-1-.4-1.7-1-1.7Z"
              />
              <path
                className="splash-lung-path"
                d="M15 6.5c2 0 4.8 2 5.4 6.5.5 3.6-.3 6.5-2.6 7.3-1.8.6-3.5-.3-3.8-2.2V8.2c0-1 .4-1.7 1-1.7Z"
              />
            </svg>
          </div>

          <div className="overflow-hidden">
            <p className="splash-reveal-line text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Dr Bouchra El Berhichi
            </p>
          </div>

          <div className="mt-3 overflow-hidden">
            <p className="splash-reveal-line text-xs font-semibold uppercase tracking-[0.26em] text-accent-sky sm:text-sm">
              Pneumologie &amp; Allergologie
            </p>
          </div>
        </div>

        {/* Bottom Progress Hairline & Counter */}
        <div className="splash-content relative z-10 flex items-end justify-between gap-6">
          <div className="h-px flex-1 overflow-hidden bg-white/15">
            <div className="splash-progress-bar h-full w-full origin-left scale-x-0 bg-linear-to-r from-[#2C7DA0] to-[#A8D5E5]" />
          </div>

          <div className="flex items-baseline gap-0.5 font-semibold tabular-nums text-accent-sky">
            <span ref={counterRef} className="text-2xl sm:text-3xl">
              00
            </span>
            <span className="text-xs opacity-70">%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
