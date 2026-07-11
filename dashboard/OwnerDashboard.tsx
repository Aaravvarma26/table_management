import { useState } from 'react';
import type { UserRole, Property, SavedSearch, SearchFilters, PropertyOwner, ListingStatus, Lead, LeadStatus } from '../../types/contracts';
import { LeadTable } from './LeadTable/LeadTable';
import { MyListingsManager } from './MyListingsManager/MyListingsManager';
import { SavedSearches } from './SavedSearches/SavedSearches';
import { ProfileSettings } from './ProfileSettings/ProfileSettings';
import { mockProperties } from '../../mocks/properties';
import { mockLeads } from '../../mocks/leads';
import './Dashboard.css';

interface OwnerDashboardProps {
  onRoleChange: (role: UserRole) => void;
}

const mockOwnerUser = {
  id: 'owner-1',
  fullName: 'Rajesh Sharma',
  avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
  role: 'owner' as UserRole,
  isVerified: true,
  phone: '+91 99887 76655',
  email: 'rajesh.sharma@yahoo.co.in'
};

const initialSearches: SavedSearch[] = [
  {
    id: 'search-1',
    name: 'Affordable rents in Kharghar',
    filters: {
      city: 'Navi Mumbai',
      listingType: 'rent',
      maxPrice: 25000,
      propertyTypes: ['apartment']
    },
    alertFreq: 'daily',
    createdAt: '2026-06-15T12:00:00Z'
  }
];

