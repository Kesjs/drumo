import fs from "node:fs/promises";
import sharp from "sharp";

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="512" height="512" role="img" aria-label="PermiStart">
  <rect width="64" height="64" rx="10" fill="#1D4ED8"/>
  <path d="M19.97 49V15H34.68Q39.26 15 41.64 17.92Q44.03 20.85 44.03 25.72Q44.03 30.59 41.64 33.51Q39.26 36.43 34.68 36.43H26.93V49ZM26.93 30.34H33.8Q35.21 30.34 36.02 29.61Q36.82 28.88 36.82 27.18V24.26Q36.82 22.55 36.02 21.82Q35.21 21.09 33.8 21.09H26.93Z" fill="#FFFFFF"/>
  <rect x="22.41" y="24.6" width="2.09" height="4.2" rx="0.6" fill="#1D4ED8"/>
  <rect x="22.41" y="32" width="2.09" height="4.2" rx="0.6" fill="#1D4ED8"/>
  <rect x="22.41" y="39.4" width="2.09" height="4.2" rx="0.6" fill="#1D4ED8"/>
</svg>`;

await fs.mkdir("public/icons", { recursive: true });
await fs.writeFile("public/icon.svg", svg);
await sharp(Buffer.from(svg)).resize(192, 192).png().toFile("public/icons/icon-192.png");
await sharp(Buffer.from(svg)).resize(512, 512).png().toFile("public/icons/icon-512.png");
await sharp(Buffer.from(svg)).resize(180, 180).png().toFile("public/icons/apple-touch-icon.png");
console.log("PermiStart blue PWA icons generated");
