const SpinnerLoader = ({ size = 28, color = 'var(--color-text-primary)' }) => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
      <div
        style={{
          width: size,
          height: size,
          border: '2px solid var(--color-border)',
          borderTop: `2px solid ${color}`,
          borderRadius: '50%',
          animation: 'spin 0.7s linear infinite',
        }}
      />
    </div>
  );
};

export default SpinnerLoader;
