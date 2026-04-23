#!/usr/bin/env node
// Download assets from electrorefriclima.com into public/
import { mkdir, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const BASE = "https://electrorefriclima.com";
const OUT_ROOT = path.resolve("public");

const IMAGES = [
  // Logo & hero
  "/wp-content/uploads/2026/04/logo-2026.png",
  "/wp-content/uploads/2026/04/flechas.png",
  "/wp-content/uploads/2024/10/abstract-background-from-silver-metal-p.webp",
  // Services icons
  "/wp-content/uploads/2024/12/air-conditioner_hires.png",
  "/wp-content/uploads/2024/12/frio-industrial.jpg",
  "/wp-content/uploads/2024/12/appliances_hires.png",
  // Testimonials / decorative
  "/wp-content/uploads/2024/08/google.webp",
  "/wp-content/uploads/2024/08/subrayado.webp",
  "/wp-content/uploads/2024/08/decorative_border04-1.webp",
  "/wp-content/uploads/2024/08/image-2.webp",
  "/wp-content/uploads/2024/08/image-3.webp",
  "/wp-content/uploads/2024/08/opinion.webp",
  // Big welcome banner
  "/wp-content/uploads/2024/10/home-appliances-household-kitchen-technics-in-app-2023-11-27-04-55-37-utc-scaled.webp",
  // Team photos (gallery)
  "/wp-content/uploads/2024/12/IMG_2828-400x516.jpg",
  "/wp-content/uploads/2024/10/Imagen_de_WhatsApp_2024-08-20_a_las_212200_fb86bdc2-400x516.webp",
  "/wp-content/uploads/2024/10/Imagen_de_WhatsApp_2024-08-20_a_las_212200_59b6c50c-400x516.webp",
  "/wp-content/uploads/2024/10/Imagen_de_WhatsApp_2024-08-20_a_las_212200_47f94fff-400x516.webp",
  "/wp-content/uploads/2024/10/Imagen_de_WhatsApp_2024-08-20_a_las_212200_ad09c659-400x516.webp",
  "/wp-content/uploads/2024/12/IMG_2806-400x516.jpg",
  "/wp-content/uploads/2024/12/4563EEE-1-400x516.jpg",
  "/wp-content/uploads/2024/10/Imagen_de_WhatsApp_2024-08-20_a_las_212200_7ee30838-400x516.webp",
  "/wp-content/uploads/2024/10/Imagen_de_WhatsApp_2024-08-20_a_las_212200_a3065c76-400x516.webp",
  "/wp-content/uploads/2024/10/Imagen_de_WhatsApp_2024-08-20_a_las_212200_0212b038-400x516.webp",
  "/wp-content/uploads/2024/10/Imagen_de_WhatsApp_2024-08-20_a_las_212200_16b3efb4-400x516.webp",
  "/wp-content/uploads/2024/10/Imagen_de_WhatsApp_2024-08-20_a_las_212200_2f1e9c40-400x516.webp",
  "/wp-content/uploads/2024/10/Imagen_de_WhatsApp_2024-07-16_a_las_212232_4669f2b3-400x516.webp",
  "/wp-content/uploads/2024/10/Imagen_de_WhatsApp_2024-08-20_a_las_212200_b17bb6ee-400x516.webp",
  "/wp-content/uploads/2024/12/electrodomesticos-1-400x516.jpg",
  "/wp-content/uploads/2024/12/IMG_2773-400x516.jpg",
  // Blog post thumbs
  "/wp-content/uploads/2025/08/images-3.png",
  "/wp-content/uploads/2025/08/servicio-tecnico-firstline-madrid-400x177.png",
  "/wp-content/uploads/2025/08/servicio-tecnico-delonghi-madrid-400x177.png",
  "/wp-content/uploads/2025/08/es-guias-cointra-calentadores-825x293.png-400x250.webp",
  "/wp-content/uploads/2025/08/servicio-tecnico-general-electric-tenerife-535x160-1-400x160.jpg",
  "/wp-content/uploads/2025/08/images-1.png",
  "/wp-content/uploads/2025/08/daitsu-400x250.png",
  "/wp-content/uploads/2025/08/images-2.png",
  "/wp-content/uploads/2025/08/SER_TEC-400x250.jpg",
  "/wp-content/uploads/2025/08/af2ef6a0e2c9c528b09655df79f3b312_XL-400x250.jpg",
  // Footer
  "/wp-content/uploads/2024/08/42-Mail-Box.png",
  "/wp-content/uploads/2024/08/1-Smartphone.png",
  "/wp-content/uploads/2024/10/logoe.webp",
  "/wp-content/uploads/2024/08/CONBANDERA_KITDIGITAL-1-1.jpg",
  "/wp-content/uploads/2024/10/worker-with-burner-repairs-cooling-system-2023-11-27-05-13-06-utc-scaled.webp",
  // Flag
  "/wp-content/plugins/gtranslate/flags/svg/es.svg",
];

const FAVICONS = [
  "/wp-content/uploads/2024/10/cropped-logo_11-32x32.png",
  "/wp-content/uploads/2024/10/cropped-logo_11-192x192.png",
  "/wp-content/uploads/2024/10/cropped-logo_11-180x180.png",
];

async function ensureDir(dir) {
  if (!existsSync(dir)) await mkdir(dir, { recursive: true });
}

async function download(srcPath, destRoot) {
  const url = BASE + srcPath;
  const fileName = path.basename(srcPath);
  const destPath = path.join(destRoot, fileName);
  try {
    const res = await fetch(url);
    if (!res.ok) {
      console.warn(`[skip] ${srcPath} -> HTTP ${res.status}`);
      return false;
    }
    const buf = Buffer.from(await res.arrayBuffer());
    await writeFile(destPath, buf);
    console.log(`[ok]   ${fileName} (${buf.length} bytes)`);
    return true;
  } catch (e) {
    console.warn(`[err]  ${srcPath}: ${e.message}`);
    return false;
  }
}

async function batch(items, destRoot, concurrency = 4) {
  await ensureDir(destRoot);
  let i = 0;
  const workers = Array.from({ length: concurrency }, async () => {
    while (i < items.length) {
      const idx = i++;
      await download(items[idx], destRoot);
    }
  });
  await Promise.all(workers);
}

async function main() {
  const imagesDir = path.join(OUT_ROOT, "images");
  const seoDir = path.join(OUT_ROOT, "seo");
  console.log("Downloading images →", imagesDir);
  await batch(IMAGES, imagesDir);
  console.log("Downloading favicons →", seoDir);
  await batch(FAVICONS, seoDir);
  console.log("Done.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
