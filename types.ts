export type UserRole = 'CREATOR' | 'BRAND' | 'ADMIN';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  walletBalance: number; // In DZD
}

export interface Campaign {
  id: string;
  brandName: string;
  title: string;
  description: string;
  category: 'Tech' | 'Food' | 'Fashion' | 'Beauty' | 'Gaming' | 'Education';
  cpm: number; // Cost Per Mille in DZD
  budget: number;
  remainingBudget: number;
  deadline: string;
  platform: 'TikTok' | 'Instagram' | 'YouTube';
  mediaAssets: string[]; // URLs
  status: 'ACTIVE' | 'PAUSED' | 'COMPLETED';
}

export interface Submission {
  id: string;
  campaignId: string;
  creatorId: string;
  postUrl: string;
  status: 'VERIFYING' | 'VERIFIED' | 'REJECTED';
  views: number;
  earnings: number;
  submittedAt: string;
}

export interface Transaction {
  id: string;
  type: 'EARNING' | 'WITHDRAWAL' | 'DEPOSIT';
  amount: number;
  method?: 'CCP' | 'Baridimob' | 'PayPal';
  status: 'PENDING' | 'COMPLETED';
  date: string;
}

export interface CreativeBrief {
  hooks: string[];
  captionIdea: string;
  musicSuggestion: string;
  montageTips: string;
}

export interface VerificationResult {
  status: 'VERIFIED' | 'REJECTED' | 'MANUAL_REVIEW';
  fraudScore: number; // 0-100 (0 is good, 100 is fraud)
  rejectionReason?: string;
  metadata?: {
    platform: string;
    author: string;
    uploadDate: string;
    views: number;
  };
}