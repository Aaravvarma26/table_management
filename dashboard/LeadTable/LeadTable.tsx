import { useState } from 'react';
import type { LeadStatus, LeadTableProps } from '../../../types/contracts';
import '../Dashboard.css';

export function LeadTable({
  leads,
  isLoading = false,
  page,
  totalPages,
  onPageChange,
  onStatusChange,
  onCallClick
}: LeadTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Local Search & Filtering for better interactivity (in addition to paginated lists)
  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (lead.email && lead.email.toLowerCase().includes(searchTerm.toLowerCase())) ||
      lead.phone.includes(searchTerm) ||
      lead.property.title.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || lead.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  // Broker Stats Breakdown
  const stats = {
    total: leads.length,
    new: leads.filter((l) => l.status === 'new').length,
    contacted: leads.filter((l) => l.status === 'contacted').length,
    negotiating: leads.filter((l) => l.status === 'negotiating').length,
    closed: leads.filter((l) => l.status === 'closed').length
  };

  const statusOptions: { value: LeadStatus; label: string }[] = [
    { value: 'new', label: 'New' },
    { value: 'contacted', label: 'Contacted' },
    { value: 'site_visit', label: 'Site Visit' },
    { value: 'negotiating', label: 'Negotiating' },
    { value: 'closed', label: 'Closed' },
    { value: 'lost', label: 'Lost' }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Top Stats Cards */}
      <div className="db-stats-grid">
        <div className="db-stat-card">
          <div className="db-stat-label">Total Assigned Leads</div>
          <div className="db-stat-val">{stats.total}</div>
          <div className="db-stat-change up">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m5 12 7-7 7 7M12 5v14"/></svg>
            Active Pipeline
          </div>
        </div>
        <div className="db-stat-card">
          <div className="db-stat-label">New Leads</div>
          <div className="db-stat-val" style={{ color: '#2563eb' }}>{stats.new}</div>
          <span className="db-stat-change" style={{ color: '#2563eb' }}>Needs immediate action</span>
        </div>
        <div className="db-stat-card">
          <div className="db-stat-label">In Negotiation</div>
          <div className="db-stat-val" style={{ color: '#86198f' }}>{stats.negotiating}</div>
          <span className="db-stat-change" style={{ color: '#86198f' }}>High intent seekers</span>
        </div>
        <div className="db-stat-card">
          <div className="db-stat-label">Closed Deals</div>
          <div className="db-stat-val" style={{ color: '#059669' }}>{stats.closed}</div>
          <div className="db-stat-change up" style={{ color: '#059669' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6 9 17l-5-5"/></svg>
            100% Conversion Success
          </div>
        </div>
      </div>

      {/* Main Table Card */}
      <div className="db-card">
        <div className="db-card-header">
          <h2 className="db-card-title">Leads Management Dashboard</h2>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
            {/* Search Input */}
            <div className="db-search-bar">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              <input
                type="text"
                className="db-search-input"
                placeholder="Search name, phone, property..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Filter Dropdown */}
            <select
              className="db-status-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Statuses</option>
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="site_visit">Site Visit</option>
              <option value="negotiating">Negotiating</option>
              <option value="closed">Closed</option>
              <option value="lost">Lost</option>
            </select>
          </div>
        </div>

        {isLoading ? (
          <div className="empty-state">
            <div style={{ display: 'inline-block', width: '32px', height: '32px', border: '3px solid #e2e8f0', borderTopColor: '#4f46e5', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
            <p>Loading leads...</p>
            <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
          </div>
        ) : filteredLeads.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            </div>
            <h3 className="empty-state-title">No Leads Found</h3>
            <p className="empty-state-desc">Try modifying your search queries or status filters.</p>
          </div>
        ) : (
          <div className="db-table-wrapper">
            <table className="db-table">
              <thead>
                <tr>
                  <th>Client</th>
                  <th>Property</th>
                  <th>Source</th>
                  <th>Date Recieved</th>
                  <th>Message</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeads.map((lead) => (
                  <tr key={lead.id}>
                    <td>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontWeight: 600, color: '#0f172a' }}>{lead.name}</span>
                        <span style={{ fontSize: '12px', color: '#64748b' }}>{lead.email || 'No email provided'}</span>
                        <span style={{ fontSize: '12px', color: '#4f46e5', fontWeight: 500, marginTop: '2px' }}>{lead.phone}</span>
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', maxWidth: '280px' }}>
                        {lead.property.images?.[0] && (
                          <img
                            src={lead.property.images[0].url}
                            alt={lead.property.title}
                            style={{ width: '48px', height: '36px', borderRadius: '4px', objectFit: 'cover', flexShrink: 0 }}
                          />
                        )}
                        <span
                          style={{
                            fontWeight: 500,
                            color: '#1e293b',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                            fontSize: '13px'
                          }}
                          title={lead.property.title}
                        >
                          {lead.property.title}
                        </span>
                      </div>
                    </td>
                    <td>
                      <span className="filter-chip" style={{ fontSize: '11px' }}>{lead.source}</span>
                    </td>
                    <td>
                      {new Date(lead.createdAt).toLocaleDateString('en-IN', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric'
                      })}
                    </td>
                    <td>
                      <div
                        style={{
                          maxWidth: '200px',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                          color: '#64748b',
                          fontSize: '13px'
                        }}
                        title={lead.message}
                      >
                        {lead.message || <span style={{ color: '#cbd5e1', fontStyle: 'italic' }}>No message</span>}
                      </div>
                    </td>
                    <td>
                      <select
                        className={`db-status-select badge-custom badge-${lead.status}`}
                        value={lead.status}
                        onChange={(e) => onStatusChange(lead.id, e.target.value as LeadStatus)}
                        style={{ border: 'none', paddingRight: '20px' }}
                      >
                        {statusOptions.map((opt) => (
                          <option key={opt.value} value={opt.value} style={{ color: '#0f172a', background: '#ffffff' }}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <button
                        className="btn-call"
                        onClick={() => onCallClick(lead.phone)}
                        title={`Call ${lead.name} at ${lead.phone}`}
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                        Call Seeker
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination bar */}
        <div className="db-pagination">
          <div className="db-pagination-info">
            Showing Page <span style={{ fontWeight: 600 }}>{page}</span> of <span style={{ fontWeight: 600 }}>{totalPages}</span>
          </div>
          <div className="db-pagination-btns">
            <button
              className="btn-page"
              disabled={page <= 1}
              onClick={() => onPageChange(page - 1)}
            >
              Previous
            </button>
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                className={`btn-page ${page === i + 1 ? 'active' : ''}`}
                onClick={() => onPageChange(i + 1)}
              >
                {i + 1}
              </button>
            ))}
            <button
              className="btn-page"
              disabled={page >= totalPages}
              onClick={() => onPageChange(page + 1)}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
