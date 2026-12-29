import logo from '../assets/prepai-logo.png';

const BrandLogo = ({ size = 28, showWordmark = true }) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem', flexShrink: 0 }}>
    <img
      src={logo}
      alt="PrepAI"
      width={size}
      height={size}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        objectFit: 'contain',
        borderRadius: `${Math.round(size * 0.25)}px`,
        display: 'block',
        flexShrink: 0,
      }}
    />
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
