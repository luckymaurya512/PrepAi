import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast, { Toaster } from 'react-hot-toast';
import { HiPlus, HiX, HiCollection, HiBookmark, HiChip, HiTrash } from 'react-icons/hi';
import DashboardLayout from '../../components/Layouts/DashboardLayout';
import SessionCard from '../../components/Cards/SessionCard';
import SummaryCard from '../../components/Cards/SummaryCard';
import SkeletonLoader from '../../components/Loader/SkeletonLoader';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import { TECH_ROLES, EXPERIENCE_LEVELS } from '../../utils/data';
import { useUser } from '../../context/userContext';

const INITIAL_FORM = {
  role: '',
  customRole: '',
  experience: '',
  topicsToFocus: '',
  description: '',
};

const Dashboard = () => {
  const { user } = useUser();
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(INITIAL_FORM);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [totalSessions, setTotalSessions] = useState(0);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const fetchSessions = useCallback(async (pageNum = 1, append = false) => {
    if (pageNum === 1) setLoading(true);
    else setLoadingMore(true);

    try {
      const { data } = await axiosInstance.get(`${API_PATHS.SESSIONS.BASE}?page=${pageNum}&limit=6`);
      const newSessions = data.sessions || [];
      setSessions((prev) => (append ? [...prev, ...newSessions] : newSessions));
      setHasMore(data.hasMore);
      setTotalSessions(data.totalSessions);
      setPage(pageNum);
    } catch {
      toast.error('Failed to load sessions');
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  useEffect(() => {
    fetchSessions(1);
  }, [fetchSessions]);

  const handleLoadMore = () => {
    if (!loadingMore && hasMore) {
      fetchSessions(page + 1, true);
    }
  };

  const handleFormChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleCreateSession = async (e) => {
    e.preventDefault();
    const role = form.role === 'custom' ? form.customRole.trim() : form.role;
    if (!role || !form.experience) {
      toast.error('Please select a role and experience level');
      return;
    }

    setCreating(true);
    try {
      const { data } = await axiosInstance.post(API_PATHS.SESSIONS.BASE, {
        role,
        experience: form.experience,
        topicsToFocus: form.topicsToFocus,
        description: form.description,
      });
      setSessions((prev) => [data, ...prev]);
      setTotalSessions((n) => n + 1);
      setForm(INITIAL_FORM);
      setShowModal(false);
      toast.success('Session created.');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create session');
    } finally {
      setCreating(false);
    }
  };

  const handleDeleteSession = async (id) => {
    setConfirmDeleteId(id);
  };

  const confirmDelete = async () => {
    if (!confirmDeleteId) return;
    try {
      await axiosInstance.delete(API_PATHS.SESSIONS.DELETE(confirmDeleteId));
      setSessions((prev) => prev.filter((s) => s._id !== confirmDeleteId));
      setTotalSessions((n) => Math.max(0, n - 1));
      toast.success('Session deleted');
    } catch {
      toast.error('Failed to delete session');
    } finally {
      setConfirmDeleteId(null);
    }
  };

  const pinnedTotal = sessions.reduce(
    (sum, s) => sum + (s.questions?.filter((q) => q.isPinned).length || 0),
    0
  );
  const questionsTotal = sessions.reduce((s, sess) => s + (sess.questions?.length || 0), 0);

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

      {/* Page Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          marginBottom: '1.75rem',
          flexWrap: 'wrap',
          gap: '1rem',
        }}
      >
        <div>
          <h1
            style={{
              fontSize: '1.5rem',
              fontWeight: 600,
              letterSpacing: '-0.03em',
              color: 'var(--color-text-primary)',
              marginBottom: '0.2rem',
            }}
          >
            Sessions
          </h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
            Welcome back, {user?.name?.split(' ')[0] || 'there'}. Manage your interview prep workspaces.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="btn-primary"
          id="create-session-btn"
        >
          <HiPlus size={16} />
          New session
        </button>
      </div>

      {/* Metric Row */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '0.875rem',
          marginBottom: '2rem',
        }}
      >
        <SummaryCard
          icon={<HiCollection size={16} />}
          title="Total sessions"
          value={totalSessions}
          subtitle="Active workspaces"
        />
        <SummaryCard
          icon={<HiBookmark size={16} />}
          title="Pinned questions"
          value={pinnedTotal}
          subtitle="Bookmarked for review"
        />
        <SummaryCard
          icon={<HiChip size={16} />}
          title="Generated questions"
          value={questionsTotal}
          subtitle="Across loaded sessions"
        />
      </div>

      {/* Sessions Grid */}
      {loading ? (
        <SkeletonLoader count={6} />
      ) : sessions.length === 0 ? (
        <div
          className="surface-card"
          style={{
            padding: '4rem 1.5rem',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--color-border)',
              background: 'var(--color-bg-elevated)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--color-text-muted)',
              marginBottom: '1rem',
            }}
          >
            <HiCollection size={18} />
          </div>
          <h3
            style={{
              fontSize: '1rem',
              fontWeight: 600,
              letterSpacing: '-0.015em',
              color: 'var(--color-text-primary)',
              marginBottom: '0.35rem',
            }}
          >
            No sessions yet
          </h3>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.25rem', fontSize: '0.85rem', maxWidth: '340px' }}>
            Create your first session and generate tailored technical interview questions.
          </p>
          <button onClick={() => setShowModal(true)} className="btn-primary">
            <HiPlus size={16} />
            Create first session
          </button>
        </div>
      ) : (
        <>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: '0.875rem',
              marginBottom: '1.75rem',
            }}
          >
            {sessions.map((session) => (
              <SessionCard key={session._id} session={session} onDelete={handleDeleteSession} />
            ))}
          </div>

          {hasMore && (
            <div style={{ textAlign: 'center', paddingTop: '0.25rem' }}>
              <button onClick={handleLoadMore} disabled={loadingMore} className="btn-ghost">
                {loadingMore ? (
                  <>
                    <div
                      style={{
                        width: '13px',
                        height: '13px',
                        border: '2px solid var(--color-border)',
                        borderTop: '2px solid var(--color-text-primary)',
                        borderRadius: '50%',
                        animation: 'spin 0.7s linear infinite',
                      }}
                    />
                    Loading...
                  </>
                ) : (
                  'Load more sessions'
                )}
              </button>
            </div>
          )}
        </>
      )}

      {/* Create Session Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => e.target === e.currentTarget && !creating && setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.97, opacity: 0, y: 8 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.97, opacity: 0, y: 8 }}
              transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
              className="surface-card"
              style={{
                width: '100%',
                maxWidth: '500px',
                padding: '1.5rem',
                maxHeight: '90vh',
                overflowY: 'auto',
                boxShadow: 'var(--shadow-dropdown)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
                <div>
                  <h2
                    style={{
                      fontSize: '1.05rem',
                      fontWeight: 600,
                      letterSpacing: '-0.02em',
                      color: 'var(--color-text-primary)',
                    }}
                  >
                    New interview session
                  </h2>
                  <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '0.2rem' }}>
                    Generates 10 tailored questions for your target role.
                  </p>
                </div>
                <button
                  onClick={() => !creating && setShowModal(false)}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'var(--color-text-muted)',
                    padding: '0.25rem',
                    display: 'flex',
                  }}
                  aria-label="Close modal"
                >
                  <HiX size={18} />
                </button>
              </div>

              <form onSubmit={handleCreateSession} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
                <div>
                  <label
                    style={{
                      fontSize: '0.8125rem',
                      fontWeight: 500,
                      color: 'var(--color-text-secondary)',
                      display: 'block',
                      marginBottom: '0.375rem',
                    }}
                  >
                    Target role <span style={{ color: 'var(--color-danger)' }}>*</span>
                  </label>
                  <select
                    name="role"
                    value={form.role}
                    onChange={handleFormChange}
                    className="input-field"
                    required
                    style={{ cursor: 'pointer' }}
                  >
                    <option value="" disabled style={{ background: 'var(--color-bg-card)', color: 'var(--color-text-muted)' }}>
                      Select a role...
                    </option>
                    {TECH_ROLES.map((r) => (
                      <option key={r} value={r} style={{ background: 'var(--color-bg-card)', color: 'var(--color-text-primary)' }}>
                        {r}
                      </option>
                    ))}
                    <option value="custom" style={{ background: 'var(--color-bg-card)', color: 'var(--color-text-primary)' }}>
                      Custom role...
                    </option>
                  </select>
                </div>

                {form.role === 'custom' && (
                  <div>
                    <label
                      style={{
                        fontSize: '0.8125rem',
                        fontWeight: 500,
                        color: 'var(--color-text-secondary)',
                        display: 'block',
                        marginBottom: '0.375rem',
                      }}
                    >
                      Custom role name <span style={{ color: 'var(--color-danger)' }}>*</span>
                    </label>
                    <input
                      name="customRole"
                      type="text"
                      value={form.customRole}
                      onChange={handleFormChange}
                      placeholder="e.g. Rust Systems Engineer"
                      className="input-field"
                      required
                    />
                  </div>
                )}

                <div>
                  <label
                    style={{
                      fontSize: '0.8125rem',
                      fontWeight: 500,
                      color: 'var(--color-text-secondary)',
                      display: 'block',
                      marginBottom: '0.45rem',
                    }}
                  >
                    Experience level <span style={{ color: 'var(--color-danger)' }}>*</span>
                  </label>
                  <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                    {EXPERIENCE_LEVELS.map((level) => {
                      const active = form.experience === level;
                      return (
                        <button
                          key={level}
                          type="button"
                          onClick={() => setForm((prev) => ({ ...prev, experience: level }))}
                          style={{
                            padding: '0.35rem 0.75rem',
                            borderRadius: '6px',
                            border: '1px solid',
                            borderColor: active ? 'var(--color-btn-bg)' : 'var(--color-border)',
                            background: active ? 'var(--color-btn-bg)' : 'transparent',
                            color: active ? 'var(--color-btn-text)' : 'var(--color-text-secondary)',
                            fontSize: '0.78rem',
                            fontWeight: 500,
                            cursor: 'pointer',
                            fontFamily: 'var(--font-sans)',
                            transition: 'all var(--transition-fast)',
                          }}
                        >
                          {level}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    style={{
                      fontSize: '0.8125rem',
                      fontWeight: 500,
                      color: 'var(--color-text-secondary)',
                      display: 'block',
                      marginBottom: '0.375rem',
                    }}
                  >
                    Focus topics{' '}
                    <span style={{ fontSize: '0.74rem', fontWeight: 400, color: 'var(--color-text-muted)' }}>
                      (optional, comma-separated)
                    </span>
                  </label>
                  <input
                    name="topicsToFocus"
                    type="text"
                    value={form.topicsToFocus}
                    onChange={handleFormChange}
                    placeholder="e.g. React Hooks, System Design, TypeScript"
                    className="input-field"
                  />
                </div>

                <div>
                  <label
                    style={{
                      fontSize: '0.8125rem',
                      fontWeight: 500,
                      color: 'var(--color-text-secondary)',
                      display: 'block',
                      marginBottom: '0.375rem',
                    }}
                  >
                    Notes{' '}
                    <span style={{ fontSize: '0.74rem', fontWeight: 400, color: 'var(--color-text-muted)' }}>
                      (optional)
                    </span>
                  </label>
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handleFormChange}
                    placeholder="e.g. Final technical round at Acme Corp"
                    className="input-field"
                    rows={3}
                    style={{ resize: 'vertical', minHeight: '76px', lineHeight: 1.55 }}
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', marginTop: '0.35rem', paddingTop: '1rem', borderTop: '1px solid var(--color-border)' }}>
                  <button
                    type="button"
                    onClick={() => !creating && setShowModal(false)}
                    className="btn-ghost"
                    disabled={creating}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary" disabled={creating}>
                    {creating ? (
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
                        Generating...
                      </>
                    ) : (
                      'Create session'
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {confirmDeleteId && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => e.target === e.currentTarget && setConfirmDeleteId(null)}
          >
            <motion.div
              initial={{ scale: 0.97, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.97, opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="surface-card"
              style={{ width: '100%', maxWidth: '380px', padding: '1.5rem', boxShadow: 'var(--shadow-dropdown)' }}
            >
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'rgba(239, 68, 68, 0.1)',
                  border: '1px solid rgba(239, 68, 68, 0.22)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-danger)',
                  marginBottom: '0.875rem',
                }}
              >
                <HiTrash size={17} />
              </div>
              <h3
                style={{
                  fontSize: '1rem',
                  fontWeight: 600,
                  letterSpacing: '-0.02em',
                  color: 'var(--color-text-primary)',
                  marginBottom: '0.35rem',
                }}
              >
                Delete session?
              </h3>
              <p style={{ fontSize: '0.84rem', color: 'var(--color-text-muted)', marginBottom: '1.25rem', lineHeight: 1.55 }}>
                This permanently removes the session and all generated questions. This cannot be undone.
              </p>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                <button onClick={() => setConfirmDeleteId(null)} className="btn-ghost">
                  Cancel
                </button>
                <button onClick={confirmDelete} className="btn-danger" style={{ padding: '0.5rem 1rem' }}>
                  Delete session
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </DashboardLayout>
  );
};

export default Dashboard;
