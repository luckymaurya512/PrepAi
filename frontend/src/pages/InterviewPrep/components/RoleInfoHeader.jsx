import { useNavigate } from 'react-router-dom';
import { HiArrowLeft, HiChip, HiDatabase } from 'react-icons/hi';
import { getExperienceColor } from '../../../utils/helper';

const RoleInfoHeader = ({ session }) => {
  const navigate = useNavigate();
  if (!session) return null;

  const expColor = getExperienceColor(session.experience);
  const topics = session.topicsToFocus
    ? session.topicsToFocus.split(',').map((t) => t.trim()).filter(Boolean)
    : [];

  return (
    <div style={{ marginBottom: '2rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--color-border)' }}>
      {/* Back link */}
      <button
        onClick={() => navigate('/dashboard')}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.4rem',
          background: 'none',
          border: 'none',
          padding: 0,
          marginBottom: '1rem',
          color: 'var(--color-text-muted)',
          fontSize: '0.8125rem',
          fontWeight: 500,
          cursor: 'pointer',
          fontFamily: 'var(--font-sans)',
          transition: 'color var(--transition-fast)',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-text-primary)')}
        onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-text-muted)')}
      >
        <HiArrowLeft size={14} />
        Back to sessions
      </button>

      {/* Title & Meta */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: '1rem',
          flexWrap: 'wrap',
        }}
      >
        <div>
          <h1
            style={{
              fontSize: '1.65rem',
              fontWeight: 600,
              letterSpacing: '-0.03em',
              color: 'var(--color-text-primary)',
              lineHeight: 1.2,
            }}
          >
            {session.role}
          </h1>
          {session.description && (
            <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', marginTop: '0.35rem' }}>
              {session.description}
            </p>
          )}
        </div>

        {session.isAIGenerated ? (
          <span className="badge badge-success">
            <HiChip size={12} />
            AI generated
          </span>
        ) : (
          <span className="badge badge-warning">
            <HiDatabase size={12} />
            System fallback
          </span>
        )}
      </div>

      {/* Tags Row */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center', marginTop: '1rem' }}>
        <span className="badge badge-primary font-mono">
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: expColor }} />
          {session.experience}
        </span>

        {topics.slice(0, 6).map((topic, i) => (
          <span key={i} className="badge badge-primary">
            {topic}
          </span>
        ))}

        {topics.length > 6 && (
          <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
            +{topics.length - 6} more
          </span>
        )}
      </div>
    </div>
  );
};

export default RoleInfoHeader;
