import fs from "node:fs/promises";
import sharp from "sharp";

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="512" height="512" role="img" aria-label="PermiStart">
  <defs>
    <linearGradient id="ps-grad" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#2563EB"/>
      <stop offset="100%" stop-color="#1E3A8A"/>
    </linearGradient>
    <clipPath id="ps-clip">
      <circle cx="32" cy="32" r="29"/>
    </clipPath>
  </defs>
  <circle cx="32" cy="32" r="29" fill="url(#ps-grad)"/>
  <g clip-path="url(#ps-clip)">
    <path d="M13 44A22 22 0 1 1 51 44" fill="none" stroke="#38BDF8" stroke-width="3.8" stroke-linecap="round"/>
    <path d="M27.5 23L11 63H53L36.5 23Z" fill="#0F172A"/>
    <path d="M27.5 23L11 63M36.5 23L53 63" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M32 27.5V32.5M32 38V44.5M32 50.5V58" stroke="#38BDF8" stroke-width="3" stroke-linecap="round"/>
    <circle cx="32" cy="17.5" r="3.6" fill="#FFFFFF"/>
  </g>
</svg>`;

await fs.mkdir("public/icons", { recursive: true });
await fs.writeFile("public/icon.svg", svg);
await sharp(Buffer.from(svg)).resize(192, 192).png().toFile("public/icons/icon-192.png");
await sharp(Buffer.from(svg)).resize(512, 512).png().toFile("public/icons/icon-512.png");
await sharp(Buffer.from(svg)).resize(180, 180).png().toFile("public/icons/apple-touch-icon.png");
console.log("PermiStart emblem PWA icons generated");
