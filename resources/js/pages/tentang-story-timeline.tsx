import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { translateCopy, useLocale } from "@/lib/i18n";
import { plannedRelease, storyMilestones } from "./tentang-story-timeline-data";

export function AboutStoryTimeline() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const locale = useLocale();
  const t = (copy: string) => translateCopy(copy, locale);
  const stageLabel = locale === "en" ? "Stage" : "Tahap";
  const timelineRef = useRef<HTMLDivElement>(null);
  const milestoneButtonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const selected = storyMilestones[selectedIndex];
  const counter = `${String(selectedIndex + 1).padStart(2, "0")} / ${String(storyMilestones.length).padStart(2, "0")}`;

  useEffect(() => {
    const timeline = timelineRef.current;
    const activeButton = milestoneButtonRefs.current[selectedIndex];

    if (!timeline || !activeButton || timeline.scrollWidth <= timeline.clientWidth) {
      return;
    }

    const timelineBounds = timeline.getBoundingClientRect();
    const activeBounds = activeButton.getBoundingClientRect();
    const isOutsideTimeline =
      activeBounds.left < timelineBounds.left || activeBounds.right > timelineBounds.right;

    if (isOutsideTimeline) {
      const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth";

      activeButton.scrollIntoView({
        behavior,
        block: "nearest",
        inline: "center",
      });
    }
  }, [selectedIndex]);

  return (
    <div className="mt-0" data-testid="about-story-timeline">
      <div
        ref={timelineRef}
        className="snap-x snap-mandatory overflow-x-auto overscroll-x-contain pt-2 pb-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0]"
        tabIndex={0}
        aria-label={locale === "en" ? "Choose a TARAMEDIC journey stage" : "Pilih tahap perjalanan TARAMEDIC"}
        data-testid="about-story-horizontal-scroller"
      >
        <ol
          aria-label={locale === "en" ? "Six stages in TARAMEDIC's journey" : "Enam tahap perjalanan TARAMEDIC"}
          className="relative flex w-max min-w-full md:w-full"
        >
          {storyMilestones.map(({ number, period, title, Icon }, index) => {
            const isActive = selectedIndex === index;
            const isProgressed = index < selectedIndex;

            return (
              <li
                key={number}
                data-about-reveal
                data-about-delay={index}
                className="relative w-[138px] flex-none snap-start md:w-auto md:flex-1"
              >
                {index < storyMilestones.length - 1 && (
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute left-1/2 top-[25px] z-0 h-0.5 w-full ${
                      isProgressed ? "bg-[#01A5D0]" : "bg-[#A9DCEB]"
                    }`}
                  />
                )}
                <button
                  ref={(element) => {
                    milestoneButtonRefs.current[index] = element;
                  }}
                  type="button"
                  aria-pressed={isActive}
                  aria-current={isActive ? "step" : undefined}
                  aria-controls="about-story-selected-detail"
                  aria-label={`${stageLabel} ${number}, ${t(period)}, ${t(title)}`}
                  onClick={() => setSelectedIndex(index)}
                  className="group flex min-h-[116px] w-full flex-col items-center px-2 pb-2 text-center outline-none focus-visible:rounded-xl focus-visible:ring-2 focus-visible:ring-[#01A5D0]"
                  data-testid={`about-story-trigger-${number}`}
                >
                  <span
                    className={`relative z-10 grid h-12 w-12 place-items-center rounded-full border-[1.5px] transition duration-200 motion-reduce:transition-none group-hover:scale-[1.05] ${
                      isActive
                        ? "border-[#01A5D0] bg-[#01A5D0] text-white shadow-[0_0_0_5px_rgba(1,165,208,.13)]"
                        : "border-[#01A5D0]/55 bg-white text-[#01A5D0] shadow-[0_0_0_4px_rgba(1,165,208,.07)] group-hover:border-[#01A5D0] group-hover:shadow-[0_0_0_6px_rgba(1,165,208,.12)]"
                    }`}
                  >
                    <Icon className="h-[22px] w-[22px]" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span className="mt-2 text-[11px] font-semibold leading-tight text-[#526A83]">
                    {t(period)}
                  </span>
                  <span
                    className={`mt-1 line-clamp-2 min-h-[30px] max-w-[160px] text-[11px] font-bold leading-tight ${
                      isActive ? "text-[#123653]" : "text-[#526A83]"
                    }`}
                  >
                    {t(title)}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <article
        id="about-story-selected-detail"
        role="region"
        aria-live="polite"
        aria-labelledby="about-story-selected-title"
        className="mt-2 overflow-hidden rounded-[18px] border border-[#01A5D0]/20 bg-white shadow-[0_10px_28px_-24px_rgba(18,54,83,.35)]"
        data-testid="about-story-selected-detail"
      >
        <div className="grid items-center md:grid-cols-[17%_49%_34%] lg:grid-cols-[14%_56%_30%]">
          <div className="flex flex-col justify-center gap-2 border-b border-[#E2EDF1] p-4 sm:p-5 md:border-b-0 md:px-2 md:py-3 lg:px-2 lg:py-4">
            <p className="flex min-h-10 w-fit items-center gap-2 rounded-full bg-[#F2F7FA] px-4 py-2 text-[13px] font-semibold text-[#31566F]">
              <CalendarDays className="h-5 w-5 shrink-0 text-[#01A5D0]" aria-hidden="true" />
              <span>{t(selected.period)}</span>
            </p>
          </div>

          <div className="border-b border-[#E2EDF1] px-4 py-4 sm:px-5 md:border-b-0 md:border-l md:px-4 md:py-3 lg:px-5 lg:py-4">
            <h2
              id="about-story-selected-title"
              className="text-[18px] font-bold leading-tight text-[#123653]"
            >
              {t(selected.title)}
            </h2>
            <p className="mt-1.5 text-[12px] font-normal leading-[1.5] text-[#123653] sm:text-[13px]">
              {t(selected.summary)}
            </p>
            <div className="mt-1.5 space-y-1.5 text-[12px] leading-[1.5] text-[#31566F] sm:text-[13px]">
              {selected.paragraphs.map((paragraph, index) => (
                <p key={`${selected.number}-${index}`}>{t(paragraph)}</p>
              ))}
            </div>

            {selected.number === "06" && (
              <div className="mt-2 rounded-[10px] border border-[#01A5D0]/25 bg-[#EAF8FC] p-2.5 text-[#123653]">
                <p className="text-[9px] font-bold uppercase tracking-[.12em] text-[#078FB4]">
                  {t("PELUNCURAN PRODUK TERENCANA")}
                </p>
                <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[.06em] text-[#526A83]">
                  {t("TARGET RILIS STABIL PERTAMA")}
                </p>
                <div className="mt-1.5 flex flex-wrap items-end justify-between gap-2 border-t border-[#01A5D0]/15 pt-1.5">
                  <p className="text-[15px] font-bold tracking-[.02em]">
                    {plannedRelease.productName}
                  </p>
                  <p className="text-[14px] font-bold tracking-[.06em] text-[#078FB4]">
                    {plannedRelease.version}
                  </p>
                </div>
                <p className="mt-1 text-[11px] leading-[1.45] text-[#31566F]">
                  {t("Solusi digital untuk mendukung pengelolaan pelayanan dan operasional klinik.")}
                </p>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-2 p-4 sm:p-5 md:flex-col md:gap-2 md:border-l md:border-[#E2EDF1] md:px-2 md:py-3 lg:flex-row lg:gap-2.5 lg:px-4 lg:py-4">
            <p
              className="text-[12px] font-bold tabular-nums text-[#526A83]"
               aria-label={locale === "en" ? "Current stage number" : "Nomor tahap aktif"}
            >
              {counter}
            </p>
            <nav className="flex items-center gap-2" aria-label={locale === "en" ? "Stage navigation" : "Navigasi tahap"}>
              <button
                type="button"
                disabled={selectedIndex === 0}
                onClick={() => setSelectedIndex((index) => Math.max(0, index - 1))}
                aria-label={locale === "en" ? "Previous stage" : "Tahap sebelumnya"}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#01A5D0]/40 bg-white px-2.5 text-[10px] font-bold text-[#123653] transition-colors hover:bg-[#F0FAFC] disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] md:px-2 lg:px-2.5"
                data-testid="about-story-previous"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                {t("Sebelumnya")}
              </button>
              <button
                type="button"
                disabled={selectedIndex === storyMilestones.length - 1}
                onClick={() =>
                  setSelectedIndex((index) => Math.min(storyMilestones.length - 1, index + 1))
                }
                aria-label={locale === "en" ? "Next stage" : "Tahap berikutnya"}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[#01A5D0] px-2.5 text-[10px] font-bold text-white transition-colors hover:bg-[#078FB4] disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-2 md:px-2 lg:px-2.5"
                data-testid="about-story-next"
              >
                {t("Berikutnya")}
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </nav>
          </div>
        </div>
      </article>

    </div>
  );
}
