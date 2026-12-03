// Shared class strings and constants (plain module, safe for server and client components).
export const EASE_OUT = [0.16, 1, 0.3, 1] as const;
export const CTA_HREF = "/inscriere";

export const btn =
  "inline-flex min-h-[48px] items-center justify-center rounded-lg px-6 py-3 font-semibold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0";
export const btnPrimary = `${btn} bg-signal text-white shadow-card hover:bg-signal-deep`;
export const btnGhostDark = `${btn} border border-white/40 text-white hover:bg-white/10`;
export const btnGhostLight = `${btn} border border-asphalt/30 bg-white text-asphalt hover:border-asphalt hover:bg-chalk`;
export const card = "rounded-xl border border-line bg-white shadow-card";
