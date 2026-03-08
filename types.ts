
export enum AIEmployeeType {
  AMINA = 'amina',
  OMAR = 'omar',
  FATIMA = 'fatima',
  KHALID = 'khalid',
  SARA = 'sara',
  HAMAD = 'hamad',
  LAYLA = 'layla',
  FAISAL = 'faisal',
  SAYED = 'sayed'
}

export enum Industry {
  REAL_ESTATE = 'Real Estate',
  HEALTHCARE = 'Healthcare',
  ECOMMERCE = 'E-commerce',
  CONSTRUCTION = 'Construction',
  HOSPITALITY = 'Hospitality',
  LOGISTICS = 'Logistics',
  LEGAL = 'Legal'
}

export interface AIEmployeeProfile {
  id: AIEmployeeType;
  name: string;
  role: string;
  industry: Industry;
  description: string;
  capabilities: string[];
  avatarUrl: string;
}

export interface Conversation {
  id: string;
  customerName: string;
  customerPhone: string;
  lastMessage: string;
  timestamp: string;
  status: 'active' | 'resolved' | 'escalated';
  sentiment: 'positive' | 'neutral' | 'negative';
  employeeId: AIEmployeeType;
}

export interface Message {
  id: string;
  sender: 'ai' | 'customer' | 'human';
  content: string;
  timestamp: string;
  intent?: string;
}
