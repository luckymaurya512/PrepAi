const SkeletonBlock = ({ width = '100%', height = '1rem', style = {} }) => (
  <div className="skeleton" style={{ width, height, ...style }} />
);

const SessionCardSkeleton = () => (
  <div
    className="surface-card"
    style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.875rem' }}
  >
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <SkeletonBlock width="32%" height="0.7rem" />
      <SkeletonBlock width="22px" height="22px" />
    </div>
    <SkeletonBlock width="68%" height="1.1rem" />
    <div style={{ display: 'flex', gap: '0.4rem' }}>
      <SkeletonBlock width="72px" height="1.35rem" />
      <SkeletonBlock width="88px" height="1.35rem" />
    </div>
    <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '0.75rem', borderTop: '1px solid var(--color-border)' }}>
      <SkeletonBlock width="64px" height="0.75rem" />
      <SkeletonBlock width="90px" height="0.75rem" />
    </div>
  </div>
);

const SkeletonLoader = ({ count = 6 }) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
      gap: '0.875rem',
    }}
  >
    {Array.from({ length: count }).map((_, i) => (
      <SessionCardSkeleton key={i} />
    ))}
  </div>
);

export default SkeletonLoader;
