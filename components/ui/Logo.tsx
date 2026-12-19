import { site } from "@/content/site";

/** The flat Asyyl mark and wordmark, as tall as the buttons. */
export function Logo() {
  return (
    <a href="/" className="logo">
      <span className="logo-mark" aria-hidden="true" />
      <span>{site.name}</span>
    </a>
  );
}
