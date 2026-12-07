export const UTM_FIELDS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "fbclid",
] as const;

export type UtmField = (typeof UTM_FIELDS)[number];

export type UtmBag = Partial<Record<UtmField | "landing" | "referrer", string>>;

const STORAGE_KEY = "vd_utm";

function clip(value: string, max: number) {
  return value.replace(/[\u0000-\u001F\u007F]/g, "").trim().slice(0, max);
}

export function readUtm(): UtmBag {
  if (typeof window === "undefined") return {};
  try {
    const parsed = JSON.parse(window.sessionStorage.getItem(STORAGE_KEY) || "{}") as UtmBag;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

/** Primo contatto: non sovrascrive una campagna già vista in questa sessione. */
export function persistUtmFromLocation() {
  if (typeof window === "undefined") return;
  const current = readUtm();
  const url = new URL(window.location.href);
  let changed = false;

  for (const field of UTM_FIELDS) {
    const value = url.searchParams.get(field);
    if (value && !current[field]) {
      current[field] = clip(value, 120);
      changed = true;
    }
  }

  if (!current.landing) {
    current.landing = clip(`${window.location.pathname}${window.location.search}`, 300);
    changed = true;
  }
  if (!current.referrer && document.referrer) {
    current.referrer = clip(document.referrer, 300);
    changed = true;
  }

  if (changed) window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(current));
}
