import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast, { Toaster } from 'react-hot-toast';
import Input from '../../components/Inputs/Input';
import ProfilePhotoSelector from '../../components/Inputs/ProfilePhotoSelector';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import { validateEmail } from '../../utils/helper';
import { useUser } from '../../context/userContext';
import logo from '../../assets/PrepAi_logo.png';

const SignUp = () => {
  const { login } = useUser();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [profileImage, setProfileImage] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.email) newErrors.email = 'Email is required';
    else if (!validateEmail(form.email)) newErrors.email = 'Enter a valid email';
    if (!form.password) newErrors.password = 'Password is required';
    else if (form.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    if (form.password !== form.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    try {
      const { data } = await axiosInstance.post(API_PATHS.AUTH.REGISTER, {
        name: form.name.trim(),
        email: form.email.toLowerCase().trim(),
        password: form.password,
        profileImageUrl: profileImage || null,
      });
      login(data);
      toast.success('Account created.');
      navigate('/dashboard');
    } catch (err) {
      const errorMsg =
        err.response?.data?.message ||
        (err.code === 'ERR_NETWORK' || err.message === 'Network Error'
          ? 'Cannot connect to server. Please ensure the backend server is running.'
          : err.message) ||
        'Registration failed. Please try again.';
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--color-bg)',
        padding: '2rem 1rem',
        position: 'relative',
      }}
    >
      <div
        className="bg-grid"
        style={{ position: 'absolute', inset: 0, opacity: 0.4, pointerEvents: 'none' }}
      />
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

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.2, 0, 0, 1] }}
        className="surface-card"
        style={{ width: '100%', maxWidth: '410px', padding: '2rem', position: 'relative' }}
      >
        <div style={{ marginBottom: '1.5rem' }}>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', marginBottom: '1.25rem' }}>
            <img src={logo} alt="PrepAI" style={{ width: '26px', height: '26px', objectFit: 'contain', borderRadius: '6px' }} />
            <span style={{ fontWeight: 600, fontSize: '0.92rem', color: 'var(--color-text-primary)', letterSpacing: '-0.02em' }}>
              PrepAI
            </span>
          </Link>
          <h1
            style={{
              fontSize: '1.35rem',
              fontWeight: 600,
              letterSpacing: '-0.03em',
              color: 'var(--color-text-primary)',
              marginBottom: '0.3rem',
            }}
          >
            Create account
          </h1>
          <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
            Set up your workspace for technical interview prep.
          </p>
        </div>

        <ProfilePhotoSelector
          name={form.name}
          imageUrl={profileImage}
          onImageChange={setProfileImage}
        />

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem', marginTop: '1.25rem' }}>
          <Input
            label="Full name"
            id="name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            placeholder="Alex Rivera"
            required
            error={errors.name}
            autoComplete="name"
          />
          <Input
            label="Email"
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@company.com"
            required
            error={errors.email}
            autoComplete="email"
          />
          <Input
            label="Password"
            id="password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Minimum 6 characters"
            required
            error={errors.password}
            autoComplete="new-password"
          />
          <Input
            label="Confirm password"
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            value={form.confirmPassword}
            onChange={handleChange}
            placeholder="Repeat your password"
            required
            error={errors.confirmPassword}
            autoComplete="new-password"
          />

          <button
            type="submit"
            className="btn-primary"
            disabled={loading}
            style={{ marginTop: '0.375rem', padding: '0.65rem', width: '100%' }}
          >
            {loading ? 'Creating account...' : 'Create account'}
          </button>
        </form>

        <p style={{ textAlign: 'center', fontSize: '0.8125rem', color: 'var(--color-text-muted)', marginTop: '1.5rem' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: 'var(--color-text-primary)', fontWeight: 500, textDecoration: 'underline', textUnderlineOffset: '3px' }}>
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default SignUp;
