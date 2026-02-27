"use client"

import React, { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  LayoutDashboard, 
  MessageSquare, 
  Sparkles, 
  UserCircle, 
  Search, 
  LogOut, 
  Bell, 
  Image as ImageIcon, 
  Plus, 
  Globe, 
  Heart, 
  Camera,
  CheckCircle2,
  TrendingUp,
  Zap,
  ShieldCheck,
  MousePointer2,
  Mail,
  Users,
  MoreHorizontal
} from "lucide-react";
import { MOCK_BRANDS, MOCK_INFLUENCERS, MOCK_PARTNERSHIPS, MOCK_MESSAGES } from '@/lib/mock-data';
import { UserProfile, BrandProfile, InfluencerProfile } from '@/lib/types';
import { PartnershipChart } from './dashboard/PartnershipChart';
import { aiOpportunityMatching } from '@/ai/flows/ai-opportunity-matching';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

export default function SynergyLinkApp() {
  const [activeUser, setActiveUser] = useState<UserProfile>(MOCK_BRANDS[0]);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [loadingAI, setLoadingAI] = useState(false);
  const { toast } = useToast();

  const toggleUserRole = () => {
    const newUser = activeUser.type === 'brand' ? MOCK_INFLUENCERS[0] : MOCK_BRANDS[0];
    setActiveUser(newUser);
    toast({
      title: "Identity Switched",
      description: `Viewing as ${newUser.type === 'influencer' ? 'Alex Rivers' : 'EcoWear'}`
    });
  };

  const runAIRecommendation = async () => {
    setLoadingAI(true);
    try {
      const potentialPartners = activeUser.type === 'brand' ? MOCK_INFLUENCERS : MOCK_BRANDS;
      const result = await aiOpportunityMatching({
        requesterProfile: activeUser as any,
        potentialPartners: potentialPartners as any
      });
      setRecommendations(result.suggestions);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "AI Analysis Error",
        description: "Matching engine recalibrating. Try again shortly."
      });
    } finally {
      setLoadingAI(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'matching') {
      runAIRecommendation();
    }
  }, [activeTab, activeUser]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-body">
      {/* Header */}
      <header className="glass-header sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white shadow-lg shadow-primary/20">
            <Zap className="w-5 h-5 fill-white" />
          </div>
          <span className="font-extrabold text-xl tracking-tighter text-foreground">trendcollab</span>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex bg-muted/60 rounded-full px-4 py-2 items-center gap-2 border border-border/40 w-64">
            <Search className="w-4 h-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search creators & brands..." 
              className="bg-transparent border-none focus:outline-none text-xs w-full"
            />
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="text-muted-foreground relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </Button>
            <div className="h-6 w-[1px] bg-border/60 mx-1"></div>
            <Avatar className="h-8 w-8 border-2 border-primary/10 cursor-pointer" onClick={() => setActiveTab('profile')}>
              <AvatarImage src={activeUser.type === 'brand' ? (activeUser as BrandProfile).logo : (activeUser as InfluencerProfile).avatar} />
              <AvatarFallback>{activeUser.name[0]}</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col md:flex-row max-w-[1440px] mx-auto w-full p-6 md:p-8 gap-10">
        {/* Navigation */}
        <aside className="w-full md:w-64 flex flex-col gap-8">
          <nav className="flex flex-row md:flex-col overflow-x-auto md:overflow-visible gap-2">
            {[
              { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
              { id: 'discover', label: 'Ecosystem', icon: MousePointer2 },
              { id: 'matching', label: 'Smart Match', icon: Sparkles },
              { id: 'messages', label: 'Chat', icon: MessageSquare },
              { id: 'profile', label: 'My Presence', icon: UserCircle },
            ].map((item) => (
              <Button
                key={item.id}
                variant={activeTab === item.id ? 'default' : 'ghost'}
                className={cn(
                  "justify-start gap-4 h-11 px-4 rounded-xl font-semibold",
                  activeTab === item.id ? 'shadow-md shadow-primary/10' : 'text-muted-foreground hover:bg-primary/5'
                )}
                onClick={() => setActiveTab(item.id)}
              >
                <item.icon className="w-4 h-4" />
                <span className="text-sm">{item.label}</span>
              </Button>
            ))}
          </nav>
          
          <div className="mt-auto hidden md:flex flex-col gap-4">
             <Card className="bg-gradient-to-br from-primary/10 to-accent/5 border-none p-5 rounded-2xl">
               <div className="space-y-3">
                  <h4 className="font-extrabold text-sm">Professional Tier</h4>
                  <p className="text-[11px] text-muted-foreground font-medium">Elevate your reach with advanced analytics.</p>
                  <Button size="sm" className="w-full rounded-lg font-bold text-[11px]" onClick={toggleUserRole}>
                    Switch Identity
                  </Button>
               </div>
             </Card>
             <Button variant="ghost" className="justify-start gap-4 text-muted-foreground hover:text-destructive rounded-xl h-11">
                <LogOut className="w-4 h-4" />
                <span className="text-sm font-semibold">Log Out</span>
             </Button>
          </div>
        </aside>

        {/* Workspace */}
        <div className="flex-1 min-w-0">
          <div className="animate-fade-up space-y-8">
            
            {activeTab === 'dashboard' && (
              <div className="space-y-8">
                <div className="flex justify-between items-end">
                  <div>
                    <h1 className="text-4xl font-extrabold tracking-tighter">Hi, {activeUser.name.split(' ')[0]}</h1>
                    <p className="text-muted-foreground font-medium mt-1">Here's your trend pulse for today.</p>
                  </div>
                  <Button size="lg" className="rounded-xl h-12 font-bold px-6 shadow-lg shadow-primary/20">
                    <Plus className="w-5 h-5 mr-2" />
                    New Campaign
                  </Button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {[
                    { label: 'Active Deals', value: '12', trend: '+2 this week', icon: Zap, color: 'text-primary' },
                    { label: 'Total Reach', value: '2.8M', trend: 'Growing 15%', icon: TrendingUp, color: 'text-accent' },
                    { label: 'Audience Eng.', value: '9.2%', trend: 'Top 5%', icon: Sparkles, color: 'text-orange-500' }
                  ].map((stat, i) => (
                    <Card key={i} className="border-none profile-card-shadow rounded-3xl hover-lift">
                      <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                          <CardDescription className="font-bold uppercase text-[9px] tracking-widest text-muted-foreground">{stat.label}</CardDescription>
                          <div className={cn("p-2 rounded-lg bg-current/5", stat.color)}>
                            <stat.icon className="w-4 h-4" />
                          </div>
                        </div>
                        <CardTitle className="text-3xl font-extrabold mt-2 tracking-tighter">{stat.value}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <span className="text-[11px] font-bold text-primary">{stat.trend}</span>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                  <Card className="rounded-3xl border-none profile-card-shadow overflow-hidden bg-white">
                    <CardHeader>
                      <CardTitle className="text-lg font-extrabold tracking-tight">Ecosystem Growth</CardTitle>
                    </CardHeader>
                    <CardContent className="h-[280px]">
                      <PartnershipChart partnerships={MOCK_PARTNERSHIPS} />
                    </CardContent>
                  </Card>

                  <Card className="rounded-3xl border-none profile-card-shadow bg-white overflow-hidden">
                    <CardHeader className="flex flex-row items-center justify-between">
                      <CardTitle className="text-lg font-extrabold tracking-tight">Pending Syncs</CardTitle>
                      <Button variant="ghost" size="sm" className="text-primary font-bold text-xs">View Pulse</Button>
                    </CardHeader>
                    <CardContent className="px-0 pt-0">
                      <div className="divide-y divide-border/40">
                        {MOCK_PARTNERSHIPS.map((p) => (
                          <div key={p.id} className="flex items-center justify-between p-5 hover:bg-muted/30 transition-all cursor-pointer">
                            <div className="flex items-center gap-4">
                              <Avatar className="h-11 w-11 rounded-2xl">
                                <AvatarImage src={`https://picsum.photos/seed/${p.id}/100/100`} />
                                <AvatarFallback>{p.influencerName[0]}</AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-bold text-sm text-foreground">{activeUser.type === 'brand' ? p.influencerName : p.brandName}</p>
                                <p className="text-[11px] text-muted-foreground font-medium mt-0.5">{p.campaignName}</p>
                              </div>
                            </div>
                            <Badge className="capitalize text-[9px] px-2.5 py-0.5 border-none font-bold bg-primary/10 text-primary">{p.status}</Badge>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="space-y-8 animate-fade-up">
                 {/* Profile Architecture Redesign */}
                 <div className="bg-white border-none profile-card-shadow rounded-[2.5rem] overflow-hidden">
                    {/* Banner Section */}
                    <div className="h-56 md:h-72 relative">
                       <img 
                        src={activeUser.bannerUrl || "https://picsum.photos/seed/default/1200/400"} 
                        alt="Profile Cover" 
                        className="w-full h-full object-cover"
                       />
                       <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                       <Button 
                         variant="secondary" 
                         size="sm" 
                         className="absolute bottom-6 right-6 bg-white/90 backdrop-blur-md rounded-xl font-bold shadow-lg"
                       >
                         <Camera className="w-4 h-4 mr-2" />
                         Edit Banner
                       </Button>
                    </div>

                    {/* Info Block - Fixed Alignment */}
                    <div className="px-8 md:px-12 pb-10">
                       <div className="flex flex-col lg:flex-row gap-8">
                          {/* Avatar Group */}
                          <div className="-mt-16 md:-mt-20 flex-shrink-0 z-10">
                             <div className="inline-block p-1.5 bg-white rounded-[2rem] shadow-2xl">
                                <Avatar className="h-32 w-32 md:h-44 md:w-44 rounded-[1.8rem] border-4 border-white">
                                  <AvatarImage className="object-cover" src={(activeUser as any).logo || (activeUser as any).avatar} />
                                  <AvatarFallback className="text-4xl font-extrabold bg-muted text-muted-foreground">{activeUser.name[0]}</AvatarFallback>
                                </Avatar>
                             </div>
                          </div>

                          {/* Identity & Metrics Row */}
                          <div className="flex-1 pt-4 lg:pt-8 flex flex-col gap-6">
                             {/* Header Line */}
                             <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                <div className="space-y-2">
                                   <div className="flex items-center gap-3">
                                      <h2 className="text-3xl md:text-4xl font-extrabold tracking-tighter text-foreground">{activeUser.name}</h2>
                                      <CheckCircle2 className="w-6 h-6 text-primary" />
                                   </div>
                                   <div className="flex items-center gap-2">
                                      <Badge className="bg-primary/10 text-primary border-none text-[10px] font-bold uppercase tracking-widest px-3 py-1">
                                        {activeUser.type}
                                      </Badge>
                                      <span className="text-muted-foreground text-xs font-semibold flex items-center gap-1.5">
                                        <Globe className="w-3.5 h-3.5" /> TrendCollab Verified
                                      </span>
                                   </div>
                                </div>

                                {/* Main Actions - Highly Visible */}
                                <div className="flex items-center gap-3">
                                   <Button className="h-12 px-8 rounded-xl font-extrabold shadow-xl shadow-primary/20 bg-primary hover:bg-primary/90 transition-all">
                                      Connect
                                   </Button>
                                   <Button variant="outline" className="h-12 px-5 rounded-xl border-2 font-bold">
                                      <Mail className="w-5 h-5" />
                                   </Button>
                                   <Button variant="ghost" size="icon" className="h-12 w-12 rounded-xl text-muted-foreground">
                                      <MoreHorizontal className="w-6 h-6" />
                                   </Button>
                                </div>
                             </div>

                             {/* Stats Grid */}
                             <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-4 border-y border-border/40">
                                <div>
                                   <p className="text-2xl font-extrabold tracking-tight">{activeUser.followers || "1.2M"}</p>
                                   <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Followers</p>
                                </div>
                                <div>
                                   <p className="text-2xl font-extrabold tracking-tight">{activeUser.engagementRate || "8.4%"}</p>
                                   <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Engagement</p>
                                </div>
                                <div>
                                   <p className="text-2xl font-extrabold tracking-tight">24</p>
                                   <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Collaborations</p>
                                </div>
                                <div>
                                   <p className="text-2xl font-extrabold tracking-tight">Tier 1</p>
                                   <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Creator Status</p>
                                </div>
                             </div>
                          </div>
                       </div>
                    </div>
                 </div>

                 {/* Content Intelligence & Portfolio */}
                 <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    <div className="space-y-8">
                       <Card className="border-none profile-card-shadow rounded-[2rem] p-8 space-y-6">
                          <h3 className="text-lg font-extrabold flex items-center gap-2">
                             <Heart className="w-5 h-5 text-primary" />
                             Professional Identity
                          </h3>
                          <div className="space-y-6">
                             <div className="space-y-3">
                                <p className="text-[10px] font-extrabold text-muted-foreground uppercase tracking-widest">Niches & Expertise</p>
                                <div className="flex flex-wrap gap-2">
                                   {(activeUser.type === 'brand' ? (activeUser as BrandProfile).campaignInterests : (activeUser as InfluencerProfile).niche).map((item, idx) => (
                                      <Badge key={idx} variant="secondary" className="bg-muted/50 text-foreground border-none font-bold text-[10px] py-1.5 px-3">
                                         {item}
                                      </Badge>
                                   ))}
                                </div>
                             </div>
                             <div className="space-y-3">
                                <p className="text-[10px] font-extrabold text-muted-foreground uppercase tracking-widest">Values & Interests</p>
                                <div className="flex flex-wrap gap-2">
                                   {activeUser.interests?.map((item, idx) => (
                                      <Badge key={idx} variant="outline" className="border-primary/20 text-primary font-bold text-[10px] py-1.5 px-3">
                                         {item}
                                      </Badge>
                                   ))}
                                </div>
                             </div>
                          </div>
                       </Card>

                       <Card className="border-none profile-card-shadow rounded-[2rem] p-8 space-y-4">
                          <h3 className="text-lg font-extrabold">Reach Ecosystem</h3>
                          <div className="space-y-1">
                             {[
                               { label: 'Active Region', value: 'Global / US', icon: Globe },
                               { label: 'Safety Score', value: '98%', icon: ShieldCheck },
                               { label: 'Response Rate', value: '< 2 hours', icon: Zap }
                             ].map((spec, i) => (
                               <div key={i} className="flex justify-between items-center py-4 border-b border-border/40 last:border-none">
                                  <div className="flex items-center gap-3 text-muted-foreground">
                                     <spec.icon className="w-4 h-4" />
                                     <span className="text-xs font-bold">{spec.label}</span>
                                  </div>
                                  <span className="font-extrabold text-xs">{spec.value}</span>
                               </div>
                             ))}
                          </div>
                       </Card>
                    </div>

                    <div className="lg:col-span-2 space-y-8">
                       <Card className="border-none profile-card-shadow rounded-[2rem] overflow-hidden">
                          <Tabs defaultValue="overview" className="w-full">
                             <TabsList className="w-full justify-start rounded-none border-b border-border/40 bg-transparent h-16 px-8 gap-10">
                                {['overview', 'portfolio', 'insights'].map((tab) => (
                                  <TabsTrigger 
                                    key={tab}
                                    value={tab} 
                                    className="text-xs font-extrabold data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-full transition-all uppercase tracking-widest px-0"
                                  >
                                    {tab}
                                  </TabsTrigger>
                                ))}
                             </TabsList>

                             <TabsContent value="overview" className="p-10 space-y-10 focus-visible:ring-0">
                                <div className="space-y-6">
                                   <h3 className="text-2xl font-extrabold tracking-tight">Biography</h3>
                                   <p className="text-muted-foreground leading-relaxed text-lg font-medium">
                                      {activeUser.description}
                                   </p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                   <div className="p-8 rounded-3xl bg-muted/30 space-y-4">
                                      <p className="text-[10px] font-extrabold text-primary uppercase tracking-widest">Audience Pulse</p>
                                      <p className="text-lg font-extrabold leading-tight">
                                         {activeUser.type === 'brand' 
                                          ? (activeUser as BrandProfile).targetAudience 
                                          : (activeUser as InfluencerProfile).audienceDemographics}
                                      </p>
                                   </div>
                                   <div className="p-8 rounded-3xl bg-primary/5 space-y-4">
                                      <p className="text-[10px] font-extrabold text-primary uppercase tracking-widest">Platform Synergy</p>
                                      <div className="flex flex-wrap gap-2">
                                         {(activeUser as any).socialMediaPlatforms?.map((p: string) => (
                                            <Badge key={p} className="bg-white text-primary border-none shadow-sm px-4 py-1.5 font-bold">{p}</Badge>
                                         )) || <Badge className="bg-white text-primary border-none shadow-sm px-4 py-1.5 font-bold">Web Native</Badge>}
                                      </div>
                                   </div>
                                </div>
                             </TabsContent>

                             <TabsContent value="portfolio" className="p-10 space-y-8 focus-visible:ring-0">
                                <div className="flex justify-between items-center mb-4">
                                   <div>
                                      <h3 className="text-2xl font-extrabold tracking-tight">Creative Impact</h3>
                                      <p className="text-muted-foreground text-sm font-medium">A selection of high-conversion campaigns.</p>
                                   </div>
                                   <Button className="rounded-xl font-bold gap-2">
                                      <Plus className="w-4 h-4" /> Add Work
                                   </Button>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                   {activeUser.portfolio?.map((item) => (
                                      <div key={item.id} className="group relative rounded-3xl overflow-hidden aspect-[4/3] shadow-md cursor-pointer">
                                         <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                         <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-8">
                                            <h4 className="text-white font-extrabold text-xl mb-1">{item.title}</h4>
                                            <p className="text-white/70 text-[11px] font-medium mb-4 line-clamp-2">{item.description}</p>
                                            <Button size="sm" className="w-fit bg-white text-primary hover:bg-white/90 font-extrabold rounded-lg">View Details</Button>
                                         </div>
                                      </div>
                                   ))}
                                </div>
                             </TabsContent>
                          </Tabs>
                       </Card>
                    </div>
                 </div>
              </div>
            )}

            {/* Other tabs follow same pattern... */}
            {activeTab === 'discover' && (
              <div className="space-y-8">
                <div className="flex justify-between items-end">
                  <div>
                    <h1 className="text-4xl font-extrabold tracking-tighter">The Ecosystem</h1>
                    <p className="text-muted-foreground font-medium mt-1">Connect with the next generation of creators and brands.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {(activeUser.type === 'brand' ? MOCK_INFLUENCERS : MOCK_BRANDS).map((profile) => (
                    <Card key={profile.id} className="group cursor-pointer rounded-[2.5rem] border-none profile-card-shadow bg-white overflow-hidden hover-lift transition-all">
                      <div className="h-28 bg-gradient-to-br from-primary/20 to-accent/20"></div>
                      <CardContent className="px-8 pb-8 -mt-12">
                        <Avatar className="h-20 w-20 border-4 border-white shadow-xl rounded-2xl mb-4">
                          <AvatarImage src={(profile as any).logo || (profile as any).avatar} className="object-cover" />
                          <AvatarFallback className="font-bold text-2xl">{profile.name[0]}</AvatarFallback>
                        </Avatar>
                        <div className="space-y-4">
                          <div>
                            <h3 className="text-xl font-extrabold tracking-tight group-hover:text-primary transition-colors">{profile.name}</h3>
                            <p className="text-[10px] uppercase font-extrabold text-muted-foreground tracking-widest">{profile.type}</p>
                          </div>
                          <p className="text-xs text-muted-foreground font-medium line-clamp-2 leading-relaxed">{profile.description}</p>
                          <div className="flex flex-wrap gap-2 pt-2">
                             {(profile.type === 'brand' ? (profile as BrandProfile).campaignInterests : (profile as InfluencerProfile).niche).slice(0, 2).map((tag, idx) => (
                                <Badge key={idx} variant="secondary" className="bg-primary/5 text-primary border-none text-[9px] font-bold px-2 py-0.5">
                                  {tag}
                                </Badge>
                             ))}
                          </div>
                          <Button className="w-full rounded-xl font-bold h-11 bg-muted text-foreground hover:bg-primary hover:text-white border-none shadow-none mt-4 transition-all">
                             View Identity
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'matching' && (
              <div className="space-y-8">
                <Card className="rounded-[2.5rem] bg-gradient-to-r from-primary to-accent p-12 text-white overflow-hidden relative border-none shadow-2xl">
                   <div className="relative z-10 space-y-6">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-5 h-5" />
                        <span className="text-[11px] font-extrabold uppercase tracking-widest text-white/80">TrendCollab AI Match</span>
                      </div>
                      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter leading-none">Sync with Your<br/>Perfect Partner</h1>
                      <p className="text-white/80 max-w-md font-medium text-lg">Our AI analyzes audience data, engagement metrics, and brand values to find your best matches.</p>
                      <Button 
                        onClick={runAIRecommendation} 
                        disabled={loadingAI}
                        className="bg-white text-primary hover:bg-white/90 font-extrabold rounded-xl h-14 px-10 shadow-2xl shadow-black/10 text-base"
                      >
                        {loadingAI ? 'Scanning Ecosystem...' : 'Generate New Matches'}
                      </Button>
                   </div>
                   <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-12 transform translate-x-20"></div>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {loadingAI ? (
                    [1,2,3,4].map(i => (
                      <Card key={i} className="animate-pulse bg-white rounded-[2rem] h-64 border-none"></Card>
                    ))
                  ) : (
                    recommendations.map((suggestion, idx) => {
                      const partner = (activeUser.type === 'brand' ? MOCK_INFLUENCERS : MOCK_BRANDS).find(p => p.id === suggestion.partnerId) || 
                                     (activeUser.type === 'brand' ? MOCK_INFLUENCERS : MOCK_BRANDS)[0];
                      return (
                        <Card key={idx} className="rounded-[2rem] border-none profile-card-shadow p-8 bg-white hover-lift relative group">
                           <div className="absolute top-8 right-8 text-primary/20 group-hover:text-primary transition-colors">
                              <Sparkles className="w-8 h-8" />
                           </div>
                           <div className="space-y-6 relative z-10">
                              <div className="flex items-center gap-5">
                                <Avatar className="h-16 w-16 rounded-2xl shadow-lg border-2 border-white">
                                  <AvatarImage className="object-cover" src={(partner as any).logo || (partner as any).avatar} />
                                  <AvatarFallback className="font-bold">{suggestion.partnerName[0]}</AvatarFallback>
                                </Avatar>
                                <div>
                                  <h3 className="font-extrabold text-xl leading-none">{suggestion.partnerName}</h3>
                                  <Badge className="mt-2 text-[10px] uppercase border-none bg-green-500/10 text-green-600 font-extrabold tracking-widest">98% Synergy Score</Badge>
                                </div>
                              </div>
                              <div className="bg-muted/40 p-5 rounded-2xl text-sm text-muted-foreground font-medium italic border-l-4 border-primary/20">
                                "{suggestion.reasonForMatch}"
                              </div>
                              <div className="flex gap-3">
                                <Button className="flex-1 h-12 rounded-xl font-extrabold shadow-lg shadow-primary/10">Connect</Button>
                                <Button variant="outline" className="flex-1 h-12 rounded-xl font-bold">See Analysis</Button>
                              </div>
                           </div>
                        </Card>
                      )
                    })
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Mobile Bar */}
      <nav className="md:hidden sticky bottom-0 bg-white/90 backdrop-blur-md border-t px-6 py-4 flex justify-between items-center z-50">
        {[
          { id: 'dashboard', icon: LayoutDashboard },
          { id: 'discover', icon: MousePointer2 },
          { id: 'matching', icon: Sparkles },
          { id: 'profile', icon: UserCircle },
        ].map((item) => (
          <Button
            key={item.id}
            variant="ghost"
            size="icon"
            className={cn(
              "rounded-xl transition-all h-12 w-12",
              activeTab === item.id ? 'text-primary bg-primary/5' : 'text-muted-foreground'
            )}
            onClick={() => setActiveTab(item.id)}
          >
            <item.icon className="w-5 h-5" />
          </Button>
        ))}
      </nav>
    </div>
  );
}
