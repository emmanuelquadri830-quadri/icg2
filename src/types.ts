export type View = 'dashboard' | 'entities' | 'documents' | 'access-control' | 'settings';

export interface Entity {
  id: string;
  name: string;
  type: 'Corporation' | 'LLC' | 'Partnership' | 'Sole Proprietorship';
  status: 'Active' | 'Pending' | 'Inactive';
  locations: Location[];
}

export interface Location {
  id: string;
  name: string;
  address: string;
  complianceScore: number;
  lastInspection: string;
}

export interface Document {
  id: string;
  name: string;
  type: 'Permit' | 'License' | 'Inspection' | 'Other';
  status: 'Valid' | 'Expiring Soon' | 'Expired';
  expiryDate: string;
  entityId: string;
  locationId?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Manager' | 'Inspector' | 'Viewer';
  status: 'Active' | 'Inactive';
}

export interface Task {
  id: string;
  title: string;
  dueDate: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'Pending' | 'Completed';
}
