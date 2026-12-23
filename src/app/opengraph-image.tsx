import { generateOGImage, ogSize, ogContentType } from "@/lib/og-image";

export const dynamic = "force-static";
export const alt = "Dave Bitter - Engineering Manager & Technology Leader";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return generateOGImage(
    "Dave Bitter",
    "Engineering Manager · Google Developer Expert for Web · Developer Advocate"
  );
}