export function OwnerDashboard({ onRoleChange }: OwnerDashboardProps) {
  const [activeTab, setActiveTab] = useState<string>('leads');
  const [profile, setProfile] = useState(mockOwnerUser);
  const [properties, setProperties] = useState<Property[]>(
    mockProperties.filter(p => p.owner.id === 'owner-1')
  );
  
  // Filter leads to only show inquiries related to owner-1's properties
  const ownerPropertyIds = new Set(mockProperties.filter(p => p.owner.id === 'owner-1').map(p => p.id));
  const filteredLeads = mockLeads.filter(l => ownerPropertyIds.has(l.property.id));
  
  const [leads, setLeads] = useState<Lead[]>(filteredLeads);
  const [savedSearches, setSavedSearches] = useState<SavedSearch[]>(initialSearches);
  const [wishlist, setWishlist] = useState<Property[]>(mockProperties.slice(2, 5));
  const [isSaving, setIsSaving] = useState(false);
  const [leadsPage, setLeadsPage] = useState(1);
  const leadsPerPage = 6;

  const handleProfileSave = (patch: Partial<PropertyOwner & { phone: string; email?: string }>) => {
    setIsSaving(true);
    setTimeout(() => {
      setProfile(prev => ({ ...prev, ...patch }));
      setIsSaving(false);
    }, 500);
  };

  const handleAvatarUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setProfile(prev => ({ ...prev, avatarUrl: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleLeadStatusChange = (leadId: string, status: LeadStatus) => {
    setLeads(prev => prev.map(l => l.id === leadId ? { ...l, status } : l));
  };

  const handleCallClick = (phone: string) => {
    alert(`Initiating VOIP connection to ${phone}... (Mock Dialing)`);
  };

  const handlePropertyEdit = (propertyId: string) => {
    alert(`Opening property editor for owner listing: ${propertyId}`);
  };

  const handlePropertyDelete = (propertyId: string) => {
    const confirmed = window.confirm(`Permanently remove owner listing ${propertyId}?`);
    if (confirmed) {
      setProperties(prev => prev.filter(p => p.id !== propertyId));
    }
  };

  const handlePropertyStatusToggle = (propertyId: string, status: ListingStatus) => {
    setProperties(prev => prev.map(p => p.id === propertyId ? { ...p, status } : p));
  };

  const handleRunSearch = (filters: SearchFilters) => {
    alert(`Executing Owner Search Query:\n${JSON.stringify(filters, null, 2)}`);
  };

  const handleDeleteSearch = (searchId: string) => {
    setSavedSearches(prev => prev.filter(s => s.id !== searchId));
  };

  const handleUnsaveProperty = (propertyId: string) => {
    setWishlist(prev => prev.filter(p => p.id !== propertyId));
  };

  const totalLeadsPages = Math.ceil(leads.length / leadsPerPage);
  const startLeadIndex = (leadsPage - 1) * leadsPerPage;
  const paginatedLeads = leads.slice(startLeadIndex, startLeadIndex + leadsPerPage);

  return (
    <div className="db-container">
      <aside className="db-sidebar">
        <div className="db-logo">
          <div className="db-logo-icon">NM</div>
          <span>99acres NM</span>
          <span className="db-role-badge">owner</span>
        </div>

        <nav className="db-nav">
          <button
            onClick={() => setActiveTab('leads')}
            className={`db-nav-item ${activeTab === 'leads' ? 'active' : ''}`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '8px' }}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            Lead Management
          </button>

          <button
            onClick={() => setActiveTab('properties')}
            className={`db-nav-item ${activeTab === 'properties' ? 'active' : ''}`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '8px' }}><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
            Listing Properties
          </button>

          <button
            onClick={() => setActiveTab('saved')}
            className={`db-nav-item ${activeTab === 'saved' ? 'active' : ''}`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '8px' }}><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
            Wishlist & Searches
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`db-nav-item ${activeTab === 'settings' ? 'active' : ''}`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '8px' }}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
            Settings
          </button>
        </nav>

        <div className="db-sidebar-footer">
          <div className="db-user-card">
            <img src={profile.avatarUrl} alt={profile.fullName} className="db-user-avatar" />
            <div className="db-user-info">
              <span className="db-user-name">{profile.fullName}</span>
              <span className="db-user-role">{profile.role}</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="db-main">
        <header className="db-header">
          <div className="db-header-title-container">
            <h1 className="db-header-title">
              {activeTab === 'leads' && 'Leads Pipeline'}
              {activeTab === 'properties' && 'Property Listings Directory'}
              {activeTab === 'saved' && 'Favorites & Queries'}
              {activeTab === 'settings' && 'Settings'}
            </h1>
            <p className="db-header-subtitle">Navi Mumbai Property Deals Owner Dashboard</p>
          </div>

          <div className="db-header-actions">
            <span style={{ fontSize: '13px', color: '#64748b', fontWeight: 500 }}>Inspect layout as:</span>
            <select
              className="db-role-select"
              value="owner"
              onChange={(e) => onRoleChange(e.target.value as UserRole)}
            >
              <option value="seeker">Seeker (Logged-in User)</option>
              <option value="owner">Property Owner</option>
              <option value="broker">Broker Specialist</option>
              <option value="builder">Builder / Developer</option>
            </select>
          </div>
        </header>

        <div className="db-content">
          <div className="db-alert db-alert-info" style={{ marginBottom: '32px' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="16" y2="12"/><line x1="12" x2="12.01" y1="8" y2="8"/></svg>
            <div>
              Welcome back, <strong>{profile.fullName}</strong>! You are viewing the customized <strong>Owner Dashboard</strong>.
            </div>
          </div>

          {activeTab === 'leads' && (
            <LeadTable
              leads={paginatedLeads}
              page={leadsPage}
              totalPages={totalLeadsPages}
              onPageChange={setLeadsPage}
              onStatusChange={handleLeadStatusChange}
              onCallClick={handleCallClick}
            />
          )}

          {activeTab === 'properties' && (
            <MyListingsManager
              properties={properties}
              onEdit={handlePropertyEdit}
              onDelete={handlePropertyDelete}
              onToggleStatus={handlePropertyStatusToggle}
            />
          )}

          {activeTab === 'saved' && (
            <SavedSearches
              searches={savedSearches}
              savedProperties={wishlist}
              onRunSearch={handleRunSearch}
              onDeleteSearch={handleDeleteSearch}
              onUnsaveProperty={handleUnsaveProperty}
            />
          )}

          {activeTab === 'settings' && (
            <ProfileSettings
              user={profile}
              isSaving={isSaving}
              onSave={handleProfileSave}
              onAvatarUpload={handleAvatarUpload}
            />
          )}
        </div>
      </main>
    </div>
  );
}
