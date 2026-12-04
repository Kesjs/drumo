import fs from "node:fs/promises";
import sharp from "sharp";

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="512" height="512" role="img" aria-label="PermiStart">
  <defs>
    <linearGradient id="ps-grad" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#2563EB"/>
      <stop offset="100%" stop-color="#1E3A8A"/>
    </linearGradient>
    <clipPath id="ps-clip">
      <circle cx="32" cy="32" r="32"/>
    </clipPath>
  </defs>
  <circle cx="32" cy="32" r="32" fill="url(#ps-grad)"/>
  <g clip-path="url(#ps-clip)">
    <path d="M11.5 45A24 24 0 1 1 52.5 45" fill="none" stroke="#38BDF8" stroke-width="4" stroke-linecap="round"/>
    <path d="M27.2 22.5L9.5 64H54.5L36.8 22.5Z" fill="#0F172A"/>
    <path d="M27.2 22.5L9.5 64M36.8 22.5L54.5 64" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M32 27.5V32.5M32 38.5V45M32 51V59" stroke="#38BDF8" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="32" cy="17" r="3.8" fill="#FFFFFF"/>
  </g>
</svg>`;

await fs.mkdir("public/icons", { recursive: true });
await fs.writeFile("public/icon.svg", svg);
await sharp(Buffer.from(svg)).resize(192, 192).png().toFile("public/icons/icon-192.png");
await sharp(Buffer.from(svg)).resize(512, 512).png().toFile("public/icons/icon-512.png");
await sharp(Buffer.from(svg)).resize(180, 180).png().toFile("public/icons/apple-touch-icon.png");
console.log("PermiStart emblem PWA icons generated");
