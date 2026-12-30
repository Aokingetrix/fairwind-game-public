// "review" protects a backup until the player chooses which copy to keep.
// "deleting" stops uploads even if the DELETE request needs a later retry.
export type CloudMode = "off" | "empty" | "active" | "review" | "deleting";
const consentKey = "fairwind-solo:cloud:v1";
let blocked: "off" | "deleting" | undefined;

export function preference(): CloudMode {
  if (blocked) return blocked;
  try {
    const mode = localStorage.getItem(consentKey);
    if (
      mode === "active" ||
      mode === "empty" ||
      mode === "review" ||
      mode === "deleting"
    )
      return mode;
  } catch {
    // Never opt in implicitly if browser storage is unavailable.
  }
  return "off";
}

export function setPreference(next: CloudMode): CloudMode {
  try {
    if (next === "off") localStorage.removeItem(consentKey);
    else localStorage.setItem(consentKey, next);
    blocked = undefined;
  } catch {
    // A full storage quota must not leave an earlier opt-in enabled.
    blocked = next === "deleting" ? "deleting" : "off";
    try {
      localStorage.removeItem(consentKey);
    } catch {
      // Still blocked for the rest of this page session.
    }
  }
  return preference();
}

export function watchPreference(onChange: (mode: CloudMode) => void) {
  function changed(event: StorageEvent) {
    if (event.key === consentKey || event.key === null) onChange(preference());
  }
  window.addEventListener("storage", changed);
  return () => window.removeEventListener("storage", changed);
}
