import type { APIRoute } from "astro";
import sharp from "sharp";
import config from "@/config";

export const GET: APIRoute = async () => {
  const host = new URL(config.site.url).hostname;
  const svg = `
  <svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
    <rect width="1200" height="630" fill="#faf9f5"/>
    <rect x="48" y="48" width="1104" height="534" rx="16" fill="#f0eee6" stroke="#dedcd1" stroke-width="2"/>
    <rect x="96" y="108" width="56" height="6" rx="3" fill="#c6613f"/>
    <text x="96" y="255" font-family="Georgia, serif" font-size="72" font-weight="700" fill="#141413">${config.site.title}</text>
    <text x="96" y="330" font-family="sans-serif" font-size="30" fill="#66655f">Editorial Notes · Engineering · Systems</text>
    <text x="96" y="510" font-family="monospace" font-size="26" fill="#c6613f">${host}</text>
  </svg>`;

  const pngBuffer = await sharp(Buffer.from(svg)).png().toBuffer();

  return new Response(new Uint8Array(pngBuffer), {
    headers: { "Content-Type": "image/png" },
  });
};
