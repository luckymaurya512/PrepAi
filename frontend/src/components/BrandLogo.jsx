/**
 * Minimal geometric monochrome logo mark for PrepAI.
 * Automatically adapts to dark and light themes via CSS custom properties.
 */
const BrandLogo = ({ size = 26, showWordmark = true }) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem', flexShrink: 0 }}>
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ display: 'block', flexShrink: 0 }}
    >
      <rect
        x="1"
        y="1"
        width="30"
        height="30"
        rx="8"
        fill="var(--color-btn-bg)"
      />
      {/* Clean geometric stacked slash/prompt mark */}
      <path
        d="M11 22V10h5.2c2.55 0 4.3 1.55 4.3 3.9 0 2.35-1.75 3.9-4.3 3.9h-2.5V22H11Zm2.7-6.5h2.3c1.05 0 1.72-.62 1.72-1.6 0-.98-.67-1.6-1.72-1.6h-2.3v3.2Z"
        fill="var(--color-btn-text)"
      />
      <rect
        x="20"
        y="19.5"
        width="3.5"
        height="2.5"
        rx="0.75"
        fill="var(--color-btn-text)"
      />
    </svg>
    {showWordmark && (
      <span
        style={{
          fontWeight: 600,
          fontSize: '0.95rem',
          letterSpacing: '-0.025em',
          color: 'var(--color-text-primary)',
          lineHeight: 1,
        }}
      >
        PrepAI
      </span>
    )}
  </span>
);

export default BrandLogo;
