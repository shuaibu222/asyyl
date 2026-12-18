/** The arrow at the end of a link row. It moves a little on hover (see .go in globals.css). */
export function Arrow({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <path d="M4 20h30M22 8l12 12-12 12" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="square" />
    </svg>
  );
}
