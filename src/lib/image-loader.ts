// Custom next/image loader. With this configured, the browser never calls /_next/image, so image
// bytes no longer count as Vercel Fast Data Transfer through the optimizer.
//
// - Cloudinary URLs: resized and re-encoded by Cloudinary (f_auto, q_auto, w_<width>), served from its CDN.
// - Anything else (static files under /public): returned unchanged, served by the Vercel static CDN.
const CLOUDINARY_UPLOAD = /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(.+)$/;

export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }): string {
  const match = CLOUDINARY_UPLOAD.exec(src);
  if (!match) return src;
  return `${match[1]}f_auto,q_auto,w_${width}/${match[2]}`;
}
