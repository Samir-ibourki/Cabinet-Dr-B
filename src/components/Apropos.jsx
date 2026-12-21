import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Award,
  Building2,
  GraduationCap,
  MapPin,
  Stethoscope,
} from "lucide-react";
import { APPROACH, INTRO, PHONE_TEL, Steps } from "../utils/utils";

gsap.registerPlugin(ScrollTrigger);

const STEP_ICONS = [Building2, GraduationCap, Award, Stethoscope];

// Desktop top-padding offsets so each 56px hexagon center sits right on the SVG wave
const STEP_OFFSET_CLASSES = [
  "lg:pt-[177px]", // Node 1 center: y = 205 / 260
  "lg:pt-[120px]", // Node 2 center: y = 148 / 260
  "lg:pt-[74px]", // Node 3 center: y = 102 / 260
  "lg:pt-[18px]", // Node 4 center: y = 46 / 260
];

function HexagonNode({ Icon }) {
  return (
    <div className="apropos-node relative z-10 inline-flex size-14 items-center justify-center drop-shadow-[0_12px_24px_rgba(14,165,233,0.28)]">
      {/* Soft rounded hexagon SVG */}
      <svg
        viewBox="0 0 64 64"
        className="absolute inset-0 size-full text-white"
        aria-hidden="true"
      >
        <path
          d="M28.5 3.6a7 7 0 0 1 7 0l17.3 10a7 7 0 0 1 3.5 6.1v20.6a7 7 0 0 1-3.5 6.1l-17.3 10a7 7 0 0 1-7 0l-17.3-10a7 7 0 0 1-3.5-6.1V19.7a7 7 0 0 1 3.5-6.1l17.3-10Z"
          fill="currentColor"
        />
      </svg>
      <Icon
        className="relative z-10 size-5 text-[#1A73E8]"
        strokeWidth={2}
        aria-hidden="true"
      />
    </div>
  );
}

