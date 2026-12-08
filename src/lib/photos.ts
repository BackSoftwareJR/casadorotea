import type { StaticImageData } from "next/image";

import IMG_0515_480_avif from "@/images/opt/IMG_0515-480.avif";
import IMG_0515_480_webp from "@/images/opt/IMG_0515-480.webp";
import IMG_0515_768_avif from "@/images/opt/IMG_0515-768.avif";
import IMG_0515_768_webp from "@/images/opt/IMG_0515-768.webp";
import IMG_0515_800_avif from "@/images/opt/IMG_0515-800.avif";
import IMG_0515_800_webp from "@/images/opt/IMG_0515-800.webp";
import IMG_0515_1200_avif from "@/images/opt/IMG_0515-1200.avif";
import IMG_0515_1200_webp from "@/images/opt/IMG_0515-1200.webp";
import IMG_0576_480_avif from "@/images/opt/IMG_0576-480.avif";
import IMG_0576_480_webp from "@/images/opt/IMG_0576-480.webp";
import IMG_0576_800_avif from "@/images/opt/IMG_0576-800.avif";
import IMG_0576_800_webp from "@/images/opt/IMG_0576-800.webp";
import IMG_0578_480_avif from "@/images/opt/IMG_0578-480.avif";
import IMG_0578_480_webp from "@/images/opt/IMG_0578-480.webp";
import IMG_0578_800_avif from "@/images/opt/IMG_0578-800.avif";
import IMG_0578_800_webp from "@/images/opt/IMG_0578-800.webp";
import IMG_0584_480_avif from "@/images/opt/IMG_0584-480.avif";
import IMG_0584_480_webp from "@/images/opt/IMG_0584-480.webp";
import IMG_0584_800_avif from "@/images/opt/IMG_0584-800.avif";
import IMG_0584_800_webp from "@/images/opt/IMG_0584-800.webp";
import IMG_0588_480_avif from "@/images/opt/IMG_0588-480.avif";
import IMG_0588_480_webp from "@/images/opt/IMG_0588-480.webp";
import IMG_0588_800_avif from "@/images/opt/IMG_0588-800.avif";
import IMG_0588_800_webp from "@/images/opt/IMG_0588-800.webp";
import IMG_0627_480_avif from "@/images/opt/IMG_0627-480.avif";
import IMG_0627_480_webp from "@/images/opt/IMG_0627-480.webp";
import IMG_0627_800_avif from "@/images/opt/IMG_0627-800.avif";
import IMG_0627_800_webp from "@/images/opt/IMG_0627-800.webp";
import presenza1_400_avif from "@/images/opt/presenza1-400.avif";
import presenza1_400_webp from "@/images/opt/presenza1-400.webp";
import presenza1_720_avif from "@/images/opt/presenza1-720.avif";
import presenza1_720_webp from "@/images/opt/presenza1-720.webp";
import presenza2_400_avif from "@/images/opt/presenza2-400.avif";
import presenza2_400_webp from "@/images/opt/presenza2-400.webp";
import presenza2_720_avif from "@/images/opt/presenza2-720.avif";
import presenza2_720_webp from "@/images/opt/presenza2-720.webp";
import logoFile from "@/images/opt/logo-128.webp";
import iconFile from "@/images/icon.png";
import ogFile from "@/images/og-image.jpg";

export type PhotoName = keyof typeof photos;

function sized(file: StaticImageData, width: number): StaticImageData {
  return file.width ? file : { ...file, width, height: file.height || width };
}

export const photos = {
  IMG_0515: {
    avif: [sized(IMG_0515_480_avif, 480), sized(IMG_0515_768_avif, 768), sized(IMG_0515_800_avif, 800), sized(IMG_0515_1200_avif, 1200)],
    webp: [sized(IMG_0515_480_webp, 480), sized(IMG_0515_768_webp, 768), sized(IMG_0515_800_webp, 800), sized(IMG_0515_1200_webp, 1200)],
  },
  IMG_0576: {
    avif: [sized(IMG_0576_480_avif, 480), sized(IMG_0576_800_avif, 800)],
    webp: [sized(IMG_0576_480_webp, 480), sized(IMG_0576_800_webp, 800)],
  },
  IMG_0578: {
    avif: [sized(IMG_0578_480_avif, 480), sized(IMG_0578_800_avif, 800)],
    webp: [sized(IMG_0578_480_webp, 480), sized(IMG_0578_800_webp, 800)],
  },
  IMG_0584: {
    avif: [sized(IMG_0584_480_avif, 480), sized(IMG_0584_800_avif, 800)],
    webp: [sized(IMG_0584_480_webp, 480), sized(IMG_0584_800_webp, 800)],
  },
  IMG_0588: {
    avif: [sized(IMG_0588_480_avif, 480), sized(IMG_0588_800_avif, 800)],
    webp: [sized(IMG_0588_480_webp, 480), sized(IMG_0588_800_webp, 800)],
  },
  IMG_0627: {
    avif: [sized(IMG_0627_480_avif, 480), sized(IMG_0627_800_avif, 800)],
    webp: [sized(IMG_0627_480_webp, 480), sized(IMG_0627_800_webp, 800)],
  },
  presenza1: {
    avif: [sized(presenza1_400_avif, 400), sized(presenza1_720_avif, 720)],
    webp: [sized(presenza1_400_webp, 400), sized(presenza1_720_webp, 720)],
  },
  presenza2: {
    avif: [sized(presenza2_400_avif, 400), sized(presenza2_720_avif, 720)],
    webp: [sized(presenza2_400_webp, 400), sized(presenza2_720_webp, 720)],
  },
} as const;

export const logo = logoFile;
export const iconImage = iconFile;
export const ogImage = ogFile;

export function photoVariants(name: PhotoName, ext: "avif" | "webp", widths: number[]) {
  const all = photos[name][ext] as readonly StaticImageData[];
  const wanted = new Set(widths);
  const picked = all.filter((img) => wanted.has(img.width));
  return (picked.length ? picked : all).slice().sort((a, b) => a.width - b.width);
}

export function photoSrcSet(name: PhotoName, ext: "avif" | "webp", widths: number[]) {
  return photoVariants(name, ext, widths).map((img) => `${img.src} ${img.width}w`).join(", ");
}

export function photoSrc(name: PhotoName, width: number) {
  const all = photos[name].webp as readonly StaticImageData[];
  return (all.find((img) => img.width === width) ?? all[all.length - 1]).src;
}
