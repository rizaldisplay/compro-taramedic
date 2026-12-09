import { useEffect, useState } from "react";
import { Cookie, Settings2, ShieldCheck } from "lucide-react";
import { LocalizedLink, useLocale } from "@/lib/i18n";

export const COOKIE_CONSENT_KEY = "taramedic-cookie-consent";

export type CookieConsentState = {
  essential: true;
  analytics: boolean;
  decidedAt: string;
};

export function readCookieConsent(): CookieConsentState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookieConsentState>;
    if (typeof parsed.analytics !== "boolean") return null;
    return {
      essential: true,
      analytics: parsed.analytics,
      decidedAt: typeof parsed.decidedAt === "string" ? parsed.decidedAt : "",
    };
  } catch {
    return null;
  }
}

export function CookieConsentBanner({
  onConsentChange,
}: {
  onConsentChange?: (consent: CookieConsentState) => void;
}) {
  const locale = useLocale();
  const en = locale === "en";
  const [visible, setVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true);

  useEffect(() => {
    const existing = readCookieConsent();
    if (!existing) {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  const saveConsent = (analytics: boolean) => {
    const state: CookieConsentState = {
      essential: true,
      analytics,
      decidedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
    onConsentChange?.(state);
    setVisible(false);
  };

  return (
    <aside
      role="dialog"
      aria-live="polite"
      aria-label={en ? "Cookie and privacy preferences" : "Preferensi cookie dan privasi"}
      className="fixed bottom-4 left-4 right-4 z-40 rounded-2xl border border-[#DCEAF1] bg-white p-4 shadow-[0_20px_50px_-15px_rgba(16,45,73,0.32)] sm:bottom-6 sm:left-6 sm:right-auto sm:w-[440px] sm:p-5"
      data-testid="cookie-consent-banner"
    >
      <div className="flex items-start gap-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#EAF8FC] text-[#01A5D0]">
          <Cookie className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="text-[14px] font-bold text-[#102D49]">
            {en ? "Cookies & Data Privacy Notice" : "Pemberitahuan Cookie & Privasi Data"}
          </h2>
          <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#526A83]">
            {en
              ? "TARAMEDIC uses essential cookies/local storage for language preferences and form security, as well as optional visit analytics to improve our website experience. "
              : "TARAMEDIC menggunakan cookie dan penyimpanan lokal esensial untuk preferensi bahasa serta keamanan formulir, dan analitik kunjungan opsional untuk meningkatkan kualitas layanan website. "}
            <LocalizedLink
              href="/kebijakan-privasi"
              className="font-semibold text-[#078FB4] underline underline-offset-2 hover:text-[#0759A6]"
            >
              {en ? "Privacy Policy" : "Kebijakan Privasi"}
            </LocalizedLink>
            .
          </p>
        </div>
      </div>

      {showDetails && (
        <div className="mt-3.5 space-y-2.5 rounded-xl border border-[#E2EEF4] bg-[#F8FCFE] p-3 text-[12px]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="flex items-center gap-1.5 font-semibold text-[#102D49]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#01A5D0]" aria-hidden="true" />
                {en ? "Essential Cookies" : "Cookie Esensial"}
              </p>
              <p className="mt-0.5 text-[11.5px] text-[#526A83]">
                {en
                  ? "Required for language selection, CSRF security, and core navigation."
                  : "Diperlukan untuk pilihan bahasa, keamanan CSRF, dan fungsi dasar situs."}
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-[#E5F7FB] px-2.5 py-0.5 text-[10.5px] font-bold text-[#075978]">
              {en ? "Always On" : "Selalu Aktif"}
            </span>
          </div>

          <label className="flex cursor-pointer items-start justify-between gap-3 border-t border-[#E2EEF4] pt-2.5">
            <div>
              <p className="font-semibold text-[#102D49]">
                {en ? "Visit Analytics" : "Analitik Kunjungan"}
              </p>
              <p className="mt-0.5 text-[11.5px] text-[#526A83]">
                {en
                  ? "Helps us understand which pages are most helpful for visitors."
                  : "Membantu kami memahami halaman yang paling bermanfaat bagi pengunjung."}
              </p>
            </div>
            <input
              type="checkbox"
              checked={analyticsEnabled}
              onChange={(e) => setAnalyticsEnabled(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-[#01A5D0]"
            />
          </label>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => setShowDetails((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-[12px] font-medium text-[#526A83] transition hover:bg-[#F5FAFC] hover:text-[#102D49]"
          data-testid="button-cookie-customize"
        >
          <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
          {en ? "Settings" : "Pengaturan"}
        </button>

        {showDetails ? (
          <button
            type="button"
            onClick={() => saveConsent(analyticsEnabled)}
            className="rounded-lg bg-[#01A5D0] px-3.5 py-2 text-[12px] font-semibold text-white transition hover:bg-[#078FB4]"
            data-testid="button-cookie-save"
          >
            {en ? "Save Preferences" : "Simpan Preferensi"}
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={() => saveConsent(false)}
              className="rounded-lg border border-[#DCEAF1] bg-white px-3 py-2 text-[12px] font-semibold text-[#102D49] transition hover:bg-[#F5FAFC]"
              data-testid="button-cookie-essential"
            >
              {en ? "Essential Only" : "Hanya Esensial"}
            </button>
            <button
              type="button"
              onClick={() => saveConsent(true)}
              className="rounded-lg bg-[#01A5D0] px-3.5 py-2 text-[12px] font-semibold text-white transition hover:bg-[#078FB4]"
              data-testid="button-cookie-accept"
            >
              {en ? "Accept All" : "Terima Semua"}
            </button>
          </>
        )}
      </div>
    </aside>
  );
}
