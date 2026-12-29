import { useNavigate } from 'react-router-dom';
import { HiTrash, HiBookmark, HiArrowRight } from 'react-icons/hi';
import { formatDate, getExperienceColor, truncateText } from '../../utils/helper';

const SessionCard = ({ session, onDelete }) => {
  const navigate = useNavigate();
  const pinnedCount = session.questions?.filter((q) => q.isPinned).length || 0;
  const totalQuestions = session.questions?.length || 0;
  const expColor = getExperienceColor(session.experience);

  const handleCardClick = () => navigate(`/session/${session._id}`);
  const handleDelete = (e) => {
    e.stopPropagation();
    onDelete(session._id);
  };

  return (
    <div
      className="surface-card surface-card-interactive"
      onClick={handleCardClick}
      style={{
        padding: '1.25rem',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.875rem',
        position: 'relative',
      }}
    >
      {/* Top Row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
            <span
              style={{
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                background: expColor,
                flexShrink: 0,
              }}
            />
            <span
              style={{
                fontSize: '0.72rem',
                fontWeight: 500,
                color: 'var(--color-text-muted)',
                fontFamily: 'var(--font-mono)',
                textTransform: 'uppercase',
                letterSpacing: '0.04em',
              }}
            >
              {session.experience}
            </span>
          </div>

          <h3
            style={{
              fontSize: '0.975rem',
              fontWeight: 600,
              letterSpacing: '-0.02em',
              color: 'var(--color-text-primary)',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {session.role}
          </h3>

          {session.description && (
            <p
              style={{
                fontSize: '0.8125rem',
                color: 'var(--color-text-muted)',
                marginTop: '0.25rem',
                lineHeight: 1.45,
              }}
            >
              {truncateText(session.description, 68)}
            </p>
          )}
        </div>

        <button
          onClick={handleDelete}
          style={{
            background: 'transparent',
            border: '1px solid transparent',
            borderRadius: 'var(--radius-sm)',
            padding: '0.35rem',
            color: 'var(--color-text-muted)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            transition: 'color var(--transition-fast), background-color var(--transition-fast), border-color var(--transition-fast)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = 'var(--color-danger)';
            e.currentTarget.style.background = 'rgba(239, 68, 68, 0.08)';
            e.currentTarget.style.borderColor = 'rgba(239, 68, 68, 0.25)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = 'var(--color-text-muted)';
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.borderColor = 'transparent';
          }}
          aria-label="Delete session"
          title="Delete session"
        >
          <HiTrash size={15} />
        </button>
      </div>

      {/* Topics */}
      {session.topicsToFocus && (
        <div style={{ display: 'flex', gap: '0.375rem', flexWrap: 'wrap' }}>
          {session.topicsToFocus
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean)
            .slice(0, 3)
            .map((topic, idx) => (
              <span key={idx} className="badge badge-primary">
                {truncateText(topic, 22)}
              </span>
            ))}
        </div>
      )}

      {/* Footer Meta */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingTop: '0.75rem',
          marginTop: 'auto',
          borderTop: '1px solid var(--color-border)',
          fontSize: '0.75rem',
          color: 'var(--color-text-muted)',
          fontFamily: 'var(--font-mono)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem', fontVariantNumeric: 'tabular-nums' }}>
          <span>{totalQuestions} Q</span>
          {pinnedCount > 0 && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', color: 'var(--color-warning)' }}>
              <HiBookmark size={12} />
              {pinnedCount}
            </span>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span>{formatDate(session.createdAt)}</span>
          <HiArrowRight size={13} color="var(--color-text-secondary)" />
        </div>
      </div>
    </div>
  );
};

export default SessionCard;
