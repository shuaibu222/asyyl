import { site } from "@/content/site";

/** The Asyyl logo in a white box as tall as the buttons. */
export function Logo() {
  return (
    <a href="/" className="logo">
      <svg viewBox="0 0 150 128" width="34" height="29" aria-hidden="true">
        <path fill="currentColor" d="M7.8 105.2 53.2 13.8C57.4 5.3 64.4 1 74.1 1c8.5 0 15.2 3.6 19.9 10.7 4.5 6.8 4.7 14 .7 21.7L76.9 67.8c-2.8 5.4-2.6 10.8.5 16.1 3 5.1 3.1 10.2.3 15.4l-5.2 9.7c-4.3 8-10.8 12-19.5 12H21.5c-6.2 0-10.8-2.4-13.6-7.1-1.7-2.8-1.7-5.7-.1-8.7Z" />
        <path fill="currentColor" d="M82 63c4-8 11-12 20-12 8 0 14 4 19 12l26 45c2 4 2 7 0 10-2 3-5 4-9 4h-22c-8 0-14-4-18-11L81 78c-3-6-3-10 1-15Z" />
      </svg>
      <span>{site.name}</span>
    </a>
  );
}
