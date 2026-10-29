export const SITE_NAME = "MOVINEURA";

/** Sitenin herkese açık adresi (sonda `/` olmadan). */
export const SITE_URL = (import.meta.env.VITE_SITE_URL ?? window.location.origin).replace(/\/$/, "");
