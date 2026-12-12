/**
 * Tanda merek: lingkaran (lingkar) dengan satu rumpun padi di dalamnya.
 * Warnanya ikut currentColor supaya bisa dipakai di latar terang maupun gelap.
 */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
      className={className}
      fill="none"
    >
      <circle
        cx="16"
        cy="16"
        r="13.1"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M16 23.4v-8.6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M15.9 19.4c-3 0-4.8-2.1-5.1-4.9 2.9-.3 4.8 1.6 5.1 4.9Z"
        fill="currentColor"
        opacity="0.75"
      />
      <path
        d="M16.1 15.9c3 0 4.8-2.1 5.1-4.9-2.9-.3-4.8 1.6-5.1 4.9Z"
        fill="var(--accent)"
      />
    </svg>
  );
}
