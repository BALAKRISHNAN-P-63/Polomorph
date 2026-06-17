import { useState, type ImgHTMLAttributes } from 'react';

type FallbackImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> & {
  src?: string;
  fallbackSrc?: string;
};

const DEFAULT_FALLBACK_IMAGE =
  'data:image/svg+xml;charset=UTF-8,' +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" fill="none">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#fde8ef" />
          <stop offset="1" stop-color="#fff7f2" />
        </linearGradient>
      </defs>
      <rect width="600" height="400" rx="32" fill="#fff5f3" stroke="#f2c6d1" stroke-width="16" />
      <rect x="52" y="42" width="496" height="276" rx="28" fill="url(#g)" />
      <circle cx="406" cy="142" r="38" fill="#fff" opacity="0.85" />
      <circle cx="406" cy="142" r="20" fill="#f6b1c5" />
      <path d="M114 116c26-26 66-30 98-10 38 22 48 72 20 104-30 36-90 26-112-18-18-36-10-68-6-76z" fill="#ffe6ed" />
      <path d="M130 132c16-14 40-14 54 3 18 21 10 56-16 70-28 16-55 3-62-24-4-16 3-33 24-49z" fill="#f7b9c8" />
      <path d="M330 266a74 74 0 0 0 92 2" stroke="#f7a2c3" stroke-width="18" stroke-linecap="round" />
      <path d="M352 118c12-18 36-22 52-10 16 12 20 36 8 54" stroke="#fff" stroke-width="16" stroke-linecap="round" />
      <path d="M256 246h112" stroke="#f7a2c3" stroke-width="14" stroke-linecap="round" opacity="0.75" />
      <text x="300" y="376" fill="#d26982" font-family="Arial, Helvetica, sans-serif" font-size="28" text-anchor="middle">Cute Photo Placeholder</text>
    </svg>
  `);

export default function FallbackImage({
  src,
  alt,
  fallbackSrc,
  onError,
  ...props
}: FallbackImageProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const fallback = fallbackSrc ?? DEFAULT_FALLBACK_IMAGE;

  return (
    <img
      src={!src || imageFailed ? fallback : src}
      alt={alt ?? 'Photo placeholder'}
      onError={(event) => {
        if (!imageFailed) {
          setImageFailed(true);
        }
        if (typeof onError === 'function') {
          onError(event);
        }
      }}
      referrerPolicy="no-referrer"
      {...props}
    />
  );
}
