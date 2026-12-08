import { img } from "@/components/site/brand";
import { useLocale } from "@/lib/i18n";

type FaqMasterIllustrationProps = {
  className: string;
  dataTestId: string;
};

export function FaqMasterIllustration({
  className,
  dataTestId,
}: FaqMasterIllustrationProps) {
  const locale = useLocale();

  return (
    <img
      alt={locale === "en" ? "TARAMEDIC support staff answering questions at a laptop" : "Staf TARAMEDIC menjawab pertanyaan di depan laptop"}
      className={`block h-auto object-contain ${className}`}
      decoding="async"
      height={1024}
      loading="lazy"
      src={img("faq-paramedic-desk.webp")}
      data-testid={dataTestId}
      width={1536}
    />
  );
}
