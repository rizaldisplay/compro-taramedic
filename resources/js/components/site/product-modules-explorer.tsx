import { useEffect, useRef, useState } from "react";
import { LocalizedTree } from "@/lib/i18n";
import { ChevronDown, Maximize2, Monitor, X } from "lucide-react";
import { type Content } from "@/lib/api-client";
import { mediaUrl, metaStr } from "@/lib/content";
import { PRODUCT_MODULE_CATEGORIES } from "@/lib/product-modules";
import { InteractiveDashboardPreview } from "@/components/site/interactive-dashboard-preview";
import { InteractiveOutpatientRegistrationPreview } from "@/components/site/interactive-outpatient-registration-preview";
import {
  InteractiveQueueMachinePreview,
  type QueueRegistrationTypeId,
} from "@/components/site/interactive-queue-machine-preview";
import { InteractiveQueueDisplayPreview } from "@/components/site/interactive-queue-display-preview";
import { InteractiveNurseExamPreview } from "@/components/site/interactive-nurse-exam-preview";
import { InteractiveDoctorExamPreview } from "@/components/site/interactive-doctor-exam-preview";
import { InteractivePharmacyPreview } from "@/components/site/interactive-pharmacy-preview";
import { InteractiveLaboratoryPreview } from "@/components/site/interactive-laboratory-preview";
import { InteractiveRadiologyPreview } from "@/components/site/interactive-radiology-preview";
import { InteractiveApprovalPreview } from "@/components/site/interactive-approval-preview";
import { PurchaseOrderPreview } from "@/components/site/purchase-order-preview";
import {
  ProductPreviewFrameHeader,
  ProductPreviewNotices,
} from "@/components/site/product-preview-notices";

const MARKETING_CATEGORY_LABELS: Record<string, string> = {
  "manajemen-persetujuan": "Persetujuan & Alur Kerja",
  "logistik-pengadaan": "Pengadaan & Persediaan",
  "master-data": "Data & Organisasi Klinik",
  sistem: "Pengaturan & Hak Akses",
};

