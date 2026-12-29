import { useState } from 'react';
import { HiBookmark, HiChevronDown, HiLightBulb, HiCheck } from 'react-icons/hi';
import { motion, AnimatePresence } from 'framer-motion';
import AIResponseRenderer from './AIResponseRenderer';
import axiosInstance from '../../../utils/axiosInstance';
import { API_PATHS } from '../../../utils/apiPaths';
import toast from 'react-hot-toast';

const QuestionCard = ({ question, index, onPinToggle }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [explanation, setExplanation] = useState('');
  const [loadingExplanation, setLoadingExplanation] = useState(false);
  const [pinLoading, setPinLoading] = useState(false);

  const handleTogglePin = async (e) => {
    e.stopPropagation();
    setPinLoading(true);
    try {
      await axiosInstance.put(API_PATHS.QUESTIONS.TOGGLE_PIN(question._id));
      onPinToggle(question._id);
    } catch {
      toast.error('Failed to toggle pin');
    } finally {
      setPinLoading(false);
    }
  };

  const handleExplain = async (e) => {
    e.stopPropagation();
    if (!isOpen) setIsOpen(true);
    if (explanation) {
      setShowExplanation((v) => !v);
      return;
    }
    setLoadingExplanation(true);
    setShowExplanation(true);
    try {
      const { data } = await axiosInstance.post(API_PATHS.AI.EXPLAIN_CONCEPT, {
        concept: question.question,
        context: question.answer,
      });
      setExplanation(data.explanation);
    } catch {
      toast.error('Failed to generate explanation');
      setShowExplanation(false);
    } finally {
      setLoadingExplanation(false);
    }
  };

  const displayNum = String(index + 1).padStart(2, '0');

  return (
    <div
      className="surface-card"
      style={{
        overflow: 'hidden',
        borderColor: isOpen ? 'var(--color-border-hover)' : 'var(--color-border)',
      }}
    >
      {/* Question Header */}
      <div
        onClick={() => setIsOpen((v) => !v)}
        style={{
          padding: '1rem 1.25rem',
          display: 'flex',
          alignItems: 'flex-start',
          gap: '0.875rem',
          cursor: 'pointer',
          userSelect: 'none',
          background: isOpen ? 'var(--color-bg-elevated)' : 'transparent',
          transition: 'background-color var(--transition-fast)',
        }}
      >
        <span
          className="font-mono"
          style={{
            fontSize: '0.75rem',
            fontWeight: 500,
            color: isOpen ? 'var(--color-text-primary)' : 'var(--color-text-muted)',
            marginTop: '3px',
            minWidth: '22px',
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {displayNum}
        </span>

        <p
          style={{
            flex: 1,
            fontSize: '0.92rem',
            fontWeight: 500,
            letterSpacing: '-0.01em',
            color: 'var(--color-text-primary)',
            lineHeight: 1.5,
          }}
        >
          {question.question}
        </p>

        {/* Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexShrink: 0 }}>
          <button
            onClick={handleExplain}
            title="Deep explanation"
            aria-label="Deep explanation"
            style={{
              background: showExplanation ? 'var(--color-bg-hover)' : 'transparent',
              border: '1px solid',
              borderColor: showExplanation ? 'var(--color-border-strong)' : 'var(--color-border)',
              color: showExplanation ? 'var(--color-text-primary)' : 'var(--color-text-muted)',
              borderRadius: 'var(--radius-sm)',
              width: '28px',
              height: '28px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all var(--transition-fast)',
            }}
          >
            <HiLightBulb size={14} />
          </button>

          <button
            onClick={handleTogglePin}
            disabled={pinLoading}
            title={question.isPinned ? 'Unpin question' : 'Pin question'}
            aria-label={question.isPinned ? 'Unpin question' : 'Pin question'}
            style={{
              background: question.isPinned ? 'rgba(245, 158, 11, 0.1)' : 'transparent',
              border: '1px solid',
              borderColor: question.isPinned ? 'rgba(245, 158, 11, 0.3)' : 'var(--color-border)',
              color: question.isPinned ? 'var(--color-warning)' : 'var(--color-text-muted)',
              borderRadius: 'var(--radius-sm)',
              width: '28px',
              height: '28px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all var(--transition-fast)',
              opacity: pinLoading ? 0.5 : 1,
            }}
          >
            <HiBookmark size={14} />
          </button>

          <div
            style={{
              width: '24px',
              height: '28px',
              color: 'var(--color-text-muted)',
              transform: isOpen ? 'rotate(180deg)' : 'rotate(0)',
              transition: 'transform var(--transition-fast)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <HiChevronDown size={17} />
          </div>
        </div>
      </div>

      {/* Expandable Answer */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <div
              style={{
                padding: '1.125rem 1.25rem 1.25rem 3.5rem',
                borderTop: '1px solid var(--color-border)',
                background: 'var(--color-bg-card)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  marginBottom: '0.5rem',
                }}
              >
                <HiCheck size={13} color="var(--color-success)" />
                <span
                  className="font-mono"
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    color: 'var(--color-text-muted)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                  }}
                >
                  Answer
                </span>
              </div>
              <AIResponseRenderer content={question.answer} />
            </div>

            {/* Deep Explanation */}
            <AnimatePresence initial={false}>
              {showExplanation && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  style={{ overflow: 'hidden' }}
                >
                  <div
                    style={{
                      padding: '1.125rem 1.25rem 1.25rem 3.5rem',
                      borderTop: '1px solid var(--color-border)',
                      background: 'var(--color-bg-subtle)',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        marginBottom: '0.5rem',
                      }}
                    >
                      <HiLightBulb size={13} color="var(--color-text-secondary)" />
                      <span
                        className="font-mono"
                        style={{
                          fontSize: '0.7rem',
                          fontWeight: 600,
                          color: 'var(--color-text-muted)',
                          textTransform: 'uppercase',
                          letterSpacing: '0.06em',
                        }}
                      >
                        Deep explanation
                      </span>
                    </div>
                    {loadingExplanation ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', padding: '0.4rem 0' }}>
                        <div
                          style={{
                            width: '14px',
                            height: '14px',
                            border: '2px solid var(--color-border)',
                            borderTop: '2px solid var(--color-text-primary)',
                            borderRadius: '50%',
                            animation: 'spin 0.7s linear infinite',
                          }}
                        />
                        <span style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
                          Generating explanation...
                        </span>
                      </div>
                    ) : (
                      <AIResponseRenderer content={explanation} />
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default QuestionCard;
