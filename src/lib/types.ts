export interface PortfolioItem {
  id: string;
  title: string;
  imageUrl: string;
  description?: string;
}

export interface BrandProfile {
  id: string;
  userId: string;
  type: 'brand';
  name: string;
  companyName?: string;
  description: string;
  industry?: string;
  websiteUrl?: string;
  campaignInterests: string[];
  targetAudience: string;
  budget: string;
  logo?: string;
  logoUrl?: string;
  bannerUrl?: string;
  interests?: string[];
  values?: string[];
  portfolio?: PortfolioItem[];
  portfolioUrls?: string[];
  followers?: string;
  engagementRate?: string;
  safetyScore?: number;
  isPro?: boolean;
  contactEmail?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface InfluencerProfile {
  id: string;
  userId: string;
  type: 'influencer';
  name: string;
  fullName?: string;
  description: string;
  bio?: string;
  niche: string[];
  contentNiches?: string[];
  audienceDemographics: string;
  socialMediaPlatforms: string[];
  socialMediaLinks?: string[];
  pastCollaborations: string[];
  pastCollaborationExamples?: string[];
  avatar?: string;
  profileImageUrl?: string;
  bannerUrl?: string;
  interests?: string[];
  hobbies?: string[];
  portfolio?: PortfolioItem[];
  followers?: string;
  engagementRate?: string;
  safetyScore?: number;
  isPro?: boolean;
  contactEmail?: string;
  createdAt?: string;
  updatedAt?: string;
}

export type UserProfile = BrandProfile | InfluencerProfile;

export interface Partnership {
  id: string;
  brandId: string;
  brandName: string;
  influencerId: string;
  influencerName: string;
  status: 'active' | 'pending' | 'completed' | 'cancelled';
  startDate: string;
  campaignName: string;
  metrics: {
    reach: number;
    engagement: number;
    clicks: number;
  };
  escrowStatus: 'none' | 'held' | 'released' | 'disputed';
  contractValue: number;
  aiSynergyScore?: number;
}

export interface Message {
  id: string;
  conversationId: string;
  senderUserId: string;
  receiverUserId: string;
  messageContent: string;
  sentAt: string;
  isRead: boolean;
  attachmentUrls?: string[];
}
