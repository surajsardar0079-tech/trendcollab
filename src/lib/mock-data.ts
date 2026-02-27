import { BrandProfile, InfluencerProfile, Partnership, Message } from './types';

export const MOCK_BRANDS: BrandProfile[] = [
  {
    id: 'b1',
    type: 'brand',
    name: 'EcoWear',
    description: 'Sustainable fashion brand focused on organic materials and fair trade.',
    campaignInterests: ['Sustainable Living', 'Eco-Fashion', 'Spring Collection'],
    targetAudience: 'Environmentally conscious millennials and Gen Z.',
    budget: '$5,000 - $15,000',
    logo: 'https://picsum.photos/seed/brand1/200/200'
  },
  {
    id: 'b2',
    type: 'brand',
    name: 'TechFlow',
    description: 'Innovative productivity tools for remote professionals.',
    campaignInterests: ['SaaS', 'Remote Work', 'Productivity Hacks'],
    targetAudience: 'Tech-savvy professionals and freelancers.',
    budget: '$10,000 - $30,000',
    logo: 'https://picsum.photos/seed/brand2/200/200'
  },
  {
    id: 'b3',
    type: 'brand',
    name: 'GlowSkin',
    description: 'Dermatologist-approved skincare for sensitive skin.',
    campaignInterests: ['Self-care', 'Skincare Routines', 'Summer Glow'],
    targetAudience: 'Beauty enthusiasts aged 18-45.',
    budget: '$3,000 - $8,000',
    logo: 'https://picsum.photos/seed/brand3/200/200'
  }
];

export const MOCK_INFLUENCERS: InfluencerProfile[] = [
  {
    id: 'i1',
    type: 'influencer',
    name: 'Alex Rivers',
    description: 'Travel and lifestyle creator sharing hidden gems and sustainable travel tips.',
    niche: ['Travel', 'Sustainability', 'Lifestyle'],
    audienceDemographics: 'Mostly US/Europe, 25-40 years old, travelers.',
    socialMediaPlatforms: ['Instagram', 'YouTube', 'TikTok'],
    pastCollaborations: ['Patagonia', 'AirBnB', 'Lonely Planet'],
    avatar: 'https://picsum.photos/seed/infl1/200/200'
  },
  {
    id: 'i2',
    type: 'influencer',
    name: 'Sarah Tech',
    description: 'Deep dives into the latest gadgets and productivity workflows.',
    niche: ['Tech', 'Gaming', 'Software'],
    audienceDemographics: 'Global, 18-35, tech enthusiasts.',
    socialMediaPlatforms: ['YouTube', 'Twitter/X'],
    pastCollaborations: ['Apple', 'Logitech', 'Notion'],
    avatar: 'https://picsum.photos/seed/infl2/200/200'
  },
  {
    id: 'i3',
    type: 'influencer',
    name: 'Mila Glow',
    description: 'Honest beauty reviews and aesthetic lifestyle vlogs.',
    niche: ['Beauty', 'Fashion', 'Wellness'],
    audienceDemographics: 'Female, 16-30, beauty lovers.',
    socialMediaPlatforms: ['Instagram', 'Pinterest', 'TikTok'],
    pastCollaborations: ['Sephora', 'Glossier', 'Lululemon'],
    avatar: 'https://picsum.photos/seed/infl3/200/200'
  }
];

export const MOCK_PARTNERSHIPS: Partnership[] = [
  {
    id: 'p1',
    brandId: 'b1',
    brandName: 'EcoWear',
    influencerId: 'i1',
    influencerName: 'Alex Rivers',
    status: 'active',
    startDate: '2024-03-01',
    campaignName: 'Earth Month Celebration',
    metrics: { reach: 125000, engagement: 5.2, clicks: 3400 }
  },
  {
    id: 'p2',
    brandId: 'b2',
    brandName: 'TechFlow',
    influencerId: 'i2',
    influencerName: 'Sarah Tech',
    status: 'pending',
    startDate: '2024-04-15',
    campaignName: 'TechFlow Pro Launch',
    metrics: { reach: 0, engagement: 0, clicks: 0 }
  },
  {
    id: 'p3',
    brandId: 'b3',
    brandName: 'GlowSkin',
    influencerId: 'i3',
    influencerName: 'Mila Glow',
    status: 'completed',
    startDate: '2024-01-10',
    campaignName: 'Winter Skin Rescue',
    metrics: { reach: 450000, engagement: 8.4, clicks: 12000 }
  }
];

export const MOCK_MESSAGES: Message[] = [
  {
    id: 'm1',
    senderId: 'b1',
    senderName: 'EcoWear',
    content: 'Hi Alex! We loved your recent post about sustainable hiking gear. Would you be interested in a collab for our Spring collection?',
    timestamp: '2024-02-15T10:30:00Z',
    read: true
  },
  {
    id: 'm2',
    senderId: 'i1',
    senderName: 'Alex Rivers',
    content: 'Hello! I am definitely interested. Your mission aligns perfectly with my content. Do you have a brief ready?',
    timestamp: '2024-02-15T14:45:00Z',
    read: true
  }
];
