import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function SplashScreen({ onComplete }) {
  const containerRef = useRef(null);
  const onCompleteRef = useRef(onComplete);
  const completedRef = useRef(false);

  const [done, setDone] = useState(() => {
    if (typeof window === "undefined") return false;

    try {
      return (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        sessionStorage.getItem("splash_seen") === "1"
      );
    } catch {
      return false;
    }
  });

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const complete = () => {
      if (completedRef.current) return;

      completedRef.current = true;
      document.body.style.overflow = "";
      onCompleteRef.current?.();
    };

    if (done) {
      complete();
      return;
    }

    try {
      sessionStorage.setItem("splash_seen", "1");
    } catch {
      // Continue without session storage.
    }

    document.body.style.overflow = "hidden";

    const ctx = gsap.context(() => {
      const lungPaths = gsap.utils.toArray(".splash-lung-path");

      lungPaths.forEach((path) => {
        const length = path.getTotalLength();

        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
      });

      const tl = gsap.timeline({
        onComplete: () => {
          setDone(true);
          complete();
        },
      });

      // Background starts 100% opaque immediately (no Hero flash underneath!)
      tl.fromTo(
        ".splash-emblem",
        { scale: 0.65, opacity: 0, rotate: -8 },
        {
          scale: 1,
          opacity: 1,
          rotate: 0,
          duration: 0.8,
          ease: "back.out(1.6)",
        },
        0.1,
      )
        .to(
          ".splash-lung-path",
          {
            strokeDashoffset: 0,
            duration: 0.95,
            stagger: 0.08,
            ease: "power2.inOut",
          },
          0.15,
        )
        .fromTo(
          ".splash-title",
          { y: 60, opacity: 0, clipPath: "inset(0 0 100% 0)" },
          {
            y: 0,
            opacity: 1,
            clipPath: "inset(0 0 0% 0)",
            duration: 0.9,
            stagger: 0.08,
            ease: "power4.out",
          },
          0.65,
        )
        .fromTo(
          ".splash-accent",
          { scaleX: 0 },
          { scaleX: 1, duration: 0.65, ease: "power3.inOut" },
          1.15,
        )
        .fromTo(
          ".splash-subtitle",
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, ease: "power3.out" },
          1.25,
        )
        .to({}, { duration: 0.4 })
        .to(".splash-content", {
          scale: 1.03,
          opacity: 0,
          duration: 0.4,
          ease: "power2.in",
        })
        .to(
          ".splash-background",
          {
            yPercent: -100,
            duration: 0.85,
            ease: "expo.inOut",
          },
          "<0.1",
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
      className="fixed inset-0 z-100 overflow-hidden"
    >
      <div className="splash-background absolute inset-0 flex items-center justify-center bg-[#0B1720] text-white">
        {/* Ambient light */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 size-[min(85vw,700px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3D8CA0]/10 blur-[120px]" />

        {/* Top location */}
        <div className="splash-content absolute left-0 right-0 top-0 flex items-center justify-between px-6 py-7 sm:px-12 sm:py-10">
          <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-white/45 sm:text-xs">
            Inezgane · Maroc
          </span>

          <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-white/45 sm:text-xs">
            Cabinet médical
          </span>
        </div>

        {/* Main identity */}
        <div className="splash-content relative z-10 flex w-full flex-col items-center px-5 text-center">
          <div className="splash-emblem mb-9 flex size-20 items-center justify-center opacity-0 sm:size-24">
            <svg
              viewBox="0 0 48 48"
              fill="none"
              className="size-full"
              stroke="#A8D5E5"
              strokeWidth="1.15"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path className="splash-lung-path" d="M24 5V19" />
              <path className="splash-lung-path" d="M24 16L19 22" />
              <path className="splash-lung-path" d="M24 16L29 22" />
              <path
                className="splash-lung-path"
                d="M19 12C13 12 7 20 6 30C5 37 9 42 14 41C19 40 20 34 20 29V16C20 13 19 12 19 12Z"
              />
              <path
                className="splash-lung-path"
                d="M29 12C35 12 41 20 42 30C43 37 39 42 34 41C29 40 28 34 28 29V16C28 13 29 12 29 12Z"
              />
            </svg>
          </div>

          <div className="overflow-hidden">
            <p className="splash-title text-4xl font-semibold tracking-[-0.055em] opacity-0 sm:text-6xl lg:text-7xl">
              Dr Bouchra
            </p>
          </div>

          <div className="overflow-hidden">
            <p className="splash-title mt-1 text-3xl font-light tracking-[-0.035em] text-white/75 opacity-0 sm:text-5xl lg:text-6xl">
              El Berhichi
            </p>
          </div>

          <div className="splash-accent mt-7 h-px w-16 origin-center scale-x-0 bg-[#3D8CA0]" />

          <p className="splash-subtitle mt-5 text-[10px] font-medium uppercase tracking-[0.3em] text-accent-sky opacity-0 sm:text-xs">
            Pneumologie &amp; Allergologie
          </p>
        </div>

        {/* Bottom signature */}
        <div className="splash-content absolute bottom-0 left-0 right-0 flex justify-center px-6 py-8">
          <span className="text-[9px] font-medium uppercase tracking-[0.35em] text-white/30">
            Votre santé respiratoire
          </span>
        </div>
      </div>
    </div>
  );
}
