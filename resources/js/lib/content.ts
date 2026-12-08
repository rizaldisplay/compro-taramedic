import { useMemo } from "react";
import { useListPublicContent, getListPublicContentQueryKey, type Content } from "@/lib/api-client";
import { useLocale } from "@/lib/i18n";

export type Meta = Record<string, unknown>;
export const meta = (c?: Content | null): Meta => ((c?.metadata as Meta) ?? {});
export const metaStr = (c: Content | null | undefined, key: string): string | undefined => {
  const v = meta(c)[key];
  return typeof v === "string" && v.trim() ? v : undefined;
};
export const metaList = (c: Content | null | undefined, key: string): string[] => {
  const v = meta(c)[key];
  if (Array.isArray(v)) return v.filter((x): x is string => typeof x === "string");
  if (typeof v === "string") return v.split("\n").map((s) => s.trim()).filter(Boolean);
  return [];
};

export const mediaUrl = (id: number) => `/api/website/media/${id}`;

export function isPublic(c: Content) {
  if (c.status !== "published") return false;
  if (c.kind === "product" || c.kind === "submodule") {
    return !!c.approved && (c.verification === "VERIFIED ACTIVE" || c.verification === "PARTIAL");
  }
  if (c.kind === "screenshot") return !!c.approved && meta(c).sanitized === true;
  return true;
}

export function usePublicContent() {
  const locale = useLocale();
  const q = useListPublicContent({ locale }, { query: { queryKey: getListPublicContentQueryKey({ locale }), staleTime: 60_000 } });
  const items = useMemo(
    () => (q.data ?? []).filter(isPublic).sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0)),
    [q.data],
  );
  const byKind = (kind: string) => items.filter((c) => c.kind === kind);
  const find = (kind: string, slug: string) => items.find((c) => c.kind === kind && c.slug === slug) ?? null;
  const settings = items.find((c) => c.kind === "settings") ?? null;
  return { ...q, items, byKind, find, settings };
}

export function paragraphs(body?: string) {
  return (body ?? "").split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
}

export function formatDate(s?: string, locale: "id" | "en" = "id") {
  if (!s) return "";
  try {
    return new Date(s).toLocaleDateString(locale === "id" ? "id-ID" : "en-US", { day: "numeric", month: "long", year: "numeric" });
  } catch {
    return s;
  }
}