export function ProductModulesExplorer({
  screenshots,
}: {
  screenshots: Content[];
}) {
  const [activeCategorySlug, setActiveCategorySlug] = useState(
    PRODUCT_MODULE_CATEGORIES[0].slug,
  );
  const [activeModuleSlug, setActiveModuleSlug] = useState(
    PRODUCT_MODULE_CATEGORIES[0].modules[0].slug,
  );
  const [expandedModuleSlug, setExpandedModuleSlug] = useState<string | null>(
    null,
  );
  const [activeSubmodule, setActiveSubmodule] = useState<string | null>(null);
  const [queueMachineSelection, setQueueMachineSelection] =
    useState<QueueRegistrationTypeId | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [failedScreenshotId, setFailedScreenshotId] = useState<number | null>(
    null,
  );
  const lightboxRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const activeCategory =
    PRODUCT_MODULE_CATEGORIES.find(
      (category) => category.slug === activeCategorySlug,
    ) ?? PRODUCT_MODULE_CATEGORIES[0];
  const activeModule =
    activeCategory.modules.find((module) => module.slug === activeModuleSlug) ??
    activeCategory.modules[0];
  const activeCategoryLabel =
    MARKETING_CATEGORY_LABELS[activeCategory.slug] ?? activeCategory.title;
  const screenshot =
    screenshots.find((item) => {
      const assignedModule = metaStr(item, "module");
      return (
        assignedModule === activeModule.slug ||
        assignedModule === activeModule.title
      );
    }) ?? null;
  const hasScreenshot =
    screenshot !== null && screenshot.id !== failedScreenshotId;
  const screenshotAlt =
    metaStr(screenshot, "alt") ??
    `Tampilan aplikasi TARAMEDIC — ${activeModule.title}`;
  const isQueueMachinePreview =
    activeModule.slug === "antrean-publik" &&
    activeSubmodule === "Mesin Antrean";
  const isQueueDisplayPreview =
    activeModule.slug === "antrean-publik" &&
    activeSubmodule === "Layar Antrean";
  const isNurseExamPreview =
    activeModule.slug === "pelayanan-klinis" &&
    activeSubmodule === "Pemeriksaan Perawat";
  const isDoctorExamPreview =
    activeModule.slug === "pelayanan-klinis" &&
    activeSubmodule === "Pemeriksaan Dokter";
  const isPharmacyPreview =
    activeModule.slug === "farmasi" &&
    activeSubmodule === "Pelayanan Resep";
  const isLaboratoryPreview = activeModule.slug === "laboratorium";
  const isRadiologyPreview = activeModule.slug === "radiologi";
  const isApprovalPreview =
    activeModule.slug === "pusat-persetujuan" &&
    (activeSubmodule === "Kotak Persetujuan" ||
      activeSubmodule === "Alur Persetujuan");
  const isPurchaseOrderPreview =
    activeModule.slug === "pembelian-pengadaan";
  const isQueueKioskPreview =
    isQueueMachinePreview || isQueueDisplayPreview;
  const previewModuleTitle = isPurchaseOrderPreview
    ? "Pesanan Pembelian (PO)"
    : isQueueMachinePreview
    ? "Mesin Antrean"
    : isQueueDisplayPreview
      ? "Layar Antrean"
      : isNurseExamPreview
        ? "Pemeriksaan Perawat"
        : isDoctorExamPreview
          ? "Pemeriksaan Dokter"
      : isPharmacyPreview
        ? "Pelayanan Resep"
      : isLaboratoryPreview
        ? "Pelayanan Laboratorium"
      : isApprovalPreview
        ? activeSubmodule!
      : activeModule.title;

  const selectCategory = (categorySlug: string) => {
    const category =
      PRODUCT_MODULE_CATEGORIES.find((item) => item.slug === categorySlug) ??
      PRODUCT_MODULE_CATEGORIES[0];
    setActiveCategorySlug(category.slug);
    setActiveModuleSlug(category.modules[0].slug);
    setExpandedModuleSlug(null);
    setActiveSubmodule(null);
    setQueueMachineSelection(null);
  };

  const openLightbox = () => {
    if (hasScreenshot || isQueueKioskPreview || isNurseExamPreview || isDoctorExamPreview || isPharmacyPreview || isLaboratoryPreview || isRadiologyPreview || isApprovalPreview || isPurchaseOrderPreview) setLightboxOpen(true);
  };

  useEffect(() => {
    if (!lightboxOpen) return;

    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxOpen(false);
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = lightboxRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) {
        event.preventDefault();
        lightboxRef.current?.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [lightboxOpen]);

  return (
    <LocalizedTree>
    <section
      aria-labelledby="product-modules-title"
      className="scroll-mt-24 bg-white py-14 sm:py-16 lg:py-20"
      data-testid="section-product-modules"
      id="product-modules"
    >
      <div className="tm-container">
        <header className="mx-auto max-w-[850px] text-center">
          <p
            className="text-[11px] font-bold uppercase tracking-[.16em] text-[#01A5D0] sm:text-[12px]"
            data-testid="text-product-modules-eyebrow"
          >
            FITUR MODUL TARAMEDIC
          </p>
          <h2
            className="mt-2 text-[26px] font-bold leading-tight tracking-[-.02em] text-[#102D4D] sm:text-[32px] lg:text-[36px]"
            data-testid="title-product-modules"
            id="product-modules-title"
          >
            Ekosistem Modul Klinik Terintegrasi
          </h2>
          <p
            className="mx-auto mt-3 max-w-[760px] text-[13px] leading-[1.65] text-[#60758A] sm:text-[14px]"
            data-testid="text-product-modules-description"
          >
            TARAMEDIC menghadirkan ekosistem modul digital untuk mendukung
            pengelolaan administrasi, pelayanan medis, rekam medis elektronik,
            farmasi, serta operasional klinik. Pengembangan modul berlangsung
            secara berkelanjutan mengikuti kebutuhan layanan kesehatan.
          </p>
        </header>

        <nav
          aria-label="Kategori modul TARAMEDIC"
          className="mt-7 flex snap-x snap-mandatory gap-2 overflow-x-auto pb-2 [scrollbar-width:thin] sm:gap-3 lg:grid lg:grid-cols-6 lg:overflow-visible lg:pb-0"
          data-testid="nav-product-module-categories"
        >
          {PRODUCT_MODULE_CATEGORIES.map((category) => {
            const Icon = category.icon;
            const isActive = activeCategory.slug === category.slug;
            return (
              <button
                key={category.slug}
                aria-pressed={isActive}
                className={`flex min-h-[76px] w-[138px] shrink-0 snap-start flex-col items-center justify-center gap-1.5 rounded-[11px] border px-2 py-2.5 text-center transition-[background-color,border-color,color] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-2 sm:w-[156px] lg:w-auto ${
                  isActive
                    ? "border-[#01A5D0] bg-[#EAF8FC] text-[#102D4D]"
                    : "border-[#DCEAF2] bg-white text-[#102D4D] hover:border-[#01A5D0] hover:bg-[#F7FCFD]"
                }`}
                data-testid={`button-product-category-${category.slug}`}
                onClick={() => selectCategory(category.slug)}
                type="button"
              >
                <Icon
                  aria-hidden="true"
                  className="h-[23px] w-[23px] shrink-0 text-[#01A5D0]"
                  strokeWidth={1.7}
                />
                <span className="text-[11px] font-semibold leading-[1.2] sm:text-[12px]">
                  {MARKETING_CATEGORY_LABELS[category.slug] ?? category.title}
                </span>
              </button>
            );
          })}
        </nav>

        <div className="mt-4 grid overflow-hidden rounded-[15px] border border-[#DCEAF2] bg-white shadow-[0_12px_30px_-26px_rgba(16,45,73,.4)] md:grid-cols-[minmax(220px,29%)_minmax(0,1fr)]">
          <aside className="min-w-0 border-b border-[#DCEAF2] p-4 sm:p-5 md:border-b-0 md:border-r">
            <h3
              className="text-[13px] font-bold text-[#102D4D] sm:text-[14px]"
              data-testid="text-active-module-category"
              aria-live="polite"
            >
              Modul dalam {activeCategoryLabel}
            </h3>
            <nav
              aria-label={`Modul dalam ${activeCategoryLabel}`}
              className="mt-3 flex snap-x snap-mandatory gap-2 overflow-x-auto pb-2 [scrollbar-width:thin] md:flex-col md:gap-0 md:overflow-visible md:pb-0"
              data-testid="nav-product-modules"
            >
              {activeCategory.modules.map((module) => {
                const Icon = module.icon;
                const isActive = activeModule.slug === module.slug;
                const isExpanded = expandedModuleSlug === module.slug;
                return (
                  <div
                    className="min-w-0 shrink-0 md:w-full"
                    key={module.slug}
                  >
                    <button
                      aria-pressed={isActive}
                      aria-expanded={
                        module.children?.length ? isExpanded : undefined
                      }
                      className={`flex min-h-[42px] w-max min-w-max snap-start items-center gap-2.5 rounded-lg border px-3 py-2 text-left text-[12px] transition-[background-color,border-color,color] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#01A5D0] sm:text-[13px] md:min-h-[39px] md:w-full md:min-w-0 md:rounded-none md:border-x-0 md:border-t-0 md:px-2.5 md:last:border-b-0 ${
                        isActive
                          ? "border-[#BFE6F0] bg-[#EAF8FC] font-semibold text-[#102D4D] md:border-transparent md:rounded-[8px]"
                          : "border-[#DCEAF2] text-[#344E67] hover:border-[#01A5D0] hover:bg-[#F5FAFC] md:border-b-[#EDF3F6]"
                      }`}
                      data-testid={`button-product-module-${module.slug}`}
                      onClick={() => {
                        setActiveModuleSlug(module.slug);
                        setActiveSubmodule(null);
                        if (module.slug !== "antrean-publik") {
                          setQueueMachineSelection(null);
                        }
                        if (module.children?.length) {
                          setExpandedModuleSlug(isExpanded ? null : module.slug);
                        } else {
                          setExpandedModuleSlug(null);
                        }
                      }}
                      type="button"
                    >
                      <Icon
                        aria-hidden="true"
                        className={`h-[17px] w-[17px] shrink-0 ${
                          isActive ? "text-[#01A5D0]" : "text-[#6C8296]"
                        }`}
                        strokeWidth={1.7}
                      />
                      <span className="min-w-0">{module.title}</span>
                      {module.children?.length ? (
                        <ChevronDown
                          aria-hidden="true"
                          className={`ml-auto h-4 w-4 shrink-0 transition-transform ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        />
                      ) : null}
                    </button>
                    {module.children?.length && isExpanded ? (
                      <div
                        aria-label={`Submenu ${module.title}`}
                          className="ml-5 hidden border-l border-[#DCEAF2] pl-3 md:block"
                        data-testid={`nav-product-submodules-${module.slug}`}
                      >
                        {module.children.map((child) => {
                          const childSlug = child
                            .toLowerCase()
                            .replace(/[^a-z0-9]+/g, "-")
                            .replace(/(^-|-$)/g, "");
                          const childIsActive = activeSubmodule === child;
                          return (
                            <button
                              aria-current={childIsActive ? "page" : undefined}
                              className={`flex min-h-[34px] w-full items-center gap-2 rounded-md px-2 text-left text-[11px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] sm:text-[12px] ${
                                childIsActive
                                  ? "bg-[#F1FAFC] font-semibold text-[#168FA5]"
                                  : "text-[#71818D] hover:bg-[#F5FAFC] hover:text-[#344E67]"
                              }`}
                              data-testid={`button-product-submodule-${childSlug}`}
                              key={child}
                              onClick={() => {
                                setActiveModuleSlug(module.slug);
                                setActiveSubmodule(child);
                                setExpandedModuleSlug(module.slug);
                              }}
                              type="button"
                            >
                              <span
                                aria-hidden="true"
                                className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                                  childIsActive
                                    ? "bg-[#01A5D0]"
                                    : "bg-[#A5B0B8]"
                                }`}
                              />
                              {child}
                            </button>
                          );
                        })}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </nav>
            {activeModule.children?.length &&
            expandedModuleSlug === activeModule.slug ? (
              <div
                aria-label={`Submenu ${activeModule.title}`}
                className="mt-2 flex flex-col gap-1 md:hidden"
                data-testid={`nav-product-submodules-mobile-${activeModule.slug}`}
              >
                {activeModule.children.map((child) => {
                  const childSlug = child
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, "-")
                    .replace(/(^-|-$)/g, "");
                  const childIsActive = activeSubmodule === child;
                  return (
                    <button
                      aria-current={childIsActive ? "page" : undefined}
                      className={`flex min-h-[36px] w-full items-center gap-2 rounded-md px-3 text-left text-[12px] ${
                        childIsActive
                          ? "bg-[#F1FAFC] font-semibold text-[#168FA5]"
                          : "text-[#71818D] hover:bg-[#F5FAFC] hover:text-[#344E67]"
                      }`}
                      data-testid={`button-product-submodule-mobile-${childSlug}`}
                      key={child}
                      onClick={() => {
                        setActiveSubmodule(child);
                        setExpandedModuleSlug(activeModule.slug);
                      }}
                      type="button"
                    >
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                          childIsActive ? "bg-[#01A5D0]" : "bg-[#A5B0B8]"
                        }`}
                      />
                      {child}
                    </button>
                  );
                })}
              </div>
            ) : null}
          </aside>

          <div className="min-w-0 p-4 sm:p-5 lg:p-6">
            {activeModule.slug === "dasbor" ? (
              <div className="relative overflow-hidden rounded-[12px] border border-[#DCEAF2] bg-[#F7FAFC] shadow-[0_12px_34px_-28px_rgba(16,45,73,.45)]">
                <ProductPreviewFrameHeader title={activeModule.title} />
                <div
                  className="relative aspect-video w-full"
                  data-testid="dashboard-preview-frame"
                >
                  <InteractiveDashboardPreview
                    onToggleExpand={() => setLightboxOpen(true)}
                  />
                  <button
                    aria-label="Perbesar preview Dasbor"
                    className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full border border-[#DCEAF2] bg-white/95 text-[#102D4D] shadow-sm transition hover:bg-[#EAF8FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0]"
                    data-testid="button-expand-dashboard-preview"
                    onClick={() => setLightboxOpen(true)}
                    title="Layar penuh"
                    type="button"
                  >
                    <Maximize2 aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
                  </button>
                </div>
              </div>
            ) : activeModule.slug === "administrasi" ? (
              <div className="relative overflow-hidden rounded-[12px] border border-[#DCEAF2] bg-[#F7FAFC] shadow-[0_12px_34px_-28px_rgba(16,45,73,.45)]">
                <ProductPreviewFrameHeader title={activeModule.title} />
                <div
                  className="relative aspect-video w-full"
                  data-testid="outpatient-registration-preview-frame"
                >
                  <InteractiveOutpatientRegistrationPreview
                    onToggleExpand={() => setLightboxOpen((open) => !open)}
                  />
                  <button
                    aria-label="Perbesar preview Pendaftaran Rajal"
                    className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full border border-[#DCEAF2] bg-white/95 text-[#102D4D] shadow-sm transition hover:bg-[#EAF8FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0]"
                    data-testid="button-expand-outpatient-preview"
                    onClick={() => setLightboxOpen(true)}
                    title="Perbesar preview"
                    type="button"
                  >
                    <Maximize2 aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
                  </button>
                </div>
              </div>
            ) : isQueueMachinePreview ? (
              <div className="relative overflow-hidden rounded-[12px] border border-[#DCEAF2] bg-[#F7FAFC] shadow-[0_12px_34px_-28px_rgba(16,45,73,.45)]">
                <ProductPreviewFrameHeader title={previewModuleTitle} />
                <div
                  className="relative aspect-video w-full"
                  data-testid="queue-machine-preview-frame"
                >
                  <InteractiveQueueMachinePreview
                    onToggleExpand={() => setLightboxOpen(true)}
                    onSelectType={setQueueMachineSelection}
                    selectedType={queueMachineSelection}
                  />
                </div>
              </div>
            ) : isQueueDisplayPreview ? (
              <div className="relative overflow-hidden rounded-[12px] border border-[#DCEAF2] bg-[#F7FAFC] shadow-[0_12px_34px_-28px_rgba(16,45,73,.45)]">
                <ProductPreviewFrameHeader title={previewModuleTitle} />
                <div
                  className="relative aspect-video w-full"
                  data-testid="queue-display-preview-frame"
                >
                  <InteractiveQueueDisplayPreview
                    onToggleExpand={() => setLightboxOpen(true)}
                  />
                </div>
              </div>
            ) : isNurseExamPreview ? (
              <div className="relative overflow-hidden rounded-[12px] border border-[#DCEAF2] bg-[#F7FAFC] shadow-[0_12px_34px_-28px_rgba(16,45,73,.45)]">
                <ProductPreviewFrameHeader title={previewModuleTitle} />
                <div className="relative aspect-video w-full" data-testid="nurse-exam-preview-frame">
                  <InteractiveNurseExamPreview onToggleExpand={() => setLightboxOpen(true)} />
                </div>
              </div>
            ) : isDoctorExamPreview ? (
              <div className="relative overflow-hidden rounded-[12px] border border-[#DCEAF2] bg-[#F7FAFC] shadow-[0_12px_34px_-28px_rgba(16,45,73,.45)]">
                <ProductPreviewFrameHeader title={previewModuleTitle} />
                <div className="relative aspect-video w-full" data-testid="doctor-exam-preview-frame">
                  <InteractiveDoctorExamPreview onToggleExpand={() => setLightboxOpen(true)} />
                </div>
              </div>
            ) : isPharmacyPreview ? (
              <div className="relative overflow-hidden rounded-[12px] border border-[#DCEAF2] bg-[#F7FAFC] shadow-[0_12px_34px_-28px_rgba(16,45,73,.45)]">
                <ProductPreviewFrameHeader title={previewModuleTitle} />
                <div className="relative aspect-video w-full" data-testid="pharmacy-preview-frame">
                  <InteractivePharmacyPreview onToggleExpand={() => setLightboxOpen(true)} />
                </div>
              </div>
            ) : isLaboratoryPreview ? (
              <div className="relative overflow-hidden rounded-[12px] border border-[#DCEAF2] bg-[#F7FAFC] shadow-[0_12px_34px_-28px_rgba(16,45,73,.45)]">
                <ProductPreviewFrameHeader title={previewModuleTitle} />
                <div className="relative aspect-video w-full" data-testid="laboratory-preview-frame">
                  <InteractiveLaboratoryPreview onToggleExpand={() => setLightboxOpen(true)} />
                </div>
              </div>
            ) : isRadiologyPreview ? (
              <div className="relative overflow-hidden rounded-[12px] border border-[#DCEAF2] bg-[#F7FAFC] shadow-[0_12px_34px_-28px_rgba(16,45,73,.45)]">
                <ProductPreviewFrameHeader title={previewModuleTitle} />
                <div className="relative aspect-video w-full" data-testid="radiology-preview-frame">
                  <InteractiveRadiologyPreview onToggleExpand={() => setLightboxOpen(true)} />
                </div>
              </div>
            ) : isApprovalPreview ? (
              <div className="relative overflow-hidden rounded-[12px] border border-[#DCEAF2] bg-[#F7FAFC] shadow-[0_12px_34px_-28px_rgba(16,45,73,.45)]">
                <ProductPreviewFrameHeader title={previewModuleTitle} />
                <div className="relative aspect-video w-full" data-testid="approval-preview-frame">
                  <InteractiveApprovalPreview
                    view={activeSubmodule === "Alur Persetujuan" ? "workflow" : "inbox"}
                    onNavigate={(view) => setActiveSubmodule(view === "workflow" ? "Alur Persetujuan" : "Kotak Persetujuan")}
                    onToggleExpand={() => setLightboxOpen(true)}
                  />
                </div>
              </div>
            ) : isPurchaseOrderPreview ? (
              <div className="relative overflow-hidden rounded-[12px] border border-[#DCEAF2] bg-[#F7FAFC] shadow-[0_12px_34px_-28px_rgba(16,45,73,.45)]">
                <ProductPreviewFrameHeader title={previewModuleTitle} />
                <div
                  className="relative aspect-video w-full"
                  data-testid="purchase-order-preview-frame"
                >
                  <PurchaseOrderPreview />
                  <button
                    aria-label="Perbesar preview Pesanan Pembelian"
                    className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full border border-[#DCEAF2] bg-white/95 text-[#102D4D] shadow-sm transition hover:bg-[#EAF8FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0]"
                    data-testid="button-expand-purchase-order-preview"
                    onClick={() => setLightboxOpen(true)}
                    title="Perbesar preview"
                    type="button"
                  >
                    <Maximize2
                      aria-hidden="true"
                      className="h-4 w-4"
                      strokeWidth={1.8}
                    />
                  </button>
                </div>
              </div>
            ) : hasScreenshot && screenshot ? (
              <div className="relative overflow-hidden rounded-[12px] border border-[#DCEAF2] bg-[#F7FAFC] shadow-[0_12px_34px_-28px_rgba(16,45,73,.45)]">
                <ProductPreviewFrameHeader title={activeModule.title} />
                <button
                  aria-label={`Perbesar screenshot ${activeModule.title}`}
                  className="block aspect-video w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#01A5D0]"
                  data-testid={`button-open-screenshot-${activeModule.slug}`}
                  onClick={openLightbox}
                  type="button"
                >
                  <img
                    alt={screenshotAlt}
                    className="h-full w-full object-contain"
                    data-testid={`img-product-module-${activeModule.slug}`}
                    onError={() => setFailedScreenshotId(screenshot.id)}
                    src={mediaUrl(screenshot.id)}
                  />
                </button>
                <button
                  aria-label={`Perbesar screenshot ${activeModule.title}`}
                  className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full border border-[#DCEAF2] bg-white/95 text-[#102D4D] shadow-sm transition hover:bg-[#EAF8FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0]"
                  data-testid={`button-expand-screenshot-${activeModule.slug}`}
                  onClick={openLightbox}
                  type="button"
                >
                  <Maximize2
                    aria-hidden="true"
                    className="h-4 w-4"
                    strokeWidth={1.8}
                  />
                </button>
              </div>
            ) : (
              <div
                aria-live="polite"
                className="flex aspect-video flex-col items-center justify-center rounded-[10px] border border-[#DCEAF2] bg-[#F4F8FA] px-5 text-center"
                data-testid={`status-product-module-preview-${activeModule.slug}`}
              >
                <Monitor
                  aria-hidden="true"
                  className="h-9 w-9 text-[#01A5D0]"
                  strokeWidth={1.5}
                />
                <p className="mt-3 text-[13px] font-semibold text-[#344E67] sm:text-[14px]">
                  Preview Tampilan Aplikasi
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-[#71869A] sm:text-[12px]">
                  Screenshot modul ini akan tampil setelah diunggah dan
                  disetujui.
                </p>
              </div>
            )}

            <div className="mt-3" aria-live="polite">
              <h3
                className="text-[16px] font-bold text-[#102D4D] sm:text-[18px]"
                data-testid="text-active-product-module"
              >
                {previewModuleTitle}
              </h3>
              <p
                className="mt-1 text-[12px] leading-[1.6] text-[#60758A] sm:text-[13px]"
                data-testid={`text-product-module-description-${activeModule.slug}`}
              >
                {activeModule.description}
              </p>
            </div>
          </div>
        </div>

        <ProductPreviewNotices />
      </div>

      {lightboxOpen &&
        (activeModule.slug === "dasbor" ||
          activeModule.slug === "administrasi" ||
          isQueueKioskPreview ||
          isNurseExamPreview ||
          isDoctorExamPreview ||
          isPharmacyPreview ||
          isLaboratoryPreview ||
          isRadiologyPreview ||
          isPurchaseOrderPreview ||
          (hasScreenshot && screenshot)) && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#06172A]/90 p-4"
          data-testid="dialog-product-module-screenshot"
          onClick={(event) => {
            if (event.target === event.currentTarget) setLightboxOpen(false);
          }}
        >
          <div
            aria-describedby="product-module-lightbox-description"
            aria-labelledby="product-module-lightbox-title"
            aria-modal="true"
            className="relative max-h-[92vh] w-full max-w-[1280px] rounded-xl bg-[#06172A] p-3 shadow-2xl sm:p-5"
            onClick={(event) => event.stopPropagation()}
            ref={lightboxRef}
            role="dialog"
            tabIndex={-1}
          >
            <h2 className="sr-only" id="product-module-lightbox-title">
              Preview aplikasi: {previewModuleTitle}
            </h2>
            <p
              className="sr-only"
              id="product-module-lightbox-description"
            >
              {activeModule.description}
            </p>
            <button
              aria-label="Tutup preview aplikasi"
              className={`absolute top-5 z-10 grid h-9 w-9 place-items-center rounded-full bg-white text-[#102D4D] shadow transition hover:bg-[#EAF8FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] ${
              isQueueKioskPreview ? "left-5" : "right-5"
              }`}
              data-testid="button-close-product-module-lightbox"
              onClick={() => setLightboxOpen(false)}
              ref={closeButtonRef}
              type="button"
            >
                <X aria-hidden="true" className="h-4 w-4" />
            </button>
            {activeModule.slug === "dasbor" ? (
              <div
                className="mx-auto aspect-square w-full max-w-[82vh] overflow-hidden rounded-lg bg-[#F3F6FC]"
                data-testid="dialog-dashboard-preview"
              >
                <InteractiveDashboardPreview
                  isExpanded
                  onToggleExpand={() => setLightboxOpen(false)}
                />
              </div>
            ) : activeModule.slug === "administrasi" ? (
              <div
                className="mx-auto aspect-square w-full max-w-[82vh] overflow-hidden rounded-lg bg-[#F3F6FC]"
                data-testid="dialog-outpatient-registration-preview"
              >
                <InteractiveOutpatientRegistrationPreview
                  isExpanded
                  onToggleExpand={() => setLightboxOpen(false)}
                />
              </div>
            ) : isQueueMachinePreview ? (
              <div
                className="mx-auto aspect-video w-full overflow-hidden rounded-lg bg-[#F2F9FC]"
                data-testid="dialog-queue-machine-preview"
                style={{
                  maxWidth: "min(92vw, calc(82vh * 16 / 9))",
                }}
              >
                <InteractiveQueueMachinePreview
                  isExpanded
                  onToggleExpand={() => setLightboxOpen(false)}
                  onSelectType={setQueueMachineSelection}
                  selectedType={queueMachineSelection}
                />
              </div>
            ) : isQueueDisplayPreview ? (
              <div
                className="mx-auto aspect-video w-full overflow-hidden rounded-lg bg-[#EEF5F8]"
                data-testid="dialog-queue-display-preview"
                style={{
                  maxWidth: "min(92vw, calc(82vh * 16 / 9))",
                }}
              >
                <InteractiveQueueDisplayPreview
                  isExpanded
                  onToggleExpand={() => setLightboxOpen(false)}
                />
              </div>
            ) : isNurseExamPreview ? (
              <div
                className="mx-auto aspect-video w-full overflow-hidden rounded-lg bg-[#EEF5F8]"
                data-testid="dialog-nurse-exam-preview"
                style={{ maxWidth: "min(92vw, calc(82vh * 16 / 9))" }}
              >
                <InteractiveNurseExamPreview
                  isExpanded
                  onToggleExpand={() => setLightboxOpen(false)}
                />
              </div>
            ) : isDoctorExamPreview ? (
              <div className="mx-auto aspect-video w-full overflow-hidden rounded-lg bg-[#EEF5F8]" data-testid="dialog-doctor-exam-preview" style={{ maxWidth: "min(92vw, calc(82vh * 16 / 9))" }}>
                <InteractiveDoctorExamPreview isExpanded onToggleExpand={() => setLightboxOpen(false)} />
              </div>
            ) : isPharmacyPreview ? (
              <div className="mx-auto aspect-video w-full overflow-hidden rounded-lg bg-[#EEF5F8]" data-testid="dialog-pharmacy-preview" style={{ maxWidth: "min(92vw, calc(82vh * 16 / 9))" }}>
                <InteractivePharmacyPreview isExpanded onToggleExpand={() => setLightboxOpen(false)} />
              </div>
            ) : isLaboratoryPreview ? (
              <div
                className="mx-auto overflow-hidden rounded-lg bg-[#EEF5F8]"
                data-testid="dialog-laboratory-preview"
                style={{
                  aspectRatio: "1024 / 965",
                  maxWidth: "min(92vw, 87vh)",
                  width: "100%",
                }}
              >
                <InteractiveLaboratoryPreview
                  isExpanded
                  onToggleExpand={() => setLightboxOpen(false)}
                />
              </div>
            ) : isRadiologyPreview ? (
              <div
                className="mx-auto overflow-hidden rounded-lg bg-[#EEF5F8]"
                data-testid="dialog-radiology-preview"
                style={{
                  aspectRatio: "1024 / 965",
                  maxWidth: "min(92vw, 92vh)",
                  width: "100%",
                }}
              >
                <InteractiveRadiologyPreview
                  isExpanded
                  onToggleExpand={() => setLightboxOpen(false)}
                />
              </div>
            ) : isApprovalPreview ? (
              <div className="mx-auto aspect-video w-full overflow-hidden rounded-lg bg-[#EEF5F8]" data-testid="dialog-approval-preview" style={{ maxWidth: "min(92vw, calc(82vh * 16 / 9))" }}>
                <InteractiveApprovalPreview
                  isExpanded
                  view={activeSubmodule === "Alur Persetujuan" ? "workflow" : "inbox"}
                  onNavigate={(view) => setActiveSubmodule(view === "workflow" ? "Alur Persetujuan" : "Kotak Persetujuan")}
                  onToggleExpand={() => setLightboxOpen(false)}
                />
              </div>
            ) : isPurchaseOrderPreview ? (
              <div
                className="mx-auto w-full overflow-hidden rounded-lg bg-[#EEF5F8]"
                data-testid="dialog-purchase-order-preview"
                style={{
                  height: "min(82vh, 760px)",
                  maxWidth: "min(92vw, 1280px)",
                }}
              >
                <PurchaseOrderPreview isExpanded />
              </div>
            ) : (
              screenshot && (
                <img
                  alt={screenshotAlt}
                  className="mx-auto max-h-[82vh] w-full object-contain"
                  data-testid={`img-product-module-lightbox-${activeModule.slug}`}
                  onError={() => {
                    setFailedScreenshotId(screenshot.id);
                    setLightboxOpen(false);
                  }}
                  src={mediaUrl(screenshot.id)}
                />
              )
            )}
          </div>
        </div>
      )}
    </section>
    </LocalizedTree>
  );
}
