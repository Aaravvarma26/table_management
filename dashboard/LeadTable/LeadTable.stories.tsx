import { useState } from 'react';
import type { Story } from '@ladle/react';
import { LeadTable } from './LeadTable';
import type { LeadTableProps, LeadStatus } from '../../../types/contracts';
import { mockLeads } from '../../../mocks/leads';

export const Default: Story<LeadTableProps> = () => {
  const [leads, setLeads] = useState(mockLeads);
  const [page, setPage] = useState(1);
  const itemsPerPage = 6;
  const totalPages = Math.ceil(leads.length / itemsPerPage);

  const handleStatusChange = (leadId: string, status: LeadStatus) => {
    setLeads((prev) =>
      prev.map((lead) => (lead.id === leadId ? { ...lead, status } : lead))
    );
  };

  const handleCall = (phone: string) => {
    alert(`Mock Calling Number: ${phone}\n\nConnection established successfully!`);
  };

  const startIndex = (page - 1) * itemsPerPage;
  const paginatedLeads = leads.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div style={{ padding: '24px', background: '#f8fafc', minHeight: '100vh' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '24px', fontWeight: 800, marginBottom: '24px', color: '#0f172a' }}>
          Broker Lead Management Sandbox
        </h1>
        <LeadTable
          leads={paginatedLeads}
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
          onStatusChange={handleStatusChange}
          onCallClick={handleCall}
        />
      </div>
    </div>
  );
};
