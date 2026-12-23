export type TechLogoId =
  | 'python'
  | 'rust'
  | 'cpp'
  | 'typescript'
  | 'javascript'
  | 'sql'
  | 'bash'
  | 'pytorch'
  | 'onnx'
  | 'qdrant'
  | 'fastapi'
  | 'ollama'
  | 'numpy'
  | 'scipy'
  | 'pandas'
  | 'opentelemetry'
  | 'bifrost'
  | 'tavily'
  | 'kubernetes'
  | 'docker'
  | 'linux'
  | 'sqlite'
  | 'git'
  | 'github'
  | 'cmake'
  | 'react'
  | 'nextjs'
  | 'tailwind'
  | 'vite'
  | 'gsap'
  | 'webgl'
  | 'leetcode'
  | 'codeforces';

interface TechLogoProps {
  id: TechLogoId;
  className?: string;
}

export function TechLogo({ id, className = 'h-5 w-5' }: TechLogoProps) {
  switch (id) {
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#3776AB"
            d="M11.9 2C7.4 2 7.7 4 7.7 4v2.1h4.3v.7H5.9S3 6.5 3 11s2.5 4.3 2.5 4.3h1.5v-2.1s-.1-2.5 2.5-2.5h4.3s2.4 0 2.4-2.3V4.4S16.5 2 11.9 2zm-2.4 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z"
          />
          <path
            fill="#FFD43B"
            d="M12.1 22c4.5 0 4.2-2 4.2-2v-2.1H12v-.7h6.1S21 17.5 21 13s-2.5-4.3-2.5-4.3H17v2.1s.1 2.5-2.5 2.5h-4.3s-2.4 0-2.4 2.3v4S7.5 22 12.1 22zm2.4-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z"
          />
        </svg>
      );
    case 'rust':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#F74C00"
            d="M12 2l1.6 1.7 2.3-.5.7 2.2 2.3.5-.3 2.3 1.9 1.3-1.2 2 1.2 2-1.9 1.3.3 2.3-2.3.5-.7 2.2-2.3-.5L12 22l-1.6-1.7-2.3.5-.7-2.2-2.3-.5.3-2.3-1.9-1.3 1.2-2-1.2-2 1.9-1.3-.3-2.3 2.3-.5.7-2.2 2.3.5L12 2z"
            opacity="0.92"
          />
          <circle cx="12" cy="12" r="6.2" fill="#171717" />
          <path
            fill="#FFFFFF"
            d="M9.1 9h3.7c1.6 0 2.5.8 2.5 2 0 .9-.5 1.5-1.4 1.8l1.6 2.2h-1.8l-1.4-2h-1.5v2H9.1V9zm1.7 1.3v1.6h1.7c.7 0 1.1-.3 1.1-.8s-.4-.8-1.1-.8h-1.7z"
          />
        </svg>
      );
    case 'cpp':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#00599C" d="M12 2l8.7 5v10L12 22l-8.7-5V7L12 2z" />
          <path fill="#004482" d="M12 2l8.7 5v10L12 12V2z" opacity="0.65" />
          <path
            fill="#FFFFFF"
            d="M12.2 15.8A3.8 3.8 0 1 1 12.2 8.2c1.4 0 2.6.8 3.2 1.9l-1.6.9a2 2 0 1 0 0 2l1.6.9c-.6 1.1-1.8 1.9-3.2 1.9z"
          />
          <path fill="#FFFFFF" d="M15.8 11.4h.9v-1h.7v1h.9v.7h-.9v1h-.7v-1h-.9v-.7zm3.2 0h.9v-1h.7v1h.9v.7h-.9v1h-.7v-1H19v-.7z" />
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="2" fill="#3178C6" />
          <path
            fill="#FFFFFF"
            d="M11.6 11.3H9.3v6.9H7.5v-6.9H5.2V9.8h6.4v1.5zm7.2 4.9c0 1.4-1.1 2.2-2.9 2.2-1.1 0-2-.3-2.7-.8v-1.7c.7.5 1.6.9 2.5.9.8 0 1.2-.2 1.2-.6 0-.4-.3-.6-1.3-1-1.5-.6-2.4-1.3-2.4-2.6 0-1.4 1.1-2.3 2.9-2.3.9 0 1.7.2 2.4.6l-.5 1.5c-.6-.3-1.2-.5-1.9-.5-.7 0-1.1.2-1.1.6 0 .4.4.6 1.3 1 1.6.6 2.5 1.3 2.5 2.7z"
          />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="2" fill="#F7DF1E" />
          <path
            fill="#171717"
            d="M11.8 15.8c0 1.8-1 2.6-2.6 2.6-1.1 0-1.8-.5-2.3-1.3l1.3-.8c.2.4.5.7 1 .7.5 0 .8-.2.8-1V10h1.8v5.8zm7.2.2c0 1.5-1.2 2.4-3 2.4-1.3 0-2.3-.6-2.9-1.5l1.4-.8c.4.6.8.9 1.6.9.7 0 1.1-.3 1.1-.8 0-.5-.4-.7-1.4-1.1-1.6-.6-2.4-1.3-2.4-2.6 0-1.4 1.1-2.4 2.8-2.4 1.2 0 2.1.5 2.6 1.4l-1.4.8c-.3-.5-.7-.7-1.2-.7-.6 0-1 .3-1 .7 0 .5.3.7 1.3 1.1 1.6.6 2.5 1.3 2.5 2.6z"
          />
        </svg>
      );
    case 'sql':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7.5" ry="2.8" fill="#60A5FA" />
          <path fill="none" stroke="#93C5FD" strokeWidth="1.6" d="M4.5 6v12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V6" />
          <path fill="none" stroke="#60A5FA" strokeWidth="1.6" d="M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8" />
        </svg>
      );
    case 'bash':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2.5" y="4" width="19" height="16" rx="2" fill="#2A313D" stroke="#4EAA25" strokeWidth="1.2" />
          <path d="M6.8 9.2L10.5 12l-3.7 2.8" fill="none" stroke="#4EAA25" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12.2 15h5" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'pytorch':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#EE4C2C"
            d="M16.9 7.1l-1.5 1.5a4.8 4.8 0 1 1-6.8 0L12.7 4.5 11.2 3 7.1 7.1a6.9 6.9 0 1 0 9.8 0z"
          />
          <circle cx="14.6" cy="5.7" r="1.2" fill="#EE4C2C" />
        </svg>
      );
    case 'onnx':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="none"
            stroke="#9FB0CF"
            strokeWidth="1.7"
            d="M5 12l4-6h6l4 6-4 6H9l-4-6zm4-6l6 12m0-12L9 18"
          />
          <circle cx="5" cy="12" r="2" fill="#FFFFFF" />
          <circle cx="19" cy="12" r="2" fill="#FFFFFF" />
          <circle cx="9" cy="6" r="1.6" fill="#60A5FA" />
          <circle cx="15" cy="18" r="1.6" fill="#60A5FA" />
        </svg>
      );
    case 'qdrant':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#DC244C" d="M12 2.5L20 7v10l-8 4.5L4 17V7l8-4.5z" />
          <path fill="#171717" d="M12 6.8l4.2 2.4v4.8L12 16.4 7.8 14V9.2L12 6.8z" />
          <path fill="#FF6B88" d="M14 14l4 2.5-1.7 1.3-3.7-2.4L14 14z" />
        </svg>
      );
    case 'fastapi':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#009688" />
          <path fill="#FFFFFF" d="M13.2 5.5L7.6 13.1h4.1L10.8 18.5l5.6-7.6h-4.1l.9-5.4z" />
        </svg>
      );
    case 'ollama':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#FFFFFF"
            d="M8.5 3.5c1 0 1.7 1.2 1.8 3h3.4c.1-1.8.8-3 1.8-3 1.1 0 1.8 1.5 1.7 3.8.8.8 1.3 2 1.3 3.4 0 2.7-1.7 4.7-4 5.2v4.6h-5v-4.6c-2.3-.5-4-2.5-4-5.2 0-1.4.5-2.6 1.3-3.4-.1-2.3.6-3.8 1.7-3.8z"
          />
          <circle cx="9.6" cy="10.4" r="1" fill="#171717" />
          <circle cx="14.4" cy="10.4" r="1" fill="#171717" />
          <path fill="#171717" d="M11 12.6h2l-1 1.1z" />
        </svg>
      );
    case 'numpy':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#4DABCF" d="M12 2.5L20 7v4.5l-8-4.5-8 4.5V7l8-4.5z" />
          <path fill="#4D77CF" d="M4 11.5L12 16v5.5L4 17v-5.5z" />
          <path fill="#2C5282" d="M20 11.5L12 16v5.5l8-4.5v-5.5z" />
          <path fill="#FFFFFF" d="M9.6 9.5v5h1.1v-2.7l2.5 2.7h1.2v-5h-1.1v2.8l-2.5-2.8H9.6z" />
        </svg>
      );
    case 'scipy':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#0054A6" />
          <path
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
            d="M5.5 14.5c2.2-1.8 4.2 1.2 6.5-.8s4.2-3.4 6.2-2.2"
          />
          <circle cx="18.2" cy="11.5" r="1.4" fill="#FFD43B" />
        </svg>
      );
    case 'pandas':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="6" y="3.5" width="2.5" height="6" fill="#FFFFFF" />
          <rect x="6" y="10.8" width="2.5" height="2" fill="#E70488" />
          <rect x="6" y="14.2" width="2.5" height="6.2" fill="#FFFFFF" />
          <rect x="10.7" y="7" width="2.5" height="10" fill="#FFD43B" />
          <rect x="15.5" y="3.5" width="2.5" height="6.2" fill="#FFFFFF" />
          <rect x="15.5" y="11" width="2.5" height="2" fill="#130754" stroke="#9FB0CF" strokeWidth="0.6" />
          <rect x="15.5" y="14.4" width="2.5" height="6.1" fill="#FFFFFF" />
        </svg>
      );
    case 'opentelemetry':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#F5A800" d="M16.5 4l3.5 3.5-8.2 8.2-3.5-3.5L16.5 4z" />
          <circle cx="7.5" cy="16.5" r="3.6" fill="#425CC7" stroke="#FFFFFF" strokeWidth="1.2" />
          <circle cx="7.5" cy="16.5" r="1.3" fill="#FFFFFF" />
        </svg>
      );
    case 'bifrost':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="none" stroke="#9FB0CF" strokeWidth="1.8" d="M3 16c2.5-6 5.5-9 9-9s6.5 3 9 9" />
          <path fill="none" stroke="#D4FF3E" strokeWidth="1.8" d="M6 16c1.8-4 3.8-6 6-6s4.2 2 6 6" />
          <circle cx="12" cy="16" r="2.2" fill="#FFFFFF" />
        </svg>
      );
    case 'tavily':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" fill="none" stroke="#60A5FA" strokeWidth="1.6" />
          <circle cx="12" cy="12" r="4.8" fill="none" stroke="#9FB0CF" strokeWidth="1.3" strokeDasharray="2 2" />
          <path fill="#3B82F6" d="M12 12l6.2-3.8A8.5 8.5 0 0 1 20.5 12H12z" opacity="0.85" />
          <circle cx="12" cy="12" r="1.8" fill="#D4FF3E" />
        </svg>
      );
    case 'kubernetes':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#326CE5" d="M12 2.2l7.8 3.7 1.9 8.4-5.4 6.7H7.7l-5.4-6.7 1.9-8.4L12 2.2z" />
          <circle cx="12" cy="12" r="4.2" fill="none" stroke="#FFFFFF" strokeWidth="1.5" />
          <path
            stroke="#FFFFFF"
            strokeWidth="1.3"
            strokeLinecap="round"
            d="M12 5.4v3.2m0 6.8v3.2M6.2 9l2.7 1.7m6.2 2.6l2.7 1.7M17.8 9l-2.7 1.7m-6.2 2.6L6.2 15"
          />
          <circle cx="12" cy="12" r="1.4" fill="#FFFFFF" />
        </svg>
      );
    case 'docker':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <g fill="#2496ED">
            <rect x="4" y="10" width="2.8" height="2.6" />
            <rect x="7.3" y="10" width="2.8" height="2.6" />
            <rect x="10.6" y="10" width="2.8" height="2.6" />
            <rect x="7.3" y="6.8" width="2.8" height="2.6" />
            <rect x="10.6" y="6.8" width="2.8" height="2.6" />
            <rect x="13.9" y="10" width="2.8" height="2.6" />
            <path d="M2.5 13.6h14.7c.7-1.2 1.8-1.8 3-1.6.9.2 1.5.7 1.8 1.5-.9.9-2 1.2-3 1.2-1 3.3-3.7 5.3-8.1 5.3-5.2 0-8.4-2.5-8.4-6.4z" />
          </g>
        </svg>
      );
    case 'linux':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#1E293B" stroke="#FFFFFF" strokeWidth="1.2" d="M12 3c2.5 0 4 2.4 4 5.5 0 2.1 2.2 4.6 2.2 7.2 0 2.2-2.7 3.8-6.2 3.8s-6.2-1.6-6.2-3.8c0-2.6 2.2-5.1 2.2-7.2C8 5.4 9.5 3 12 3z" />
          <ellipse cx="12" cy="14.5" rx="3.4" ry="4.2" fill="#FFFFFF" />
          <circle cx="10.6" cy="7.6" r="0.9" fill="#FFFFFF" />
          <circle cx="13.4" cy="7.6" r="0.9" fill="#FFFFFF" />
          <path fill="#FCC624" d="M10.4 9.6h3.2l-1.6 1.6zM7.6 18.8l2.6-.7.8 1.6-3.4.5zm8.8 0l-2.6-.7-.8 1.6 3.4.5z" />
        </svg>
      );
    case 'sqlite':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="3.5" y="4" width="13.5" height="16" rx="2" fill="#0F80CC" />
          <path fill="#FFFFFF" d="M19.5 3.5c-4.2 1.2-8.2 6.8-9.2 13.5 1.8-2.8 4.4-5.4 6.9-6.9-2.2 2.4-3.7 5.2-4.6 8 1.6-1.8 4.7-4.8 6.4-9.5.9-2.4.9-4 .5-5.1z" />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#F05032"
            d="M21.4 10.9l-8.3-8.3a1.5 1.5 0 0 0-2.1 0L9.1 4.5l2.2 2.2a1.8 1.8 0 0 1 2.2 2.2l2.1 2.1a1.8 1.8 0 1 1-1.1 1l-2-2v5.1a1.8 1.8 0 1 1-1.4-.1V9.7a1.8 1.8 0 0 1-1-2.3L7.9 5.2l-5.3 5.3a1.5 1.5 0 0 0 0 2.1l8.3 8.3a1.5 1.5 0 0 0 2.1 0l8.4-8.4a1.5 1.5 0 0 0 0-1.6z"
          />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#FFFFFF"
            d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.6 9.6 0 0 1 12 6.8c.85 0 1.7.11 2.5.34 1.9-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 22 12c0-5.52-4.48-10-10-10z"
          />
        </svg>
      );
    case 'cmake':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#064F8C" d="M12 2.5L2.5 20.5l9.9-8.5L12 2.5z" />
          <path fill="#BE2128" d="M12 2.5l1.3 12.2 8.2 5.8L12 2.5z" />
          <path fill="#239120" d="M2.5 20.5h19l-9.2-6.5-9.8 6.5z" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="#61DAFB" />
          <g fill="none" stroke="#61DAFB" strokeWidth="1.4">
            <ellipse cx="12" cy="12" rx="9.2" ry="3.7" />
            <ellipse cx="12" cy="12" rx="9.2" ry="3.7" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9.2" ry="3.7" transform="rotate(120 12 12)" />
          </g>
        </svg>
      );
    case 'nextjs':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#000000" stroke="#FFFFFF" strokeWidth="1.1" />
          <path fill="#FFFFFF" d="M8.5 16.5V7.8l7.9 10.1a7.4 7.4 0 0 1-1.3.7L9.8 11.4v5.1H8.5zm6.1-8.7h1.3v6.1l-1.3-1.7V7.8z" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#38BDF8"
            d="M12 6.5c-2.6 0-4.2 1.3-4.9 3.9 1-1.3 2.1-1.8 3.4-1.5.7.2 1.3.7 1.9 1.4 1 1 2.1 2.2 4.5 2.2 2.6 0 4.2-1.3 4.9-3.9-1 1.3-2.1 1.8-3.4 1.5-.7-.2-1.3-.7-1.9-1.4-1-1-2.1-2.2-4.5-2.2zM7.1 12.2c-2.6 0-4.2 1.3-4.9 3.9 1-1.3 2.1-1.8 3.4-1.5.7.2 1.3.7 1.9 1.4 1 1 2.1 2.2 4.5 2.2 2.6 0 4.2-1.3 4.9-3.9-1 1.3-2.1 1.8-3.4 1.5-.7-.2-1.3-.7-1.9-1.4-1-1-2.1-2.2-4.5-2.2z"
          />
        </svg>
      );
    case 'vite':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#646CFF" d="M21 5L12.3 20.4a.8.8 0 0 1-1.4 0L3 5a.8.8 0 0 1 .8-1.2l8.2 1.5 8.2-1.5A.8.8 0 0 1 21 5z" />
          <path fill="#FFD43B" d="M15.8 3.3l-5.3 1L10 11.4l2.1-.5-.6 3.5 1.1.3-1 3.7 5.2-9.5-2.2.4 1.2-6z" />
        </svg>
      );
    case 'gsap':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#0AE448" />
          <path
            fill="#0A1128"
            d="M12.3 11.3v2h2.3c-.3 1.1-1.2 1.8-2.4 1.8-1.6 0-2.7-1.2-2.7-3.1s1.1-3.1 2.7-3.1c1 0 1.7.4 2.1 1.2l1.8-1c-.8-1.4-2.2-2.2-3.9-2.2-2.8 0-4.9 2.1-4.9 5.1s2.1 5.1 4.9 5.1c2.8 0 4.6-2 4.6-4.9v-.9h-4.5z"
          />
        </svg>
      );
    case 'webgl':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="none" stroke="#9FB0CF" strokeWidth="1.5" d="M12 3l8 4.6v8.8L12 21l-8-4.6V7.6L12 3z" />
          <path fill="#990000" d="M12 3l8 4.6-8 4.4-8-4.4L12 3z" opacity="0.88" />
          <path fill="#E5484D" d="M4 7.6l8 4.4V21l-8-4.6V7.6z" opacity="0.72" />
          <path fill="#FFFFFF" d="M12 12l8-4.4v8.8L12 21v-9z" opacity="0.22" />
        </svg>
      );
    case 'leetcode':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="none"
            stroke="#FFA116"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M14.2 4.5l-5.8 5.8a2.5 2.5 0 0 0 0 3.5l5.4 5.4a2.5 2.5 0 0 0 3.5 0l1.6-1.6"
          />
          <path fill="none" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" d="M10.4 12h7.2" />
          <path fill="none" stroke="#9FB0CF" strokeWidth="1.9" strokeLinecap="round" d="M11.6 7.1l2.6-2.6" />
        </svg>
      );
    case 'codeforces':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="3.5" y="10" width="4.4" height="10" rx="0.8" fill="#FACC15" />
          <rect x="9.8" y="4.5" width="4.4" height="15.5" rx="0.8" fill="#3B82F6" />
          <rect x="16.1" y="12.5" width="4.4" height="7.5" rx="0.8" fill="#EF4444" />
        </svg>
      );
  }
}
