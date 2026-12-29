const SummaryCard = ({ icon, title, value, subtitle }) => {
  return (
    <div
      className="surface-card"
      style={{
        padding: '1.125rem 1.25rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span
          style={{
            fontSize: '0.78rem',
            color: 'var(--color-text-muted)',
            fontWeight: 500,
            letterSpacing: '-0.01em',
          }}
        >
          {title}
        </span>
        <span style={{ color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center' }}>
          {icon}
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
        <span
          style={{
            fontSize: '1.75rem',
            fontWeight: 600,
            letterSpacing: '-0.03em',
            color: 'var(--color-text-primary)',
            lineHeight: 1.1,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {value}
        </span>
      </div>

      {subtitle && (
        <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SummaryCard;
