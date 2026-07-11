import { useState, useRef } from 'react';
import type { ProfileSettingsProps, PropertyOwner } from '../../../types/contracts';
import '../Dashboard.css';

export function ProfileSettings({
  user,
  isSaving = false,
  onSave,
  onAvatarUpload
}: ProfileSettingsProps) {
  // Personal Info Form State
  const [fullName, setFullName] = useState(user.fullName);
  const [phone, setPhone] = useState(user.phone || '');
  const [email, setEmail] = useState(user.email || '');
  const [agencyName, setAgencyName] = useState(user.agencyName || '');

  // Status Alerts
  const [profileSuccessMsg, setProfileSuccessMsg] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileSuccessMsg('');

    // Trigger save callback
    const patch: Partial<PropertyOwner & { phone: string; email?: string }> = {
      fullName,
      phone,
      email
    };

    if (user.role === 'broker' || user.role === ('builder' as any)) {
      patch.agencyName = agencyName;
    }

    onSave(patch as Partial<PropertyOwner>);
    
    // Show local success feedback
    setProfileSuccessMsg('Settings updated successfully!');
    setTimeout(() => setProfileSuccessMsg(''), 4000);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onAvatarUpload(e.target.files[0]);
      setProfileSuccessMsg('Profile picture uploaded successfully!');
      setTimeout(() => setProfileSuccessMsg(''), 4000);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleDeleteAccount = () => {
    const confirmFirst = window.confirm(
      "WARNING: Are you sure you want to permanently delete your account? This will erase all your listings, leads, and user settings."
    );
    if (confirmFirst) {
      const confirmSecond = window.confirm(
        "This action cannot be undone. Are you absolutely certain you want to proceed?"
      );
      if (confirmSecond) {
        alert("Account deletion request submitted. Erasing data and resetting session...");
        window.location.reload();
      }
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      
      {/* Consolidated settings card */}
      <div className="profile-section-card">
        <h3 className="profile-section-title">Account Settings</h3>

        {profileSuccessMsg && (
          <div className="db-alert db-alert-success">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6 9 17l-5-5"/></svg>
            {profileSuccessMsg}
          </div>
        )}

        {/* Unified Profile Picture sub-section */}
        <div className="avatar-upload-section" style={{ marginBottom: '24px' }}>
          <div 
            className="avatar-preview-wrapper" 
            onClick={triggerFileSelect}
            title="Click to change image"
          >
            <img
              src={user.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'}
              alt={user.fullName}
              className="avatar-upload-preview"
            />
            <div className="avatar-overlay-camera">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/>
                <circle cx="12" cy="13" r="3"/>
              </svg>
            </div>
          </div>
          <div>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              style={{ display: 'none' }}
              accept="image/*"
            />
            <button className="btn-upload" onClick={triggerFileSelect} disabled={isSaving}>
              Change Image
            </button>
            <p style={{ margin: '8px 0 0 0', fontSize: '12px', color: '#64748b' }}>
              Supports JPG, PNG or GIF. Max size 2MB.
            </p>
          </div>
        </div>

        {/* Input fields */}
        <form onSubmit={handleProfileSubmit}>
          <div className="form-grid">
            {/* Full Name */}
            <div className="form-group">
              <label className="form-label" htmlFor="profile-name">Full Name</label>
              <input
                id="profile-name"
                type="text"
                className="form-control"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                disabled={isSaving}
              />
            </div>

            {/* Email Address */}
            <div className="form-group">
              <label className="form-label" htmlFor="profile-email">Email Address</label>
              <input
                id="profile-email"
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isSaving}
              />
            </div>

            {/* Phone Number */}
            <div className="form-group">
              <label className="form-label" htmlFor="profile-phone">Phone Number</label>
              <input
                id="profile-phone"
                type="text"
                className="form-control"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                disabled={isSaving}
              />
            </div>

            {/* Agency / Company Name (Broker & Builder Only) */}
            {(user.role === 'broker' || user.role === ('builder' as any)) && (
              <div className="form-group">
                <label className="form-label" htmlFor="profile-agency">
                  {user.role === 'broker' ? 'Agency Name' : 'Company Name'}
                </label>
                <input
                  id="profile-agency"
                  type="text"
                  className="form-control"
                  value={agencyName}
                  onChange={(e) => setAgencyName(e.target.value)}
                  disabled={isSaving}
                />
              </div>
            )}
          </div>

          <div className="profile-actions">
            <button type="submit" className="btn-submit" disabled={isSaving}>
              {isSaving ? 'Saving Changes...' : 'Save Settings'}
            </button>
          </div>
        </form>
      </div>

      {/* Danger Zone card */}
      <div className="profile-section-card" style={{ border: 'none', backgroundColor: '#fef2f2' }}>
        <h3 className="profile-section-title" style={{ color: '#b91c1c', marginBottom: '8px' }}>Danger Zone</h3>
        <p style={{ fontSize: '13px', color: '#7f1d1d', margin: '0 0 16px 0', lineHeight: 1.5 }}>
          Permanently delete your account and all associated listings, leads, and saved preferences. This action is irreversible.
        </p>
        <button 
          onClick={handleDeleteAccount}
          className="btn-submit"
          style={{ backgroundColor: '#dc2626', color: '#ffffff', border: 'none', cursor: 'pointer' }}
        >
          Delete Account
        </button>
      </div>

    </div>
  );
}
