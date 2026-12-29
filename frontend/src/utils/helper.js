export const getInitials = (name = '') => {
  if (!name) return '?';
  return name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

export const validateEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

export const truncateText = (text, maxLength = 100) => {
  if (!text) return '';
  return text.length > maxLength ? `${text.slice(0, maxLength)}...` : text;
};

export const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

// Restrained semantic dot colors for seniority levels
export const getExperienceColor = (experience) => {
  const map = {
    'Entry Level': '#22c55e',
    Junior: '#14b8a6',
    'Mid Level': '#60a5fa',
    Senior: '#a1a1aa',
    Lead: '#f59e0b',
    Principal: '#ef4444',
  };
  return map[experience] || '#a1a1aa';
};

export const debounce = (fn, delay = 300) => {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), delay);
  };
};
