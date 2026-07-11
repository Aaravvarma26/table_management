import { useState } from 'react';
import type { Story } from '@ladle/react';
import { ProfileSettings } from './ProfileSettings';
import type { ProfileSettingsProps, PropertyOwner } from '../../../types/contracts';

const mockUser = {
  id: 'broker-1',
  fullName: 'Amit Verma',
  avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
  role: 'broker' as const,
  agencyName: 'Apex Realty Solutions',
  isVerified: true,
  phone: '+91 98765 43210',
  email: 'amit.verma@apexrealty.in'
};

export const Default: Story<ProfileSettingsProps> = () => {
  const [user, setUser] = useState<PropertyOwner & { phone: string; email?: string }>(mockUser);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = (patch: Partial<PropertyOwner & { phone: string; email?: string }>) => {
    setIsSaving(true);
    setTimeout(() => {
      setUser((prev) => ({ ...prev, ...patch }));
      setIsSaving(false);
    }, 800);
  };

  const handleAvatarUpload = (file: File) => {
    setIsSaving(true);
    // Simulate image read & load as dataURL for visual update
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUser((prev) => ({ ...prev, avatarUrl: reader.result as string }));
      }
      setIsSaving(false);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div style={{ padding: '24px', background: '#f8fafc', minHeight: '100vh' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '24px', fontWeight: 800, marginBottom: '24px', color: '#0f172a' }}>
          Profile Settings Page Sandbox
        </h1>
        <ProfileSettings
          user={user}
          isSaving={isSaving}
          onSave={handleSave as any}
          onAvatarUpload={handleAvatarUpload}
        />
      </div>
    </div>
  );
};
