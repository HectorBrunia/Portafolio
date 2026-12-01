// Clases compartidas. Mantienen el espaciado y los botones alineados con el design system.
export const container = "mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-12 xl:px-20";

export const sectionSpacing = "scroll-mt-20 py-16 md:py-20";

const buttonBase =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors duration-200 motion-reduce:transition-none";

export const buttonPrimary = `${buttonBase} bg-accent text-onAccent hover:bg-accentHover`;

export const buttonSecondary = `${buttonBase} border border-[#414752] text-ink hover:border-accentSoft hover:text-accentSoft`;

export const linkUnderline = "rounded-sm underline-offset-4 hover:underline";
