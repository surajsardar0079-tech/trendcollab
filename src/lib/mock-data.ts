import { BrandProfile, InfluencerProfile, Partnership, Message } from './types';

export const MOCK_BRANDS: BrandProfile[] = [
  {
    id: 'b1',
    type: 'brand',
    name: 'EcoWear',
    description: 'Leading sustainable fashion brand dedicated to ethical manufacturing and organic materials. We are redefining the future of apparel with transparency.',
    campaignInterests: ['Sustainable Living', 'Eco-Fashion', 'Earth Day 2024'],
    targetAudience: 'Conscious consumers looking for quality, style, and ethics.',
    budget: '₹50k - ₹1.5L',
    logo: 'https://picsum.photos/seed/brand1/200/200',
    bannerUrl: 'https://picsum.photos/seed/ecobanner/1200/400',
    interests: ['Circular Economy', 'Ethical Sourcing', 'Textile Innovation'],
    values: ['Transparency', 'Kindness', 'Resilience'],
    followers: '1.2M',
    engagementRate: '4.8%',
    safetyScore: 98,
    isPro: true,
    portfolio: [
      { id: 'bp1', title: 'The Linen Project', imageUrl: 'https://picsum.photos/seed/port1/600/400', description: 'Our highest converting organic linen campaign.' },
      { id: 'bp2', title: 'Zero Waste Init', imageUrl: 'https://picsum.photos/seed/port2/600/400', description: 'Documenting our move to full circularity.' }
    ]
  },
  {
    id: 'b2',
    type: 'brand',
    name: 'TechFlow',
    description: 'Cloud-native productivity suite for the modern remote worker. We build tools that empower deep work and global collaboration.',
    campaignInterests: ['SaaS Growth', 'Remote Culture', 'Deep Work'],
    targetAudience: 'Tech professionals, founders, and knowledge workers.',
    budget: '₹1L - ₹3L',
    logo: 'https://picsum.photos/seed/brand2/200/200',
    bannerUrl: 'https://picsum.photos/seed/techbanner/1200/400',
    interests: ['Automation', 'AI', 'Distributed Teams'],
    values: ['Efficiency', 'Innovation', 'Flow'],
    followers: '850K',
    engagementRate: '5.2%',
    safetyScore: 95,
    isPro: false,
    portfolio: [
      { id: 'bp3', title: 'Flow v3.0 Launch', imageUrl: 'https://picsum.photos/seed/port3/600/400', description: 'Collaborative launch event coverage.' }
    ]
  }
];

export const MOCK_INFLUENCERS: InfluencerProfile[] = [
  {
    id: 'i1',
    type: 'influencer',
    name: 'Alex Rivers',
    description: 'Creator focused on sustainable travel and minimalist living. I share hidden gems and guide my audience toward conscious exploration of the planet.',
    niche: ['Travel', 'Sustainability', 'Lifestyle'],
    audienceDemographics: 'Global travelers, ages 24-38, high purchasing power.',
    socialMediaPlatforms: ['Instagram', 'YouTube', 'TikTok'],
    pastCollaborations: ['Patagonia', 'AirBnB', 'National Geographic'],
    avatar: 'https://picsum.photos/seed/infl1/200/200',
    bannerUrl: 'https://picsum.photos/seed/alexbanner/1200/400',
    interests: ['Eco-Tourism', 'Documentary Film', 'Adventure'],
    hobbies: ['Alpine Hiking', 'Surfing', 'Boutique Coffee'],
    followers: '500K',
    engagementRate: '8.4%',
    safetyScore: 99,
    isPro: true,
    portfolio: [
      { id: 'ip1', title: 'Patagonia Expedition', imageUrl: 'https://picsum.photos/seed/ip1/600/400', description: 'Documenting the impacts of eco-tourism in Chile.' },
      { id: 'ip2', title: 'Minimalist Nomad', imageUrl: 'https://picsum.photos/seed/ip2/600/400', description: 'Packing for a 6-month journey in one bag.' }
    ]
  },
  {
    id: 'i2',
    type: 'influencer',
    name: 'Sarah Tech',
    description: 'Hardware enthusiast and AI researcher. I break down complex technology into actionable workflows for creative professionals.',
    niche: ['Tech', 'Gaming', 'AI'],
    audienceDemographics: 'Developers, designers, and hardware enthusiasts globally.',
    socialMediaPlatforms: ['YouTube', 'Twitter/X'],
    pastCollaborations: ['NVIDIA', 'Logitech', 'Notion'],
    avatar: 'https://picsum.photos/seed/infl2/200/200',
    bannerUrl: 'https://picsum.photos/seed/sarahbanner/1200/400',
    interests: ['Robotics', 'Smart Cities', 'Web3'],
    hobbies: ['Building Keyboards', 'Chess', '3D Printing'],
    followers: '2.4M',
    engagementRate: '6.1%',
    safetyScore: 97,
    isPro: true,
    portfolio: [
      { id: 'ip3', title: 'Ultimate Studio 2024', imageUrl: 'https://picsum.photos/seed/ip4/600/400', description: 'Building the world\'s most efficient creative desk.' }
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
    campaignName: 'Earth Month 2024',
    metrics: { reach: 145000, engagement: 5.8, clicks: 4200 },
    escrowStatus: 'held',
    contractValue: 45000,
    aiSynergyScore: 98
  },
  {
    id: 'p2',
    brandId: 'b2',
    brandName: 'TechFlow',
    influencerId: 'i2',
    influencerName: 'Sarah Tech',
    status: 'pending',
    startDate: '2024-04-15',
    campaignName: 'AI Flow Integration',
    metrics: { reach: 0, engagement: 0, clicks: 0 },
    escrowStatus: 'none',
    contractValue: 75000,
    aiSynergyScore: 92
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
  }
];
