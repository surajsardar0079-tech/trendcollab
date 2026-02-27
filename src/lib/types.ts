export interface PortfolioItem {
  id: string;
  title: string;
  imageUrl: string;
  description?: string;
}

export interface BrandProfile {
  id: string;
  type: 'brand';
  name: string;
  description: string;
  campaignInterests: string[];
  targetAudience: string;
  budget: string;
  logo?: string;
  bannerUrl?: string;
  interests?: string[];
  values?: string[];
  portfolio?: PortfolioItem[];
  followers?: string;
  engagementRate?: string;
}

export interface InfluencerProfile {
  id: string;
  type: 'influencer';
  name: string;
  description: string;
  niche: string[];
  audienceDemographics: string;
  socialMediaPlatforms: string[];
  pastCollaborations: string[];
  avatar?: string;
  bannerUrl?: string;
  interests?: string[];
  hobbies?: string[];
  portfolio?: PortfolioItem[];
  followers?: string;
  engagementRate?: string;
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
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  content: string;
  timestamp: string;
  read: boolean;
}