export default function Apropos() {
  const sectionRef = useRef(null);
  const pathRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap.from(".apropos-head", {
          y: 26,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "all",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        });

        const path = pathRef.current;
        if (path) {
          const length = path.getTotalLength();
          gsap.set(path, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });

          gsap.to(path, {
            strokeDashoffset: 0,
            duration: 1.5,
            ease: "power2.inOut",
            scrollTrigger: {
              trigger: ".apropos-timeline",
              start: "top 80%",
              once: true,
            },
          });
        }

        gsap.from(".apropos-node", {
          scale: 0.55,
          opacity: 0,
          duration: 0.65,
          stagger: 0.18,
          ease: "back.out(1.7)",
          clearProps: "all",
          scrollTrigger: {
            trigger: ".apropos-timeline",
            start: "top 78%",
            once: true,
          },
        });

        gsap.from(".apropos-step-content", {
          y: 22,
          opacity: 0,
          duration: 0.7,
          stagger: 0.18,
          delay: 0.15,
          ease: "power3.out",
          clearProps: "all",
          scrollTrigger: {
            trigger: ".apropos-timeline",
            start: "top 78%",
            once: true,
          },
        });
      },
      sectionRef,
    );

    const refreshId = setTimeout(() => ScrollTrigger.refresh(), 250);

    return () => {
      clearTimeout(refreshId);
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="apropos"
      className="relative overflow-hidden bg-canvas py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-360 px-6 sm:px-10 lg:px-16">
        {/* Top Row: Left Headline + Subtle Watermark / Intro */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="apropos-head inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#173D55]/55">
              <span className="size-1.5 rounded-full bg-[#1A73E8]" />À propos du
              médecin
            </div>

            <h2 className="apropos-head mt-4 text-2xl font-semibold leading-[1.15] tracking-tight text-[#173D55] sm:text-5xl lg:text-[3.25rem]">
              Un parcours hospitalier,
              <span className="block">
                <span className="bg-linear-to-r from-[#1A73E8] via-[#0EA5E9] to-[#22D3EE] bg-clip-text text-transparent">
                  expertise et écoute
                </span>{" "}
                au cœur
              </span>
              de votre prise en charge.
            </h2>
          </div>

          <div className="apropos-head lg:col-span-4 lg:pt-8">
            <p className="text-base leading-relaxed text-[#173D55]/75">
              {INTRO}
            </p>
          </div>
        </div>

        {/* Ascending Wave Timeline */}
        <div className="apropos-timeline relative mt-14 lg:mt-16">
          {/* Desktop Curved Ascending SVG Path */}
          <svg
            viewBox="0 0 1200 260"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-0 hidden h-65 w-full lg:block"
          >
            <defs>
              <linearGradient
                id="apropos-wave-grad"
                x1="0%"
                y1="100%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#173D55" />
                <stop offset="50%" stopColor="#1A73E8" />
                <stop offset="100%" stopColor="#0EA5E9" />
              </linearGradient>
            </defs>

            <path
              ref={pathRef}
              d="M 20 185 C 75 215, 110 212, 150 205 C 245 190, 340 165, 450 148 C 560 132, 640 125, 750 102 C 865 78, 935 55, 1050 46 C 1105 42, 1145 30, 1180 18"
              stroke="url(#apropos-wave-grad)"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>

          {/* Mobile vertical connecting line */}
          <div
            aria-hidden="true"
            className="absolute bottom-8 left-7 top-6 w-0.5 bg-linear-to-b from-[#173D55]/30 via-[#1A73E8]/50 to-[#0EA5E9]/40 lg:hidden"
          />

          {/* 4-Step Grid (Stepped on desktop, vertical timeline on mobile) */}
          <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-4 lg:gap-0">
            {Steps.map((step, index) => {
              const Icon = STEP_ICONS[index] || Building2;
              const offsetClass = STEP_OFFSET_CLASSES[index] || "";

              return (
                <div
                  key={step.title}
                  className={`relative flex items-start gap-5 lg:flex-col lg:items-center lg:gap-0 lg:px-4 ${offsetClass}`}
                >
                  {/* Floating Hexagon Node */}
                  <div className="shrink-0">
                    <HexagonNode Icon={Icon} />
                  </div>

                  {/* Step Content + Giant Watermark Number */}
                  <div className="apropos-step-content relative flex-1 pt-1 lg:mt-8 lg:w-full lg:pt-0 lg:text-left">
                    {/* Giant subtle background number */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-5 right-0 select-none bg-linear-to-b from-[#173D55]/12 to-transparent bg-clip-text text-8xl font-bold leading-none text-transparent lg:-top-8 lg:right-2"
                    >
                      {index + 1}
                    </span>

                    <div className="relative z-10">
                      <h3 className="text-lg font-semibold tracking-tight text-[#173D55] sm:text-xl">
                        {step.title}
                      </h3>

                      <ul className="mt-3 space-y-2">
                        {step.places.map((place) => (
                          <li
                            key={place}
                            className="flex items-start gap-2 text-sm leading-relaxed text-[#173D55]/70"
                          >
                            <MapPin
                              className="mt-0.5 size-3.5 shrink-0 text-[#1A73E8]"
                              strokeWidth={2}
                              aria-hidden="true"
                            />
                            <span>{place}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Hairline*/}
        <div className="apropos-head mt-16 flex flex-col justify-between gap-4 border-t border-[#173D55]/10 pt-6 sm:flex-row sm:items-center lg:mt-20">
          <p className="text-sm text-[#173D55]/75">
            <span className="font-semibold text-[#173D55]">
              Dr Bouchra El Berhichi
            </span>
            <span className="mx-2 text-[#173D55]/30">·</span>
            {APPROACH}
          </p>

          <a
            href={`tel:${PHONE_TEL}`}
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#1A73E8] transition-colors duration-200 hover:text-[#173D55]"
          >
            <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            <span>Prendre rendez-vous à Inezgane</span>
          </a>
        </div>
      </div>
    </section>
  );
}
