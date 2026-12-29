import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  HiArrowRight,
  HiChip,
  HiBookOpen,
  HiBookmark,
  HiLightBulb,
  HiCollection,
  HiLightningBolt,
  HiCheck,
} from 'react-icons/hi';
import { HOW_IT_WORKS } from '../utils/data';
import { useUser } from '../context/userContext';
import logo from '../assets/PrepAi_logo.png';

const FEATURES = [
  {
    icon: HiChip,
    title: 'Role-specific generation',
    description: 'Questions calibrated to your exact role, seniority level, and target stack.',
  },
  {
    icon: HiBookOpen,
    title: 'Structured markdown answers',
    description: 'Clean expandable explanations with syntax-highlighted code blocks and trade-offs.',
  },
  {
    icon: HiBookmark,
    title: 'Pin and prioritize',
    description: 'Bookmark high-signal questions to build a focused review list before the interview.',
  },
  {
    icon: HiLightBulb,
    title: 'Deep concept breakdowns',
    description: 'Request a deeper explanation on any question without leaving the session view.',
  },
  {
    icon: HiCollection,
    title: 'Organized workspaces',
    description: 'Keep separate prep sessions for every company, role, and loop you are targeting.',
  },
  {
    icon: HiLightningBolt,
    title: 'Fast feedback loop',
    description: 'Generate 10 tailored questions in seconds and expand with 5 more whenever you need.',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: i * 0.06, ease: [0.2, 0, 0, 1] },
  }),
};

