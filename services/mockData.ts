import { Campaign, Submission, Transaction, User } from "../types";

export const MOCK_USER_CREATOR: User = {
  id: 'u1',
  name: 'Amine Tech',
  email: 'amine@example.dz',
  role: 'CREATOR',
  avatar: 'https://picsum.photos/200',
  walletBalance: 45000, // DZD
};

export const MOCK_USER_BRAND: User = {
  id: 'b1',
  name: 'Yassir Manager',
  email: 'marketing@yassir.com',
  role: 'BRAND',
  walletBalance: 1500000,
};

export const MOCK_CAMPAIGNS: Campaign[] = [
  {
    id: 'c1',
    brandName: 'Yassir',
    title: 'Ramadan 2025 Promo',
    description: 'Create a funny 30s skit showing how Yassir saves your evening during Ramadan rush hour. Focus on speed and ease of use.',
    category: 'Tech',
    cpm: 400,
    budget: 500000,
    remainingBudget: 320000,
    deadline: '2025-03-10',
    platform: 'TikTok',
    mediaAssets: ['https://picsum.photos/800/400', 'https://picsum.photos/800/401'],
    status: 'ACTIVE',
  },
  {
    id: 'c2',
    brandName: 'El Mordjene',
    title: 'Hazelnut Cream Taste Test',
    description: 'Show your reaction to the new premium flavor. Must be authentic and high energy. Highlighting the texture.',
    category: 'Food',
    cpm: 600,
    budget: 200000,
    remainingBudget: 50000,
    deadline: '2025-02-28',
    platform: 'Instagram',
    mediaAssets: ['https://picsum.photos/800/402'],
    status: 'ACTIVE',
  },
  {
    id: 'c3',
    brandName: 'Condor Electronics',
    title: 'Gaming Monitor Setup',
    description: 'Cinematic shots of the new Condor 144Hz monitor. Cyberpunk vibe preferred.',
    category: 'Gaming',
    cpm: 500,
    budget: 1000000,
    remainingBudget: 900000,
    deadline: '2025-04-15',
    platform: 'YouTube',
    mediaAssets: ['https://picsum.photos/800/403'],
    status: 'ACTIVE',
  },
];

export const MOCK_SUBMISSIONS: Submission[] = [
  {
    id: 's1',
    campaignId: 'c1',
    creatorId: 'u1',
    postUrl: 'https://tiktok.com/@amine/video/123',
    status: 'VERIFIED',
    views: 45000,
    earnings: 18000, // 45 * 400
    submittedAt: '2024-05-20',
  },
  {
    id: 's2',
    campaignId: 'c2',
    creatorId: 'u1',
    postUrl: 'https://instagram.com/reel/xyz',
    status: 'VERIFYING',
    views: 0,
    earnings: 0,
    submittedAt: '2024-05-22',
  }
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: 't1',
    type: 'EARNING',
    amount: 18000,
    status: 'COMPLETED',
    date: '2024-05-21',
  },
  {
    id: 't2',
    type: 'WITHDRAWAL',
    amount: 10000,
    method: 'CCP',
    status: 'PENDING',
    date: '2024-05-22',
  }
];
