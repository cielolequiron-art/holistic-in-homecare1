export type ServiceCategory = 'home-care' | 'nursing' | 'allied-health';

export interface CareService {
  id: string;
  title: string;
  category: ServiceCategory;
  tagline: string;
  whyItMatters: string;
  benefits: string[];
  icon: string;
  popularFor: string;
  recommendedFrequency?: string;
  sahCode?: string;
}

export interface SARegion {
  id: string;
  name: string;
  description: string;
  keySuburbs: string[];
  careWorkersCount: number;
  avgResponseTime: string;
  badge: string;
}

export interface CareVisitBooking {
  id: string;
  clientName: string;
  clientPhone: string;
  suburb: string;
  serviceId: string;
  serviceTitle: string;
  category: ServiceCategory;
  date: string;
  timeSlot: 'Morning (8am - 12pm)' | 'Afternoon (12pm - 4pm)' | 'Evening (4pm - 8pm)' | 'Flexible';
  fundingType: 'Support at Home (SaH)' | 'Home Care Package (HCP)' | 'NDIS' | 'Private Funding';
  assignedStaff?: {
    name: string;
    role: string;
    rating: number;
    avatar: string;
  };
  status: 'Confirmed' | 'Scheduled' | 'Completed' | 'Pending';
  specialNotes?: string;
  createdAt: string;
}

export interface CareGoal {
  id: string;
  goal: string;
  actionItems: string[];
  targetTimeline: string;
  progressPercent: number;
}

export interface CarePlanServiceItem {
  serviceName: string;
  category: ServiceCategory;
  weeklyHours: number;
  frequency: string;
  rationale: string;
}

export interface PersonalizedCarePlan {
  id: string;
  clientName: string;
  age: number;
  suburb: string;
  fundingType: string;
  summaryTitle: string;
  clientOverview: string;
  recommendedServices: CarePlanServiceItem[];
  careGoals: CareGoal[];
  medicationAndClinicalNotes: string;
  recommendedAlliedHealth: string;
  estimatedBudgetMonthlySaH: string;
  lastUpdated: string;
  nextReviewDate: string;
  recentCareLogs: {
    id: string;
    date: string;
    author: string;
    role: string;
    note: string;
    vitals?: string;
  }[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  quickActions?: {
    label: string;
    actionType: 'select_service' | 'open_scheduler' | 'generate_plan' | 'sa_region';
    payload?: string;
  }[];
}
