export const CONSENT_COOKIE = "vd_consent";
export const CONSENT_MAX_AGE = 60 * 60 * 24 * 180;

export type ConsentChoice = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
};

let snapshotSource = "";
let snapshotValue: ConsentChoice | null = null;

/** Riferimento stabile finché il cookie non cambia: serve a useSyncExternalStore. */
export function getConsentSnapshot(): ConsentChoice | null {
  if (typeof document === "undefined") return null;
  if (document.cookie === snapshotSource) return snapshotValue;
  snapshotSource = document.cookie;
  snapshotValue = readConsent();
  return snapshotValue;
}

export function readConsent(): ConsentChoice | null {
  if (typeof document === "undefined") return null;
  const row = document.cookie.split("; ").find((part) => part.startsWith(`${CONSENT_COOKIE}=`));
  if (!row) return null;
  try {
    const raw = JSON.parse(decodeURIComponent(row.slice(CONSENT_COOKIE.length + 1))) as Partial<ConsentChoice>;
    if (typeof raw.marketing !== "boolean" || typeof raw.analytics !== "boolean") return null;
    return {
      necessary: true,
      analytics: raw.analytics,
      marketing: raw.marketing,
      updatedAt: typeof raw.updatedAt === "string" ? raw.updatedAt : "",
    };
  } catch {
    return null;
  }
}

export function writeConsent(choice: { analytics: boolean; marketing: boolean }) {
  const value: ConsentChoice = {
    necessary: true,
    analytics: choice.analytics,
    marketing: choice.marketing,
    updatedAt: new Date().toISOString(),
  };
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_COOKIE}=${encodeURIComponent(JSON.stringify(value))}; Path=/; Max-Age=${CONSENT_MAX_AGE}; SameSite=Lax${secure}`;
  window.dispatchEvent(new CustomEvent("vd:consent", { detail: value }));
  return value;
}

/** Solo cifre: un ID Meta Pixel non deve poter chiudere lo script. */
export function safeMetaPixelId(value: string | undefined): string | null {
  if (!value) return null;
  return /^\d{5,20}$/.test(value.trim()) ? value.trim() : null;
}
