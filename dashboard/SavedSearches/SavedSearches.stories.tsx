import { useState } from 'react';
import type { Story } from '@ladle/react';
import { SavedSearches } from './SavedSearches';
import type { SavedSearchesProps, SavedSearch, SearchFilters } from '../../../types/contracts';
import { mockProperties } from '../../../mocks/properties';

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
  },
  {
    id: 'search-2',
    name: 'Luxury Villas in Seawoods',
    filters: {
      city: 'Navi Mumbai',
      listingType: 'sale',
      minPrice: 20000000,
      propertyTypes: ['villa']
    },
    alertFreq: 'instant',
    createdAt: '2026-07-01T09:30:00Z'
  },
  {
    id: 'search-3',
    name: 'PG flatmates near Mahape MBP',
    filters: {
      city: 'Navi Mumbai',
      listingType: 'pg',
      propertyTypes: ['apartment', 'independent_house']
    },
    alertFreq: 'off',
    createdAt: '2026-07-08T18:45:00Z'
  }
];

export const Default: Story<SavedSearchesProps> = () => {
  const [searches, setSearches] = useState<SavedSearch[]>(initialSearches);
  // Pick some properties to simulate user's wishlist
  const [wishlist, setWishlist] = useState(mockProperties.slice(4, 9));

  const handleRunSearch = (filters: SearchFilters) => {
    alert(`Running search filter query:\n\n${JSON.stringify(filters, null, 2)}`);
  };

  const handleDeleteSearch = (id: string) => {
    setSearches((prev) => prev.filter((s) => s.id !== id));
  };

  const handleUnsaveProperty = (propertyId: string) => {
    setWishlist((prev) => prev.filter((p) => p.id !== propertyId));
  };

  return (
    <div style={{ padding: '24px', background: '#f8fafc', minHeight: '100vh' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '24px', fontWeight: 800, marginBottom: '24px', color: '#0f172a' }}>
          Saved Searches & Wishlist Sandbox
        </h1>
        <SavedSearches
          searches={searches}
          savedProperties={wishlist}
          onRunSearch={handleRunSearch}
          onDeleteSearch={handleDeleteSearch}
          onUnsaveProperty={handleUnsaveProperty}
        />
      </div>
    </div>
  );
};
