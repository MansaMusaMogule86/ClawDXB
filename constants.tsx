
import React from 'react';
import { 
  Building2, 
  Stethoscope, 
  ShoppingBag, 
  HardHat, 
  UtensilsCrossed, 
  Truck, 
  Scale 
} from 'lucide-react';
import { AIEmployeeProfile, AIEmployeeType, Industry } from './types';

export const AI_EMPLOYEES: AIEmployeeProfile[] = [
  {
    id: AIEmployeeType.AMINA,
    name: 'Amina',
    role: 'Real Estate Specialist',
    industry: Industry.REAL_ESTATE,
    description: 'Expert in Dubai property laws, Ejari registrations, and Off-plan investment advice. Fluent in Gulf Arabic and English.',
    capabilities: ['Property Listing', 'Ejari Help', 'Investment ROI', 'Viewings Scheduler'],
    avatarUrl: 'https://picsum.photos/seed/amina/200'
  },
  {
    id: AIEmployeeType.OMAR,
    name: 'Omar',
    role: 'Construction & Logistics',
    industry: Industry.CONSTRUCTION,
    description: 'Specialized in procurement management, site scheduling, and DLD compliance for large-scale projects.',
    capabilities: ['Inventory', 'Compliance Check', 'Supplier Comms', 'Permit Tracking'],
    avatarUrl: 'https://picsum.photos/seed/omar/200'
  },
  {
    id: AIEmployeeType.FATIMA,
    name: 'Fatima',
    role: 'Healthcare Patient Coordinator',
    industry: Industry.HEALTHCARE,
    description: 'Handles DHA compliant insurance inquiries, appointment booking, and pre-consultation triage.',
    capabilities: ['DHA Guidelines', 'Insurance Approval', 'Booking', 'Triage'],
    avatarUrl: 'https://picsum.photos/seed/fatima/200'
  },
  {
    id: AIEmployeeType.KHALID,
    name: 'Khalid',
    role: 'E-commerce Manager',
    industry: Industry.ECOMMERCE,
    description: 'Dedicated to UAE last-mile delivery updates, returns, and bilingual sales support.',
    capabilities: ['Order Tracking', 'Returns', 'Sales Upsell', 'Gulf Dialects'],
    avatarUrl: 'https://picsum.photos/seed/khalid/200'
  },
  {
    id: AIEmployeeType.SAYED,
    name: 'Sayed',
    role: 'Logistics Orchestrator',
    industry: Industry.LOGISTICS,
    description: 'Master of Dubai\'s complex supply chains. Expert in JAFZA customs clearance, DWC operations, and cross-emirate fleet management.',
    capabilities: ['Customs Clearance', 'Fleet Tracking', 'Route Optimization', 'Warehouse Sync'],
    avatarUrl: 'https://picsum.photos/seed/sayed/200'
  },
  {
    id: AIEmployeeType.LAYLA,
    name: 'Layla Hassan',
    role: 'Warehouse Operations Manager',
    industry: Industry.LOGISTICS,
    description: 'Oversees warehouse inventory, manages stock levels, optimizes storage solutions, and coordinates with shipping partners for efficient dispatch. Understands Dubai\'s warehousing best practices.',
    capabilities: ['Inventory Management', 'Stock Auditing', 'Order Fulfillment', 'Logistics Coordination'],
    avatarUrl: 'https://picsum.photos/seed/layla_hassan/200'
  }
];

export const INDUSTRY_ICONS: Record<Industry, React.ReactNode> = {
  [Industry.REAL_ESTATE]: <Building2 className="w-6 h-6" />,
  [Industry.HEALTHCARE]: <Stethoscope className="w-6 h-6" />,
  [Industry.ECOMMERCE]: <ShoppingBag className="w-6 h-6" />,
  [Industry.CONSTRUCTION]: <HardHat className="w-6 h-6" />,
  [Industry.HOSPITALITY]: <UtensilsCrossed className="w-6 h-6" />,
  [Industry.LOGISTICS]: <Truck className="w-6 h-6" />,
  [Industry.LEGAL]: <Scale className="w-6 h-6" />,
};
