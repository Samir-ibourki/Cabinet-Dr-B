import { ArrowRight, Clock, MapPin } from "lucide-react";
import bg from "../assets/hero.jpg";
import {
  ADDRESS_LINES,
  HOURS,
  MAPS_DIRECTIONS,
  WHATSAPP_MSG,
  WHATSAPP_NUMBER,
} from "../utils/utils";

const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, "")}?text=${encodeURIComponent(WHATSAPP_MSG)}`;
const weekdayHours = HOURS[0];

export default function Hero() {
  return (
    <section
      id="accueil"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-canvas"
    >
      {/* Background */}
      <img
        src={bg}
        alt=""
        width="2752"
        height="1536"
        fetchPriority="high"
        aria-hidden="true"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[68%_center] xl:object-[72%_center]"
      />

    

      {/* Content – higher placement, better balance */}
      <div className="relative mx-auto flex w-full max-w-300 flex-1 flex-col justify-center px-5 pt-24 pb-16 sm:px-8 sm:pt-28 sm:pb-20 xl:px-12 xl:pt-32 xl:pb-24">
        <div className="max-w-xl xl:max-w-lg">
          {/* Specialty label */}
          <p className="text-[13px] font-medium tracking-wide text-ink-secondary/90 sm:text-sm">
            Pneumologie &amp; Allergologie · Inezgane
          </p>

          {/* Hero name – one clear focal point */}
          <h1 className="mt-4 text-[2.5rem] font-bold leading-[1.1] tracking-[-0.03em] text-ink sm:mt-5 sm:text-5xl xl:text-[3.5rem] xl:leading-[1.08]">
            Dr Bouchra
            <span className="block">El Berhichi</span>
          </h1>

          {/* Value prop – short and calm */}
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ink-secondary sm:mt-6 sm:text-base sm:leading-relaxed">
            Une écoute attentive, des examens sur place et des explications
            claires pour votre santé respiratoire.
          </p>

          {/* Actions – primary first, secondary quiet */}
          <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:items-center">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-action px-6 text-[15px] font-semibold text-action-ink transition-colors duration-150 hover:bg-action-hover"
            >
              Prendre rendez-vous
              <ArrowRight
                className="size-4"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </a>

            <a
              href={MAPS_DIRECTIONS}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border/80 bg-surface/60 px-5 text-[15px] font-medium text-ink backdrop-blur-sm transition-colors duration-150 hover:bg-surface"
            >
              <MapPin className="size-4" strokeWidth={1.5} aria-hidden="true" />
              Itinéraire
            </a>
          </div>

          {/* Quiet meta – location + hours */}
          <div className="mt-10 flex flex-col gap-3 border-t border-border/60 pt-6 text-[13px] text-ink-secondary sm:mt-12 sm:flex-row sm:items-center sm:gap-8 sm:pt-7">
            <div className="flex items-start gap-2.5">
              <MapPin
                className="mt-0.5 size-3.5 shrink-0 text-ink-muted"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span>
                {ADDRESS_LINES[0]}, Inezgane
                <span className="block text-ink-muted">
                  4ᵉ étage · avec ascenseur
                </span>
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <Clock
                className="size-3.5 shrink-0 text-ink-muted"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span>
                {weekdayHours.day} · {weekdayHours.time}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
