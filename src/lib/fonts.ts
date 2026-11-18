import localFont from "next/font/local";

// Self-hosted latin woff2 (fonts/) instead of next/font/google, which
// intermittently crashed the Netlify build (loader.js TypeError, exit 2) when
// Google served a font URL with no extension. Same families, weights, CSS
// variable names and display as before.
export const bodyFont = localFont({
  src: [
    { path: "./fonts/Inter-400-700.woff2", weight: "400 700", style: "normal" },
  ],
  variable: "--font-body",
  display: "swap",
});

export const headingFont = localFont({
  src: [
    { path: "./fonts/Fraunces-400-900.woff2", weight: "400 900", style: "normal" },
  ],
  variable: "--font-heading",
  display: "swap",
});
