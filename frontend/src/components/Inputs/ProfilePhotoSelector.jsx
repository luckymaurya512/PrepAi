import { useRef, useState } from 'react';
import { HiCamera, HiUser } from 'react-icons/hi';
import { getInitials } from '../../utils/helper';
import { fileToBase64, validateImageFile } from '../../utils/uploadImage';
import toast from 'react-hot-toast';

const ProfilePhotoSelector = ({ name = '', imageUrl, onImageChange }) => {
  const inputRef = useRef(null);
  const [preview, setPreview] = useState(imageUrl || null);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const validation = validateImageFile(file, 2);
    if (!validation.valid) {
      toast.error(validation.error);
      return;
    }

    try {
      const base64 = await fileToBase64(file);
      setPreview(base64);
      onImageChange(base64);
    } catch {
      toast.error('Failed to process image. Please try again.');
    }
  };

  const handleRemove = (e) => {
    e.stopPropagation();
    setPreview(null);
    onImageChange(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
      <div
        onClick={() => inputRef.current?.click()}
        style={{
          position: 'relative',
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          cursor: 'pointer',
          border: '1px solid var(--color-border-hover)',
          overflow: 'hidden',
          background: 'var(--color-bg-elevated)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'border-color var(--transition-fast)',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = 'var(--color-border-strong)';
          e.currentTarget.querySelector('.overlay').style.opacity = '1';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = 'var(--color-border-hover)';
          e.currentTarget.querySelector('.overlay').style.opacity = '0';
        }}
      >
        {preview ? (
          <img src={preview} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : name ? (
          <span style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>
            {getInitials(name)}
          </span>
        ) : (
          <HiUser size={28} color="var(--color-text-muted)" />
        )}

        <div
          className="overlay"
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(0,0,0,0.6)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '2px',
            opacity: 0,
            transition: 'opacity var(--transition-fast)',
          }}
        >
          <HiCamera size={16} color="white" />
          <span style={{ fontSize: '0.625rem', color: 'white', fontWeight: 500 }}>Upload</span>
        </div>
      </div>

      {preview && (
        <button
          type="button"
          onClick={handleRemove}
          style={{
            fontSize: '0.72rem',
            color: 'var(--color-danger)',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          Remove photo
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        style={{ display: 'none' }}
        id="profile-photo-input"
      />

      <p style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)' }}>
        Optional profile photo (max 2MB)
      </p>
    </div>
  );
};

export default ProfilePhotoSelector;
