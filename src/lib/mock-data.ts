import { BrandProfile, InfluencerProfile, Partnership, Message } from './types';

export const MOCK_BRANDS: BrandProfile[] = [
  {
    id: 'b1',
    type: 'brand',
    name: 'EcoWear',
    description: 'Sustainable fashion brand focused on organic materials and fair trade. We believe in transparency and the slow fashion movement.',
    campaignInterests: ['Sustainable Living', 'Eco-Fashion', 'Spring Collection'],
    targetAudience: 'Environmentally conscious millennials and Gen Z.',
    budget: '$5,000 - $15,000',
    logo: 'https://picsum.photos/seed/brand1/200/200',
    bannerUrl: 'https://picsum.photos/seed/ecobanner/1200/400',
    interests: ['Sustainability', 'Ethical Fashion', 'Circular Economy'],
    values: ['Eco-friendly', 'Fair Trade', 'Transparency'],
    followers: '1.2M',
    engagementRate: '4.8%',
    portfolio: [
      { id: 'bp1', title: 'Summer Collection 2023', imageUrl: 'https://picsum.photos/seed/port1/600/400', description: 'Our latest organic linen collection.' },
      { id: 'bp2', title: 'Recycling Initiative', imageUrl: 'https://picsum.photos/seed/port2/600/400', description: 'Zero waste manufacturing process.' }
    ]
  },
  {
    id: 'b2',
    type: 'brand',
    name: 'TechFlow',
    description: 'Innovative productivity tools for remote professionals. Our goal is to make deep work accessible to everyone.',
    campaignInterests: ['SaaS', 'Remote Work', 'Productivity Hacks'],
    targetAudience: 'Tech-savvy professionals and freelancers.',
    budget: '$10,000 - $30,000',
    logo: 'https://picsum.photos/seed/brand2/200/200',
    bannerUrl: 'https://picsum.photos/seed/techbanner/1200/400',
    interests: ['Automation', 'Software Development', 'Future of Work'],
    values: ['Innovation', 'Efficiency', 'Accessibility'],
    followers: '850K',
    engagementRate: '5.2%',
    portfolio: [
      { id: 'bp3', title: 'Productivity App v2.0', imageUrl: 'https://picsum.photos/seed/port3/600/400' },
      { id: 'bp4', title: 'Remote Work Guide', imageUrl: 'https://picsum.photos/seed/port4/600/400' }
    ]
  }
];

export const MOCK_INFLUENCERS: InfluencerProfile[] = [
  {
    id: 'i1',
    type: 'influencer',
    name: 'Alex Rivers',
    description: 'Travel and lifestyle creator sharing hidden gems and sustainable travel tips. I love documenting off-the-beaten-path adventures.',
    niche: ['Travel', 'Sustainability', 'Lifestyle'],
    audienceDemographics: 'Mostly US/Europe, 25-40 years old, travelers.',
    socialMediaPlatforms: ['Instagram', 'YouTube', 'TikTok'],
    pastCollaborations: ['Patagonia', 'AirBnB', 'Lonely Planet'],
    avatar: 'https://picsum.photos/seed/infl1/200/200',
    bannerUrl: 'https://picsum.photos/seed/alexbanner/1200/400',
    interests: ['Eco-Tourism', 'Photography', 'Outdoor Adventure'],
    hobbies: ['Hiking', 'Film Photography', 'Vegan Cooking'],
    followers: '500K',
    engagementRate: '8.4%',
    portfolio: [
      { id: 'ip1', title: 'Iceland Expedition', imageUrl: 'https://picsum.photos/seed/ip1/600/400', description: 'A cinematic look at the land of fire and ice.' },
      { id: 'ip2', title: 'Minimalist Travel Guide', imageUrl: 'https://picsum.photos/seed/ip2/600/400', description: 'Packing light and traveling sustainably.' },
      { id: 'ip3', title: 'Amazon Rainforest Project', imageUrl: 'https://picsum.photos/seed/ip3/600/400', description: 'Collaborating with local communities.' }
    ]
  },
  {
    id: 'i2',
    type: 'influencer',
    name: 'Sarah Tech',
    description: 'Deep dives into the latest gadgets and productivity workflows. I help people build systems that work for them.',
    niche: ['Tech', 'Gaming', 'Software'],
    audienceDemographics: 'Global, 18-35, tech enthusiasts.',
    socialMediaPlatforms: ['YouTube', 'Twitter/X'],
    pastCollaborations: ['Apple', 'Logitech', 'Notion'],
    avatar: 'https://picsum.photos/seed/infl2/200/200',
    bannerUrl: 'https://picsum.photos/seed/sarahbanner/1200/400',
    interests: ['AI', 'Smart Home', 'Mechanical Keyboards'],
    hobbies: ['Coding', 'E-Sports', '3D Printing'],
    followers: '2.4M',
    engagementRate: '6.1%',
    portfolio: [
      { id: 'ip4', title: 'Desk Setup 2024', imageUrl: 'https://picsum.photos/seed/ip4/600/400' },
      { id: 'ip5', title: 'Mechanical Keyboard Build', imageUrl: 'https://picsum.photos/seed/ip5/600/400' }
    ]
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
