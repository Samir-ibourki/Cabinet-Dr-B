import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight, Phone, Plus, Send, X } from "lucide-react";
import { FAQS, PHONE_TEL } from "../utils/utils";

gsap.registerPlugin(ScrollTrigger);

function buildWhatsAppLink(message) {
  const digits = PHONE_TEL.replace(/\D/g, "");
  const intlNumber = digits.startsWith("0") ? `212${digits.slice(1)}` : digits;
  const text = encodeURIComponent(
    message?.trim()
      ? `Bonjour, j'ai une question : ${message.trim()}`
      : "Bonjour, je souhaite obtenir des renseignements.",
  );
  return `https://wa.me/${intlNumber}?text=${text}`;
}

export default function FAQ() {
  const sectionRef = useRef(null);
  const [openIndex, setOpenIndex] = useState(0);
  const [question, setQuestion] = useState("");

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 88%",
            once: true,
          },
        });

        tl.from(".faq-head", {
          y: 24,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          clearProps: "all",
        })
          .from(
            ".faq-item",
            {
              y: 22,
              opacity: 0,
              duration: 0.6,
              stagger: 0.07,
              clearProps: "all",
            },
            "-=0.45",
          )
          .from(
            ".faq-side",
            {
              y: 24,
              opacity: 0,
              duration: 0.7,
              clearProps: "all",
            },
            "-=0.5",
          );
      },
      sectionRef,
    );

    const refreshId = setTimeout(() => ScrollTrigger.refresh(), 250);

    return () => {
      clearTimeout(refreshId);
      mm.revert();
    };
  }, []);
  const handlePrev = () => {
    setOpenIndex((prev) =>
      prev === null ? 0 : (prev - 1 + FAQS.length) % FAQS.length,
    );
  };

  const handleNext = () => {
    setOpenIndex((prev) => (prev === null ? 0 : (prev + 1) % FAQS.length));
  };

  const handleAskSubmit = (e) => {
    e.preventDefault();
    window.open(buildWhatsAppLink(question), "_blank", "noopener,noreferrer");
  };

  return (
    <section
      ref={sectionRef}
      id="faq"
      className="relative overflow-hidden bg-canvas py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-360 px-6 sm:px-10 lg:px-16">
        {/* Centered Header */}
        <div className="mx-auto max-w-5xl text-center">
          <div className="faq-head inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#173D55]/60">
            <span className="size-1.5 rounded-full bg-[#2C7DA0]" />
            FAQ
          </div>

          <h2 className="faq-head mt-5 text-2xl font-semibold leading-[1.15] tracking-tight text-[#173D55] sm:text-5xl lg:text-[3.25rem]">
            Questions fréquentes{" "}
            <span className="text-[#173D55]/50">&amp; réponses claires</span>
          </h2>

          <p className="faq-head mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#173D55]/70 sm:text-lg">
            Retrouvez les réponses pratiques avant votre consultation ou{" "}
            <a
              href={`tel:${PHONE_TEL}`}
              className="font-semibold text-[#2C7DA0] underline decoration-[#2C7DA0]/40 underline-offset-4 transition-colors hover:text-[#173D55]"
            >
              appelez le cabinet
            </a>{" "}
            pour toute demande particulière.
          </p>
        </div>

        {/* 2-Column Content */}
        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          {/* Left*/}
          <div className="lg:col-span-7">
            <div className="faq-list space-y-3.5">
              {FAQS.map((item, idx) => {
                const isOpen = openIndex === idx;

                return (
                  <div
                    key={item.q}
                    className={`faq-item rounded-2xl border bg-white transition-[border-color,box-shadow] duration-300 ${
                      isOpen
                        ? "border-[#2C7DA0]/25 shadow-[0_12px_32px_rgba(23,61,85,0.08)]"
                        : "border-[#173D55]/6 shadow-[0_6px_20px_rgba(23,61,85,0.04)] hover:border-[#2C7DA0]/20"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left sm:px-7 sm:py-5"
                    >
                      <span className="text-base font-medium text-[#173D55] sm:text-[1.0625rem]">
                        {item.q}
                      </span>

                      <span
                        aria-hidden="true"
                        className={`inline-flex size-9 shrink-0 items-center justify-center rounded-full text-white shadow-sm transition-[background-color,transform] duration-300 ${
                          isOpen
                            ? "rotate-45 bg-[#173D55]"
                            : "bg-[#2C7DA0] hover:bg-[#173D55]"
                        }`}
                      >
                        <Plus className="size-4" strokeWidth={2.5} />
                      </span>
                    </button>

                    {/* smooth transition */}
                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="border-t border-[#173D55]/6 px-6 pb-5 pt-4 text-sm leading-relaxed text-[#173D55]/75 sm:px-7 sm:text-base">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Prev / Next Controls */}
            <div className="mt-7 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Question précédente"
                className="inline-flex size-9 items-center justify-center rounded-full bg-[#2C7DA0] text-white shadow-sm transition-transform duration-200 hover:-translate-x-0.5 hover:bg-[#173D55]"
              >
                <ChevronLeft className="size-4" strokeWidth={2.25} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Question suivante"
                className="inline-flex size-9 items-center justify-center rounded-full bg-[#2C7DA0] text-white shadow-sm transition-transform duration-200 hover:translate-x-0.5 hover:bg-[#173D55]"
              >
                <ChevronRight className="size-4" strokeWidth={2.25} />
              </button>
            </div>
          </div>

          {/* Right: Ask Box with Perfect Centered Circle */}
          <div className="faq-side flex flex-col items-center rounded-3xl border border-[#173D55]/6 bg-white p-8 text-center shadow-[0_12px_36px_rgba(23,61,85,0.06)] sm:p-10 lg:col-span-5">
            {/* Perfect Circle + Centered "?" */}
            <div className="flex size-28 items-center justify-center rounded-full bg-surface-tint ring-8 ring-[#F5F8FA]">
              <span className="select-none bg-linear-to-b from-[#0EA5E9] to-[#173D55] bg-clip-text text-6xl font-extrabold leading-none text-transparent">
                ?
              </span>
            </div>

            <h3 className="mt-6 text-2xl font-semibold tracking-tight text-[#173D55]">
              Une autre question ?
            </h3>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#173D55]/65">
              Écrivez votre question ci-dessous, notre équipe vous répondra
              rapidement sur WhatsApp.
            </p>

            {/* Input + Clear + Glowing Send Button */}
            <form onSubmit={handleAskSubmit} className="mt-7 w-full max-w-sm">
              <div className="text-left">
                <label
                  htmlFor="faq-custom-question"
                  className="text-xs font-medium text-[#173D55]/70"
                >
                  Votre message
                </label>
                <div className="relative mt-2">
                  <input
                    id="faq-custom-question"
                    type="text"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="Ex : Quels sont les horaires d'ouverture ?"
                    className="h-11 w-full rounded-xl border border-[#173D55]/15 bg-[#F8FAFC] pl-4 pr-10 text-sm text-[#173D55] placeholder:text-[#173D55]/40 focus:border-[#2C7DA0] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2C7DA0]/15"
                  />
                  {question && (
                    <button
                      type="button"
                      onClick={() => setQuestion("")}
                      aria-label="Effacer le texte"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#173D55]/40 transition-colors hover:text-[#173D55]"
                    >
                      <X className="size-4" />
                    </button>
                  )}
                </div>
              </div>

              <div className="mt-6 flex flex-col items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-linear-to-r from-[#2C7DA0] to-[#0EA5E9] px-8 text-sm font-semibold text-white shadow-[0_10px_25px_rgba(14,165,233,0.35)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_rgba(14,165,233,0.45)]"
                >
                  <Send className="size-4" strokeWidth={2} />
                  Envoyer
                </button>

                <a
                  href={`tel:${PHONE_TEL}`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#173D55]/60 transition-colors hover:text-[#173D55]"
                >
                  <Phone className="size-3.5" />
                  Ou appelez directement le cabinet
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
