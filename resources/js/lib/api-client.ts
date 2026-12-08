import { useMutation, useQuery, type UseQueryOptions } from "@tanstack/react-query";

export interface Content {
  id: number;
  kind: string;
  slug: string;
  locale: "id" | "en" | string;
  fallbackLocale?: string | null;
  title: string;
  excerpt?: string | null;
  body?: string | null;
  status: string;
  approved?: boolean;
  verification?: string | null;
  sortOrder?: number;
  metadata?: Record<string, unknown> | null;
  createdAt?: string | null;
  updatedAt?: string | null;
}

export type LeadDetails = Record<string, unknown>;

export interface LeadSubmission {
  type: "consultation" | "demo";
  name: string;
  clinic: string;
  position?: string;
  email: string;
  whatsapp?: string;
  clinicType?: string;
  branches?: string;
  details?: LeadDetails;
}

export function getListPublicContentQueryKey(params?: { locale?: string }) {
  return ["/api/website/content", params?.locale ?? "id"] as const;
}

export function useListPublicContent(
  params?: { locale?: string },
  options?: { query?: Omit<UseQueryOptions<Content[]>, "queryKey" | "queryFn"> },
) {
  const locale = params?.locale ?? "id";
  return useQuery<Content[]>({
    queryKey: getListPublicContentQueryKey({ locale }),
    queryFn: async () => {
      const res = await fetch(`/api/website/content?locale=${encodeURIComponent(locale)}`, {
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error("Failed to fetch public content");
      return res.json();
    },
    ...(options?.query ?? {}),
  });
}

export function useSubmitLead() {
  return useMutation({
    mutationFn: async ({ data }: { data: LeadSubmission }) => {
      const csrf = document.querySelector<HTMLMetaElement>('meta[name="csrf-token"]')?.content;
      const res = await fetch("/api/website/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          ...(csrf ? { "X-CSRF-TOKEN": csrf } : {}),
        },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || "Failed to submit lead");
      }
      return res.json();
    },
  });
}

export function useRecordVisit() {
  return useMutation({
    mutationFn: async ({ data }: { data: { path: string } }) => {
      const csrf = document.querySelector<HTMLMetaElement>('meta[name="csrf-token"]')?.content;
      const res = await fetch("/api/website/visits", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          ...(csrf ? { "X-CSRF-TOKEN": csrf } : {}),
        },
        body: JSON.stringify(data),
      });
      if (!res.ok) return null;
      return res.json();
    },
  });
}
