// Inline SVG icons. Every icon takes a `className` so colours/sizes are controlled with Tailwind.
import { INSTAGRAM_PATH, WHATSAPP_PATH } from './brandPaths';

// Arrow pointing right. Rotate with Tailwind (rotate-90, rotate-180, -rotate-45, ...)
export function Arrow({ className = '' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 12 14" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        clipRule="evenodd"
        d="m11.996 7.003.004.004-1.446 1.446-.004-.004-4.687 4.687-1.447-1.446 3.668-3.667H0V5.977h8.078L4.41 2.31 5.857.864l4.693 4.693.003-.004L11.999 7l-.003.003Z"
      />
    </svg>
  );
}

// Chevron pointing up. Used next to nav items that have a dropdown (rotate-180 = pointing down).
export function Chevron({ className = '' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 11 6" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        clipRule="evenodd"
        d="M10.27 4.78 5.49 0l-.01.01-.01-.009L.694 4.78l1.06 1.06 3.728-3.727 3.728 3.729 1.06-1.061Z"
      />
    </svg>
  );
}

export function WhatsApp({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d={WHATSAPP_PATH} />
    </svg>
  );
}

export function Instagram({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d={INSTAGRAM_PATH} />
    </svg>
  );
}

export function Phone({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
    </svg>
  );
}

export function Star({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="m10 1.5 2.5 5.3 5.8.8-4.2 4.1 1 5.8L10 14.7l-5.1 2.8 1-5.8L1.7 7.6l5.8-.8L10 1.5Z" />
    </svg>
  );
}
