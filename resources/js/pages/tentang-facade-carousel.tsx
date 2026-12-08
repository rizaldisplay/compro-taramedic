import { useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import { ChevronLeft, ChevronRight, Info, Moon, Sun } from "lucide-react";
import dayFacadeImage from "@assets/1000818733_1796396198702900_1796434124007.jpg";
import nightFacadeImage from "@assets/289627264_1796396170822600_1796434124042.jpg";
import { LocalizedTree } from "@/lib/i18n";

const facadeSlides = [
  {
    key: "day",
    label: "DAYTIME FACADE VIEW",
    selectorLabel: "Day View",
    indicatorLabel: "Tampilkan fasad siang",
    alt: "Visualisasi fasad gedung PT Padat Karya Teknologi pada siang hari",
    description:
      "Representasi rancangan fasad bangunan dalam kondisi pencahayaan alami pada siang hari.",
    image: dayFacadeImage,
    Icon: Sun,
    objectPosition: "50% 51%",
  },
  {
    key: "night",
    label: "NIGHTTIME FACADE VIEW",
    selectorLabel: "Night View",
    indicatorLabel: "Tampilkan fasad malam",
    alt: "Visualisasi fasad gedung PT Padat Karya Teknologi pada malam hari",
    description:
      "Representasi rancangan fasad bangunan dengan konsep pencahayaan arsitektural pada malam hari.",
    image: nightFacadeImage,
    Icon: Moon,
    objectPosition: "50% 51%",
  },
] as const;

const facadeDisclaimer =
  "Visualisasi konseptual fasad gedung sebagai gambaran rancangan arsitektur.";

export function TentangFacadeCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const activeSlide = facadeSlides[activeIndex] ?? facadeSlides[0];
  const ActiveIcon = activeSlide.Icon;

  const goToSlide = (index: number) => {
    setActiveIndex(Math.max(0, Math.min(facadeSlides.length - 1, index)));
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goToSlide(activeIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goToSlide(activeIndex + 1);
    }
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    if (touch) touchStart.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStart.current;
    touchStart.current = null;
    const touch = event.changedTouches[0];
    if (!start || !touch) return;

    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;
    if (Math.abs(deltaX) < 44 || Math.abs(deltaX) <= Math.abs(deltaY)) return;
    goToSlide(activeIndex + (deltaX < 0 ? 1 : -1));
  };

  return (
    <LocalizedTree>
      <div className="min-w-0" data-testid="facade-showcase">
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Carousel fasad siang dan malam"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="group relative aspect-[5/4] touch-pan-y overflow-hidden rounded-[20px] bg-[#102A43] shadow-[0_18px_42px_-28px_rgba(16,45,73,.35)] outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-2"
          data-testid="facade-carousel"
        >
          {facadeSlides.map((slide, index) => {
            const isActive = index === activeIndex;
            return (
              <img
                key={slide.key}
                src={slide.image}
                alt={isActive ? slide.alt : ""}
                aria-hidden={!isActive}
                width={2048}
                height={2048}
                loading="lazy"
                decoding="async"
                draggable={false}
                style={{ objectPosition: slide.objectPosition }}
                className={`absolute inset-0 h-full w-full select-none object-cover transition-opacity duration-500 ease-in-out motion-reduce:transition-none ${
                  isActive ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
                data-testid={`facade-image-${slide.key}`}
              />
            );
          })}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#102A43]/25 via-transparent to-[#102A43]/15"
          />

          <div
            aria-live="polite"
            className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/30 bg-[#102A43]/75 px-3.5 py-2 text-[12px] font-semibold text-white shadow-sm backdrop-blur-sm sm:right-5 sm:top-5 sm:px-4 sm:text-[13px]"
            data-testid="facade-active-label"
          >
            <ActiveIcon aria-hidden="true" className="h-4 w-4" strokeWidth={2} />
            <span>{activeSlide.label}</span>
          </div>

          <button
            type="button"
            aria-label="Tampilan fasad sebelumnya"
            onClick={() => goToSlide(activeIndex - 1)}
            disabled={activeIndex === 0}
            className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/70 bg-white/90 text-[#19354A] shadow-md transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:left-5 sm:h-12 sm:w-12"
            data-testid="facade-previous"
          >
            <ChevronLeft aria-hidden="true" className="h-6 w-6" />
          </button>
          <button
            type="button"
            aria-label="Tampilan fasad berikutnya"
            onClick={() => goToSlide(activeIndex + 1)}
            disabled={activeIndex === facadeSlides.length - 1}
            className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/70 bg-white/90 text-[#19354A] shadow-md transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:right-5 sm:h-12 sm:w-12"
            data-testid="facade-next"
          >
            <ChevronRight aria-hidden="true" className="h-6 w-6" />
          </button>

          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1 sm:bottom-4">
            {facadeSlides.map((slide, index) => (
              <button
                key={slide.key}
                type="button"
                aria-label={slide.indicatorLabel}
                aria-current={index === activeIndex ? "true" : undefined}
                onClick={() => goToSlide(index)}
                className="grid h-10 w-10 place-items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                data-testid={`facade-indicator-${slide.key}`}
              >
                <span
                  aria-hidden="true"
                  className={`h-2.5 w-2.5 rounded-full border border-white transition-colors ${
                    index === activeIndex ? "bg-white" : "bg-white/35"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        <div
          className="mt-3 flex flex-wrap justify-center gap-2.5 sm:mt-4 sm:gap-3"
          role="group"
          aria-label="Pilih tampilan pencahayaan fasad"
        >
          {facadeSlides.map((slide, index) => {
            const Icon = slide.Icon;
            const isActive = index === activeIndex;
            return (
              <button
                key={slide.key}
                type="button"
                aria-pressed={isActive}
                onClick={() => goToSlide(index)}
                className={`inline-flex min-h-11 min-w-[136px] items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-2 sm:min-w-[136px] sm:px-5 sm:text-[14px] lg:min-w-[176px] ${
                  isActive
                    ? "border-[#01A5D0] bg-[#01A5D0] text-white"
                    : "border-[#9ED8E7] bg-white text-[#19354A] hover:bg-[#F0F9FC]"
                }`}
                data-testid={`facade-select-${slide.key}`}
              >
                <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.8} />
                {slide.selectorLabel}
              </button>
            );
          })}
        </div>

        <p className="sr-only" aria-live="polite" aria-atomic="true">
          {activeSlide.label}. {activeSlide.description}
        </p>

        <aside
          className="mt-3 grid grid-cols-[20px_minmax(0,1fr)] items-start gap-2.5 rounded-xl bg-[#EAF6FB] p-3 sm:mt-4 sm:grid-cols-[22px_minmax(0,1fr)] sm:gap-3 sm:p-3.5"
          data-testid="facade-disclaimer"
        >
          <Info
            aria-hidden="true"
            className="mt-0.5 h-5 w-5 text-[#01A5D0]"
            strokeWidth={1.8}
          />
          <p className="min-w-0 text-[12px] leading-[1.6] text-[#19354A] sm:text-[13px]">
            {facadeDisclaimer}
          </p>
        </aside>
      </div>
    </LocalizedTree>
  );
}
