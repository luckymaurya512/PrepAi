import { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';
import { HiBookmark, HiPlus, HiBookOpen } from 'react-icons/hi';
import DashboardLayout from '../../components/Layouts/DashboardLayout';
import SpinnerLoader from '../../components/Loader/SpinnerLoader';
import RoleInfoHeader from './components/RoleInfoHeader';
import QuestionCard from './components/QuestionCard';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';

const QUESTIONS_PER_PAGE = 5;

const InterviewPrep = () => {
  const { sessionId } = useParams();
  const [session, setSession] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [generatingMore, setGeneratingMore] = useState(false);
  const [visibleCount, setVisibleCount] = useState(QUESTIONS_PER_PAGE);

  const fetchSession = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await axiosInstance.get(API_PATHS.SESSIONS.BY_ID(sessionId));
      setSession(data);
      const sorted = [...(data.questions || [])].sort((a, b) => {
        if (a.isPinned === b.isPinned) return 0;
        return a.isPinned ? -1 : 1;
      });
      setQuestions(sorted);
    } catch {
      toast.error('Failed to load session');
    } finally {
      setLoading(false);
    }
  }, [sessionId]);

  useEffect(() => {
    fetchSession();
  }, [fetchSession]);

  const handleGenerateMore = async () => {
    setGeneratingMore(true);
    try {
      const { data } = await axiosInstance.post(API_PATHS.SESSIONS.GENERATE_MORE(sessionId));
      setSession(data);
      const sorted = [...(data.questions || [])].sort((a, b) => {
        if (a.isPinned === b.isPinned) return 0;
        return a.isPinned ? -1 : 1;
      });
      setQuestions(sorted);
      setVisibleCount(sorted.length);
      toast.success('Added 5 new questions.');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to generate more questions');
    } finally {
      setGeneratingMore(false);
    }
  };

  const handlePinToggle = (questionId) => {
    setQuestions((prev) => {
      const updated = prev.map((q) =>
        q._id === questionId ? { ...q, isPinned: !q.isPinned } : q
      );
      return [...updated].sort((a, b) => {
        if (a.isPinned === b.isPinned) return 0;
        return a.isPinned ? -1 : 1;
      });
    });
  };

  const pinnedQuestions = questions.filter((q) => q.isPinned);
  const allQuestions = questions;
  const visibleQuestions = allQuestions.slice(0, visibleCount);
  const hasMore = visibleCount < allQuestions.length;

  if (loading) {
    return (
      <DashboardLayout>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '55vh',
            gap: '0.75rem',
          }}
        >
          <SpinnerLoader size={28} />
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>Loading session...</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: 'var(--color-toast-bg)',
            color: 'var(--color-toast-text)',
            border: '1px solid var(--color-border)',
            fontSize: '0.85rem',
          },
        }}
      />

      <RoleInfoHeader session={session} />

      {/* Pinned Questions */}
      {pinnedQuestions.length > 0 && (
        <section style={{ marginBottom: '2.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <HiBookmark size={15} color="var(--color-warning)" />
            <h2
              style={{
                fontSize: '0.875rem',
                fontWeight: 600,
                letterSpacing: '-0.01em',
                color: 'var(--color-text-primary)',
              }}
            >
              Pinned
            </h2>
            <span className="badge badge-warning font-mono">{pinnedQuestions.length}</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {pinnedQuestions.map((q, i) => (
              <QuestionCard key={q._id} question={q} index={i} onPinToggle={handlePinToggle} />
            ))}
          </div>
        </section>
      )}

      {/* All Questions */}
      <section>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '0.75rem',
            flexWrap: 'wrap',
            gap: '0.5rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <HiBookOpen size={15} color="var(--color-text-muted)" />
            <h2
              style={{
                fontSize: '0.875rem',
                fontWeight: 600,
                letterSpacing: '-0.01em',
                color: 'var(--color-text-primary)',
              }}
            >
              All questions
            </h2>
            <span className="badge badge-primary font-mono">{allQuestions.length}</span>
          </div>
          <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
            Select a row to reveal the answer, request a deep breakdown, or pin it.
          </p>
        </div>

        {allQuestions.length === 0 ? (
          <div className="surface-card" style={{ padding: '3rem 1.5rem', textAlign: 'center' }}>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
              No questions generated yet for this session.
            </p>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {visibleQuestions.map((q, i) => (
                <QuestionCard key={q._id} question={q} index={i} onPinToggle={handlePinToggle} />
              ))}
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.625rem',
                flexWrap: 'wrap',
                marginTop: '1.75rem',
              }}
            >
              {hasMore && (
                <button
                  onClick={() => setVisibleCount((n) => n + QUESTIONS_PER_PAGE)}
                  className="btn-ghost"
                >
                  Show more ({allQuestions.length - visibleCount} left)
                </button>
              )}

              <button
                onClick={handleGenerateMore}
                disabled={generatingMore}
                className="btn-primary"
              >
                {generatingMore ? (
                  <>
                    <div
                      style={{
                        width: '13px',
                        height: '13px',
                        border: '2px solid rgba(128,128,128,0.35)',
                        borderTop: '2px solid currentColor',
                        borderRadius: '50%',
                        animation: 'spin 0.7s linear infinite',
                      }}
                    />
                    Generating 5 questions...
                  </>
                ) : (
                  <>
                    <HiPlus size={15} />
                    Generate 5 more
                  </>
                )}
              </button>
            </div>
          </>
        )}
      </section>
    </DashboardLayout>
  );
};

export default InterviewPrep;
