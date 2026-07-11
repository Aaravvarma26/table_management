import { useState } from 'react';
import type { ListingStatus, MyListingsProps, ListingType } from '../../../types/contracts';
import '../Dashboard.css';

export function MyListingsManager({
  properties,
  isLoading = false,
  onEdit,
  onDelete,
  onToggleStatus
}: MyListingsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Filter listings
  const filteredProperties = properties.filter((prop) => {
    const matchesSearch =
      prop.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prop.locality.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (prop.pincode && prop.pincode.includes(searchTerm));
    
    const matchesType = typeFilter === 'all' || prop.listingType === typeFilter;
    const matchesStatus = statusFilter === 'all' || prop.status === statusFilter;

    return matchesSearch && matchesType && matchesStatus;
  });

  // Calculate statistics
  const totalListings = properties.length;
  const activeListings = properties.filter((p) => p.status === 'active').length;
  const pendingApproval = properties.filter((p) => p.status === 'pending').length;
  const totalViews = properties.reduce((acc, curr) => acc + (curr.viewsCount || 0), 0);

  // Format Price in Indian Style (Lakhs / Crores)
  const formatPrice = (price: number, listingType: ListingType) => {
    let formatted = '';
    if (price >= 10000000) {
      formatted = `₹${(price / 10000000).toFixed(2)} Cr`;
    } else if (price >= 100000) {
      formatted = `₹${(price / 100000).toFixed(2)} Lac`;
    } else {
      formatted = `₹${price.toLocaleString('en-IN')}`;
    }

    if (listingType === 'rent') {
      return `${formatted}/month`;
    } else if (listingType === 'pg') {
      return `${formatted}/bed`;
    }
    return formatted;
  };

  const statusOptions: { value: ListingStatus; label: string }[] = [
    { value: 'draft', label: 'Draft' },
    { value: 'pending', label: 'Pending Approval' },
    { value: 'active', label: 'Active / Published' },
    { value: 'sold', label: 'Sold' },
    { value: 'rented', label: 'Rented' },
    { value: 'expired', label: 'Expired' },
    { value: 'rejected', label: 'Rejected' }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Top metrics bar */}
      <div className="db-stats-grid">
        <div className="db-stat-card">
          <div className="db-stat-label">Total Listings Posted</div>
          <div className="db-stat-val">{totalListings}</div>
          <span className="db-stat-change">Includes sold & rent out</span>
        </div>
        <div className="db-stat-card">
          <div className="db-stat-label">Active / Live Listings</div>
          <div className="db-stat-val" style={{ color: '#059669' }}>{activeListings}</div>
          <span className="db-stat-change" style={{ color: '#059669' }}>Visible to searchers</span>
        </div>
        <div className="db-stat-card">
          <div className="db-stat-label">Pending Verifications</div>
          <div className="db-stat-val" style={{ color: '#d97706' }}>{pendingApproval}</div>
          <span className="db-stat-change" style={{ color: '#d97706' }}>In review by admins</span>
        </div>
        <div className="db-stat-card">
          <div className="db-stat-label">Total Cumulative Views</div>
          <div className="db-stat-val" style={{ color: '#4f46e5' }}>{totalViews.toLocaleString('en-IN')}</div>
          <span className="db-stat-change up" style={{ color: '#059669' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m5 12 7-7 7 7M12 5v14"/></svg>
            +18.4% this week
          </span>
        </div>
      </div>

      {/* Filter and search panel */}
      <div className="db-card" style={{ padding: '20px 24px' }}>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
          <h2 className="db-card-title" style={{ fontSize: '16px', margin: 0 }}>Filter Listings</h2>
          
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', width: '100%', flex: 1, justifyContent: 'flex-end' }}>
            {/* Search */}
            <div className="db-search-bar" style={{ width: '100%', maxWidth: '280px' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              <input
                type="text"
                className="db-search-input"
                placeholder="Search title, locality..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Type Filter */}
            <select
              className="db-status-select"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
            >
              <option value="all">All Purpose</option>
              <option value="sale">For Sale</option>
              <option value="rent">For Rent</option>
              <option value="pg">PG / Co-Living</option>
            </select>

            {/* Status Filter */}
            <select
              className="db-status-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="draft">Draft</option>
              <option value="pending">Pending Review</option>
              <option value="sold">Sold</option>
              <option value="rented">Rented</option>
              <option value="expired">Expired</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid displaying listings */}
      {isLoading ? (
        <div className="empty-state">
          <div style={{ display: 'inline-block', width: '32px', height: '32px', border: '3px solid #e2e8f0', borderTopColor: '#4f46e5', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
          <p>Loading listings...</p>
        </div>
      ) : filteredProperties.length === 0 ? (
        <div className="db-card">
          <div className="empty-state">
            <div className="empty-state-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
            </div>
            <h3 className="empty-state-title">No Listings Found</h3>
            <p className="empty-state-desc">You haven't posted any listings that match the current filters.</p>
          </div>
        </div>
      ) : (
        <div className="db-listings-grid">
          {filteredProperties.map((property) => (
            <div
              className="listing-card"
              key={property.id}
              onClick={() => alert(`Redirecting to details page:\n\nTitle: ${property.title}\nSlug: ${property.slug}\nProperty ID: ${property.id}`)}
              style={{ cursor: 'pointer' }}
            >
              {/* Card Image */}
              <div className="listing-image-container">
                <img
                  src={property.images?.[0]?.url || 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600'}
                  className="listing-image"
                  alt={property.title}
                />
                <span className="listing-type-badge">{property.listingType}</span>
                <span className={`listing-status-badge badge-custom badge-${property.status}`}>
                  {property.status === 'pending' ? 'Pending' : property.status}
                </span>
              </div>

              {/* Card Details */}
              <div className="listing-details">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                  <div className="listing-price">{formatPrice(property.price, property.listingType)}</div>
                  {property.isVerified && (
                    <span className="verified-icon" title="Verified Property">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
                    </span>
                  )}
                </div>
                
                <h3 className="listing-title" title={property.title}>
                  {property.title}
                </h3>

                <div className="listing-location">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                  {property.locality.name}, {property.locality.city}
                </div>

                <div className="listing-meta">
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
                  <div className="listing-meta-item" title="Views">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
                    {property.viewsCount || 0}
                  </div>
                </div>

                {/* Listing Action buttons */}
                <div className="listing-actions">
                  <select
                    className={`db-status-select badge-custom badge-${property.status}`}
                    value={property.status}
                    onChange={(e) => onToggleStatus(property.id, e.target.value as ListingStatus)}
                    onClick={(e) => e.stopPropagation()}
                    style={{ border: 'none', paddingRight: '20px', margin: 0 }}
                  >
                    {statusOptions.map((opt) => (
                      <option key={opt.value} value={opt.value} style={{ color: '#0f172a', background: '#ffffff' }}>
                        {opt.label}
                      </option>
                    ))}
                  </select>

                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      className="listing-btn listing-btn-edit"
                      onClick={(e) => { e.stopPropagation(); onEdit(property.id); }}
                      title="Edit listing details"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
                      Edit
                    </button>
                    <button
                      className="listing-btn listing-btn-delete"
                      onClick={(e) => { e.stopPropagation(); onDelete(property.id); }}
                      title="Delete listing"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
