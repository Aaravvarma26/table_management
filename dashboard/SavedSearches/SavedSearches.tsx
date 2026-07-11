import { useState } from 'react';
import type { SavedSearchesProps, SearchFilters } from '../../../types/contracts';
import '../Dashboard.css';

export function SavedSearches({
  searches,
  savedProperties,
  onRunSearch,
  onDeleteSearch,
  onUnsaveProperty
}: SavedSearchesProps) {
  const [activeTab, setActiveTab] = useState<'wishlist' | 'searches'>('wishlist');

  // Price formatting helper for Indian market
  const formatPrice = (price: number) => {
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(2)} Cr`;
    } else if (price >= 100000) {
      return `₹${(price / 100000).toFixed(2)} Lac`;
    }
    return `₹${price.toLocaleString('en-IN')}`;
  };

  // Helper to stringify search filters for badges
  const renderFilterBadges = (filters: SearchFilters) => {
    const badges: string[] = [];

    if (filters.q) {
      badges.push(`Query: "${filters.q}"`);
    }
    if (filters.city) {
      badges.push(`City: ${filters.city}`);
    }
    if (filters.listingType) {
      badges.push(`Type: ${filters.listingType === 'sale' ? 'Buy' : filters.listingType === 'rent' ? 'Rent' : 'PG'}`);
    }
    if (filters.propertyTypes && filters.propertyTypes.length > 0) {
      badges.push(`Category: ${filters.propertyTypes.map(t => t.replace('_', ' ')).join(', ')}`);
    }
    if (filters.minPrice || filters.maxPrice) {
      const min = filters.minPrice ? formatPrice(filters.minPrice) : 'Min';
      const max = filters.maxPrice ? formatPrice(filters.maxPrice) : 'Max';
      badges.push(`Budget: ${min} - ${max}`);
    }
    if (filters.bedrooms && filters.bedrooms.length > 0) {
      badges.push(`BHK: ${filters.bedrooms.join(', ')}`);
    }
    if (filters.furnishing && filters.furnishing.length > 0) {
      badges.push(`Furnishing: ${filters.furnishing.join(', ')}`);
    }

    if (badges.length === 0) {
      return <span className="filter-chip">All Properties</span>;
    }

    return (
      <div className="saved-search-filters">
        {badges.map((badge, idx) => (
          <span key={idx} className="filter-chip">
            {badge}
          </span>
        ))}
      </div>
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Tabs Header */}
      <div className="db-tabs-header">
        <button
          className={`db-tab-btn ${activeTab === 'wishlist' ? 'active' : ''}`}
          onClick={() => setActiveTab('wishlist')}
        >
          Saved Properties ({savedProperties.length})
        </button>
        <button
          className={`db-tab-btn ${activeTab === 'searches' ? 'active' : ''}`}
          onClick={() => setActiveTab('searches')}
        >
          Saved Searches & Alerts ({searches.length})
        </button>
      </div>

      {/* Wishlist Tab Content */}
      {activeTab === 'wishlist' && (
        <div>
          {savedProperties.length === 0 ? (
            <div className="db-card">
              <div className="empty-state">
                <div className="empty-state-icon">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
                </div>
                <h3 className="empty-state-title">Your Wishlist is Empty</h3>
                <p className="empty-state-desc">Start browsing properties and click the heart icon to save listings here.</p>
              </div>
            </div>
          ) : (
            <div className="db-listings-grid">
              {savedProperties.map((property) => (
                <div
                  className="listing-card"
                  key={property.id}
                  onClick={() => alert(`Redirecting to details page:\n\nTitle: ${property.title}\nSlug: ${property.slug}\nProperty ID: ${property.id}`)}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="listing-image-container">
                    <img
                      src={property.images?.[0]?.url || 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600'}
                      className="listing-image"
                      alt={property.title}
                    />
                    <span className="listing-type-badge">{property.listingType}</span>
                    <button
                      className="badge-custom badge-lost"
                      onClick={(e) => { e.stopPropagation(); onUnsaveProperty(property.id); }}
                      style={{
                        position: 'absolute',
                        top: '12px',
                        right: '12px',
                        border: 'none',
                        cursor: 'pointer',
                        padding: '6px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRadius: '50%',
                        width: '32px',
                        height: '32px',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                      }}
                      title="Remove from Saved"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
                    </button>
                  </div>

                  <div className="listing-details">
                    <div className="listing-price">{formatPrice(property.price)}</div>
                    <h3 className="listing-title" title={property.title} style={{ height: 'auto', marginBottom: '8px' }}>
                      {property.title}
                    </h3>
                    <div className="listing-location" style={{ marginBottom: '12px' }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                      {property.locality.name}, {property.locality.city}
                    </div>

                    <div className="listing-meta" style={{ marginBottom: 0, paddingBottom: 0, borderBottom: 'none' }}>
                      {property.bedrooms && (
                        <div className="listing-meta-item">
                          <span style={{ fontWeight: 600 }}>{property.bedrooms}</span> BHK
                        </div>
                      )}
                      {property.carpetArea && (
                        <div className="listing-meta-item">
                          <span style={{ fontWeight: 600 }}>{property.carpetArea}</span> sq.ft.
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Saved Searches Tab Content */}
      {activeTab === 'searches' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {searches.length === 0 ? (
            <div className="db-card">
              <div className="empty-state">
                <div className="empty-state-icon">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M8 11h6"/><path d="M11 8v6"/></svg>
                </div>
                <h3 className="empty-state-title">No Saved Searches</h3>
                <p className="empty-state-desc">Save your search parameters on the results page to receive email alerts here.</p>
              </div>
            </div>
          ) : (
            searches.map((search) => (
              <div className="saved-search-item" key={search.id}>
                <div className="saved-search-info">
                  <div className="saved-search-name">{search.name}</div>
                  {renderFilterBadges(search.filters)}
                  
                  <div className="saved-search-meta" style={{ marginTop: '8px' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                      Alerts: <strong style={{ textTransform: 'capitalize', color: search.alertFreq !== 'off' ? '#059669' : '#64748b' }}>{search.alertFreq}</strong>
                    </span>
                    <span>•</span>
                    <span>Saved on {new Date(search.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
                  </div>
                </div>

                <div className="saved-search-actions">
                  <button
                    className="listing-btn listing-btn-edit"
                    onClick={() => onRunSearch(search.filters)}
                    style={{ backgroundColor: '#4f46e5', color: '#ffffff' }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                    Run Search
                  </button>
                  <button
                    className="listing-btn listing-btn-delete"
                    onClick={() => onDeleteSearch(search.id)}
                    title="Delete saved search"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
