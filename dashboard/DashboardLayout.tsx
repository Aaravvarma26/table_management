import { useState } from 'react';
import type { UserRole } from '../../types/contracts';
import { SeekerDashboard } from './SeekerDashboard';
import { OwnerDashboard } from './OwnerDashboard';
import { BrokerDashboard } from './BrokerDashboard';
import { BuilderDashboard } from './BuilderDashboard';
import './Dashboard.css';

export function DashboardLayout() {
  const [currentRole, setCurrentRole] = useState<UserRole>('broker');

  const handleRoleChange = (role: UserRole) => {
    setCurrentRole(role);
  };

  switch (currentRole as string) {
    case 'seeker':
      return <SeekerDashboard onRoleChange={handleRoleChange} />;
    case 'owner':
      return <OwnerDashboard onRoleChange={handleRoleChange} />;
    case 'builder':
      return <BuilderDashboard onRoleChange={handleRoleChange} />;
    case 'broker':
    default:
      return <BrokerDashboard onRoleChange={handleRoleChange} />;
  }
}