const LandingPage = () => {
  const navigate = useNavigate();
  const { user } = useUser();

  const handleGetStarted = () => navigate(user ? '/dashboard' : '/signup');

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg)', overflowX: 'hidden' }}>
      {/* ─── Header ─────────────────────────────────────────────── */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 40,
          background: 'var(--color-bg-header)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: '1px solid var(--color-border)',
        }}
      >
        <div
          style={{
            maxWidth: '1180px',
            margin: '0 auto',
            padding: '0 1.5rem',
            height: '58px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
            <img
              src={logo}
              alt="PrepAI"
              style={{ width: '26px', height: '26px', objectFit: 'contain', borderRadius: '6px' }}
            />
            <span
              style={{
                fontWeight: 600,
                fontSize: '0.95rem',
                letterSpacing: '-0.02em',
                color: 'var(--color-text-primary)',
              }}
            >
              PrepAI
            </span>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            {user ? (
              <button
                onClick={() => navigate('/dashboard')}
                className="btn-primary"
                style={{ padding: '0.45rem 0.95rem', fontSize: '0.8125rem' }}
              >
                Dashboard
                <HiArrowRight size={14} />
              </button>
            ) : (
              <>
                <button
                  onClick={() => navigate('/login')}
                  className="btn-ghost"
                  style={{ padding: '0.45rem 0.9rem', fontSize: '0.8125rem', borderColor: 'transparent' }}
                >
                  Sign in
                </button>
                <button
                  onClick={() => navigate('/signup')}
                  className="btn-primary"
                  style={{ padding: '0.45rem 0.95rem', fontSize: '0.8125rem' }}
                >
                  Get started
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* ─── Hero ───────────────────────────────────────────────── */}
      <section style={{ position: 'relative', padding: '5.5rem 1.5rem 5rem', overflow: 'hidden' }}>
        <div
          className="bg-grid"
          style={{ position: 'absolute', inset: 0, opacity: 0.55, pointerEvents: 'none' }}
        />

        <div style={{ maxWidth: '880px', margin: '0 auto', position: 'relative', textAlign: 'center' }}>
          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0} style={{ marginBottom: '1.5rem' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.28rem 0.75rem',
                borderRadius: '999px',
                border: '1px solid var(--color-border)',
                background: 'var(--color-bg-card)',
                fontSize: '0.75rem',
                fontWeight: 500,
                color: 'var(--color-text-secondary)',
                fontFamily: 'var(--font-mono)',
              }}
            >
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--color-success)' }} />
              Powered by Google Gemini
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
            style={{
              fontSize: 'clamp(2.25rem, 5.4vw, 3.75rem)',
              fontWeight: 600,
              lineHeight: 1.08,
              letterSpacing: '-0.035em',
              color: 'var(--color-text-primary)',
              marginBottom: '1.25rem',
            }}
          >
            Technical interview prep,
            <br />
            <span style={{ color: 'var(--color-text-muted)' }}>structured for engineers.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
            style={{
              fontSize: '1.025rem',
              color: 'var(--color-text-secondary)',
              maxWidth: '560px',
              margin: '0 auto 2.25rem',
              lineHeight: 1.65,
            }}
          >
            Generate role-calibrated questions, inspect clean markdown answers,
            and pin the concepts that matter — without sifting through scattered blog posts.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={3}
            style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}
          >
            <button
              onClick={handleGetStarted}
              className="btn-primary"
              id="hero-get-started-btn"
              style={{ padding: '0.7rem 1.4rem', fontSize: '0.9rem' }}
            >
              Start preparing free
              <HiArrowRight size={15} />
            </button>
            <button
              onClick={() => navigate('/login')}
              className="btn-ghost"
              style={{ padding: '0.7rem 1.4rem', fontSize: '0.9rem' }}
            >
              Sign in
            </button>
          </motion.div>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={4}
            style={{
              marginTop: '1.25rem',
              fontSize: '0.75rem',
              color: 'var(--color-text-muted)',
              fontFamily: 'var(--font-mono)',
            }}
          >
            No credit card required · Unlimited sessions · Markdown + code support
          </motion.p>
        </div>

        {/* Product Preview */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.5, ease: [0.2, 0, 0, 1] }}
          style={{ maxWidth: '760px', margin: '3.75rem auto 0', position: 'relative' }}
        >
          <div
            className="surface-card"
            style={{ overflow: 'hidden', boxShadow: 'var(--shadow-card)', textAlign: 'left' }}
          >
            {/* Window Bar */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.7rem 1rem',
                borderBottom: '1px solid var(--color-border)',
                background: 'var(--color-bg-subtle)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
                <span className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', fontWeight: 500 }}>
                  sessions / senior-react-developer
                </span>
              </div>
              <span className="badge badge-success">
                <HiCheck size={11} />
                10 questions
              </span>
            </div>

            {/* Preview Rows */}
            <div style={{ padding: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {[
                { q: 'What is the difference between useCallback and useMemo?', open: true },
                { q: 'Explain how React fiber scheduling prioritizes concurrent updates.' },
                { q: 'How do you diagnose unnecessary re-renders in a large tree?' },
              ].map((item, i) => (
                <div
                  key={i}
                  style={{
                    padding: '0.875rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    border: `1px solid ${item.open ? 'var(--color-border-hover)' : 'var(--color-border)'}`,
                    background: item.open ? 'var(--color-bg-elevated)' : 'transparent',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span
                      className="font-mono"
                      style={{
                        fontSize: '0.72rem',
                        color: item.open ? 'var(--color-text-primary)' : 'var(--color-text-muted)',
                        minWidth: '20px',
                      }}
                    >
                      0{i + 1}
                    </span>
                    <span
                      style={{
                        fontSize: '0.875rem',
                        color: item.open ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
                        fontWeight: item.open ? 500 : 400,
                      }}
                    >
                      {item.q}
                    </span>
                  </div>

                  {item.open && (
                    <div
                      style={{
                        marginTop: '0.75rem',
                        marginLeft: '1.95rem',
                        paddingLeft: '0.875rem',
                        borderLeft: '2px solid var(--color-border-strong)',
                        fontSize: '0.8125rem',
                        color: 'var(--color-text-secondary)',
                        lineHeight: 1.65,
                      }}
                    >
                      <code>useCallback</code> caches a function reference across renders, while{' '}
                      <code>useMemo</code> caches the result of an expensive calculation. Reach for{' '}
                      <code>useCallback</code> when passing callbacks to memoized children or effect
                      dependency arrays.
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* ─── Features (Architectural Hairline Grid) ─────────────── */}
      <section style={{ padding: '4.5rem 1.5rem', borderTop: '1px solid var(--color-border)' }}>
        <div style={{ maxWidth: '1180px', margin: '0 auto' }}>
          <div style={{ maxWidth: '520px', marginBottom: '2.75rem' }}>
            <span
              className="font-mono"
              style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}
            >
              Capabilities
            </span>
            <h2
              style={{
                fontSize: 'clamp(1.6rem, 3.2vw, 2.15rem)',
                fontWeight: 600,
                letterSpacing: '-0.03em',
                color: 'var(--color-text-primary)',
                marginTop: '0.5rem',
              }}
            >
              Built for focused preparation.
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              borderTop: '1px solid var(--color-border)',
              borderLeft: '1px solid var(--color-border)',
            }}
          >
            {FEATURES.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04, duration: 0.3 }}
                  style={{
                    padding: '1.75rem',
                    borderRight: '1px solid var(--color-border)',
                    borderBottom: '1px solid var(--color-border)',
                    background: 'var(--color-bg)',
                  }}
                >
                  <div
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--color-border)',
                      background: 'var(--color-bg-card)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--color-text-primary)',
                      marginBottom: '1rem',
                    }}
                  >
                    <Icon size={17} />
                  </div>
                  <h3
                    style={{
                      fontSize: '0.95rem',
                      fontWeight: 600,
                      letterSpacing: '-0.015em',
                      color: 'var(--color-text-primary)',
                      marginBottom: '0.4rem',
                    }}
                  >
                    {feature.title}
                  </h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Workflow ───────────────────────────────────────────── */}
      <section style={{ padding: '4.5rem 1.5rem', borderTop: '1px solid var(--color-border)' }}>
        <div style={{ maxWidth: '1180px', margin: '0 auto' }}>
          <div style={{ maxWidth: '520px', marginBottom: '2.75rem' }}>
            <span
              className="font-mono"
              style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}
            >
              Workflow
            </span>
            <h2
              style={{
                fontSize: 'clamp(1.6rem, 3.2vw, 2.15rem)',
                fontWeight: 600,
                letterSpacing: '-0.03em',
                color: 'var(--color-text-primary)',
                marginTop: '0.5rem',
              }}
            >
              Four steps to interview-ready.
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1.25rem',
            }}
          >
            {HOW_IT_WORKS.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.3 }}
                className="surface-card"
                style={{ padding: '1.5rem' }}
              >
                <span
                  className="font-mono"
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    color: 'var(--color-text-muted)',
                    display: 'block',
                    marginBottom: '1rem',
                  }}
                >
                  {step.step}
                </span>
                <h3
                  style={{
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    letterSpacing: '-0.015em',
                    color: 'var(--color-text-primary)',
                    marginBottom: '0.4rem',
                  }}
                >
                  {step.title}
                </h3>
                <p style={{ fontSize: '0.84rem', color: 'var(--color-text-muted)', lineHeight: 1.55 }}>
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Bottom CTA ─────────────────────────────────────────── */}
      <section style={{ padding: '4.5rem 1.5rem 5.5rem', borderTop: '1px solid var(--color-border)' }}>
        <div
          className="surface-card"
          style={{
            maxWidth: '1180px',
            margin: '0 auto',
            padding: 'clamp(2.25rem, 5vw, 3.5rem)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1.5rem',
            background: 'var(--color-bg-subtle)',
          }}
        >
          <div style={{ maxWidth: '520px' }}>
            <h2
              style={{
                fontSize: 'clamp(1.4rem, 3vw, 1.9rem)',
                fontWeight: 600,
                letterSpacing: '-0.03em',
                color: 'var(--color-text-primary)',
                marginBottom: '0.5rem',
              }}
            >
              Ready for your next technical loop?
            </h2>
            <p style={{ fontSize: '0.925rem', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
              Create your first role-specific session in under a minute.
            </p>
          </div>
          <button
            onClick={handleGetStarted}
            className="btn-primary"
            id="cta-get-started-btn"
            style={{ padding: '0.7rem 1.5rem', fontSize: '0.9rem' }}
          >
            Create free account
            <HiArrowRight size={15} />
          </button>
        </div>
      </section>

      {/* ─── Footer ─────────────────────────────────────────────── */}
      <footer style={{ borderTop: '1px solid var(--color-border)', padding: '1.75rem 1.5rem' }}>
        <div
          style={{
            maxWidth: '1180px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.75rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <img src={logo} alt="PrepAI" style={{ width: '20px', height: '20px', objectFit: 'contain', borderRadius: '4px' }} />
            <span style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--color-text-primary)' }}>PrepAI</span>
          </div>
          <p style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
            Technical interview preparation · Powered by Google Gemini
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
