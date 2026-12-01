// The site's layouts. Each is its own page built from the same data: the first is the default
// (served at "/"); the layout button in the tools switches between them and the choice is
// stored in localStorage ("sf-design"). Paths are flat files because the host (S3 behind
// CloudFront) does not resolve folder URLs. To change the default, swap the paths here and the
// components in src/pages/index.astro and src/pages/poster.astro.
export interface Design {
  id: "bento" | "poster";
  name: string;
  path: string;
  // Google Fonts css2 query and the browser chrome colour for the page <head>.
  fonts: string;
  themeColor: string;
}

export const designs: Design[] = [
  { id: "bento", name: "Bento", path: "/", fonts: "family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=Onest:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500", themeColor: "#0B0B0D" },
  { id: "poster", name: "Poster", path: "/poster.html", fonts: "family=Archivo:wdth,wght@62..125,100..900", themeColor: "#FFD000" },
];
