import { useState } from 'react';
import type { Story } from '@ladle/react';
import { MyListingsManager } from './MyListingsManager';
import type { MyListingsProps, ListingStatus } from '../../../types/contracts';
import { mockProperties } from '../../../mocks/properties';

export const Default: Story<MyListingsProps> = () => {
  // Let's filter mockProperties to show ones owned by broker-1 initially for realism
  const [properties, setProperties] = useState(
    mockProperties.filter((p) => p.owner.id === 'broker-1' || p.owner.id === 'owner-1').slice(0, 12)
  );

  const handleEdit = (propertyId: string) => {
    alert(`Mock Edit Form Triggered for Property: ${propertyId}\n\nValues loaded into state editor!`);
  };

  const handleDelete = (propertyId: string) => {
    const confirmed = window.confirm(`Are you sure you want to permanently delete listing ${propertyId}?`);
    if (confirmed) {
      setProperties((prev) => prev.filter((p) => p.id !== propertyId));
    }
  };

  const handleToggleStatus = (propertyId: string, status: ListingStatus) => {
    setProperties((prev) =>
      prev.map((p) => (p.id === propertyId ? { ...p, status } : p))
    );
  };

  return (
    <div style={{ padding: '24px', background: '#f8fafc', minHeight: '100vh' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '24px', fontWeight: 800, marginBottom: '24px', color: '#0f172a' }}>
          Owner / Broker Listings Sandbox
        </h1>
        <MyListingsManager
          properties={properties}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onToggleStatus={handleToggleStatus}
        />
      </div>
    </div>
  );
};
