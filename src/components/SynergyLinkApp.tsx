"use client"

import React, { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { 
  LayoutDashboard, 
  Users, 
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
  Star,
  ExternalLink,
  MessageCircle,
  BarChart3,
  CheckCircle2,
  TrendingUp,
  Zap,
  ShieldCheck,
  MousePointer2,
  Mail
} from "lucide-react";
import { MOCK_BRANDS, MOCK_INFLUENCERS, MOCK_PARTNERSHIPS, MOCK_MESSAGES } from '@/lib/mock-data';
import { UserProfile, Partnership, Message, BrandProfile, InfluencerProfile, PortfolioItem } from '@/lib/types';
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
      title: "Role Switched",
      description: `Viewing as ${newUser.type === 'influencer' ? 'Influencer' : 'Brand'}`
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
        description: "The matching engine is currently recalibrating. Please try again."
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

  const handleUploadWork = () => {
    toast({
      title: "Upload Initiated",
      description: "Select assets for your professional portfolio."
    });
  };

  const handleConnect = (name: string) => {
    toast({
      title: "Connection Request Sent",
      description: `Your profile has been shared with ${name}.`
    });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col font-body">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b px-4 py-3 sm:px-8 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-primary/20 transform hover:rotate-6 transition-transform cursor-pointer">
            <Zap className="w-6 h-6 fill-white" />
          </div>
          <span className="font-bold text-xl text-foreground tracking-tight hidden sm:block">SynergyLink</span>
        </div>

        <div className="flex items-center gap-4 sm:gap-6">
          <div className="hidden lg:flex bg-muted/50 rounded-xl px-4 py-2 items-center gap-2 border border-border/50 focus-within:ring-2 ring-primary/20 transition-all">
            <Search className="w-4 h-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search ecosystem..." 
              className="bg-transparent border-none focus:outline-none text-sm w-48"
            />
          </div>
          
          <Button variant="ghost" size="icon" className="relative hover:bg-primary/5">
            <Bell className="w-5 h-5 text-muted-foreground" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full border-2 border-white"></span>
          </Button>

          <div className="h-8 w-[1px] bg-border mx-2 hidden sm:block"></div>

          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => setActiveTab('profile')}>
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold group-hover:text-primary transition-colors">{activeUser.name}</p>
              <Badge variant="outline" className="text-[10px] uppercase h-4 font-bold tracking-wider">{activeUser.type}</Badge>
            </div>
            <Avatar className="h-9 w-9 border-2 border-primary/10">
              <AvatarImage src={activeUser.type === 'brand' ? (activeUser as BrandProfile).logo : (activeUser as InfluencerProfile).avatar} />
              <AvatarFallback>{activeUser.name[0]}</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col md:flex-row max-w-[1400px] mx-auto w-full p-4 sm:p-6 lg:p-8 gap-8">
        {/* Sidebar Navigation */}
        <aside className="w-full md:w-64 flex flex-col gap-4">
          <nav className="flex flex-row md:flex-col overflow-x-auto md:overflow-visible gap-2 p-1">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
              { id: 'discover', label: 'Discover', icon: MousePointer2 },
              { id: 'matching', label: 'AI Matchmaking', icon: Sparkles },
              { id: 'messages', label: 'Messages', icon: MessageSquare },
              { id: 'profile', label: 'My Profile', icon: UserCircle },
            ].map((item) => (
              <Button
                key={item.id}
                variant={activeTab === item.id ? 'default' : 'ghost'}
                className={cn(
                  "justify-start gap-4 h-12 px-5 rounded-xl transition-all",
                  activeTab === item.id 
                    ? 'shadow-lg shadow-primary/20' 
                    : 'hover:bg-primary/5'
                )}
                onClick={() => setActiveTab(item.id)}
              >
                <item.icon className={cn("w-5 h-5", activeTab === item.id ? 'text-white' : 'text-primary')} />
                <span className="font-bold whitespace-nowrap">{item.label}</span>
              </Button>
            ))}
          </nav>
          
          <div className="mt-auto pt-8 border-t border-border hidden md:flex flex-col gap-6">
             <Card className="border-none bg-muted/30 p-4 rounded-2xl">
               <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-black text-primary uppercase tracking-widest">Workspace</p>
                    <ShieldCheck className="w-4 h-4 text-primary" />
                  </div>
                  <h4 className="font-bold text-sm">Pro Membership</h4>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full bg-white border-primary/20 hover:bg-primary/10 rounded-xl font-bold"
                    onClick={toggleUserRole}
                  >
                    Switch Role
                  </Button>
               </div>
             </Card>
             <Button variant="ghost" className="justify-start gap-4 text-muted-foreground hover:bg-destructive/5 hover:text-destructive rounded-xl">
                <LogOut className="w-5 h-5" />
                <span className="font-bold">Sign Out</span>
             </Button>
          </div>
        </aside>

        {/* Content Area */}
        <div className="flex-1 min-w-0">
          <div className="animate-fade-up space-y-8">
            
            {activeTab === 'dashboard' && (
              <div className="space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div>
                    <h1 className="text-3xl font-black tracking-tight text-foreground">Welcome back, {activeUser.name.split(' ')[0]}</h1>
                    <p className="text-muted-foreground font-medium">Your ecosystem is thriving today.</p>
                  </div>
                  <Button size="lg" className="rounded-xl h-12 font-bold shadow-xl shadow-primary/20">
                    <Plus className="w-5 h-5 mr-2" />
                    New Campaign
                  </Button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {[
                    { label: 'Partnerships', value: '14', trend: '+3', icon: Users, color: 'text-primary' },
                    { label: 'Total Reach', value: '2.4M', trend: '+12%', icon: TrendingUp, color: 'text-accent' },
                    { label: 'Avg. ROI', value: '4.8x', trend: 'Optimal', icon: Zap, color: 'text-orange-500' }
                  ].map((stat, i) => (
                    <Card key={i} className="border-none shadow-sm rounded-2xl hover:shadow-md transition-all">
                      <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                          <CardDescription className="font-bold uppercase text-[10px] tracking-widest">{stat.label}</CardDescription>
                          <stat.icon className={cn("w-4 h-4", stat.color)} />
                        </div>
                        <CardTitle className="text-3xl font-black mt-1">{stat.value}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <Badge variant="secondary" className="bg-primary/5 text-primary text-[10px] font-bold">{stat.trend}</Badge>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                  <Card className="rounded-3xl border-none shadow-sm bg-white">
                    <CardHeader>
                      <CardTitle className="text-lg font-bold">Performance Analytics</CardTitle>
                    </CardHeader>
                    <CardContent className="h-[250px]">
                      <PartnershipChart partnerships={MOCK_PARTNERSHIPS} />
                    </CardContent>
                  </Card>

                  <Card className="rounded-3xl border-none shadow-sm bg-white overflow-hidden">
                    <CardHeader className="flex flex-row items-center justify-between">
                      <CardTitle className="text-lg font-bold">Active Connections</CardTitle>
                      <Button variant="ghost" size="sm" className="text-primary font-bold">View All</Button>
                    </CardHeader>
                    <CardContent className="p-0">
                      <div className="px-4 pb-4">
                        {MOCK_PARTNERSHIPS.map((p) => (
                          <div key={p.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-muted/50 transition-all cursor-pointer">
                            <div className="flex items-center gap-3">
                              <Avatar className="h-10 w-10 rounded-lg">
                                <AvatarImage src={`https://picsum.photos/seed/${p.id}/100/100`} />
                                <AvatarFallback>{activeUser.type === 'brand' ? p.influencerName[0] : p.brandName[0]}</AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-bold text-sm">{activeUser.type === 'brand' ? p.influencerName : p.brandName}</p>
                                <p className="text-[10px] text-muted-foreground font-medium uppercase">{p.campaignName}</p>
                              </div>
                            </div>
                            <Badge className="capitalize text-[10px] px-2 py-0 border-none bg-primary/10 text-primary">{p.status}</Badge>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {activeTab === 'discover' && (
              <div className="space-y-8">
                <div className="space-y-1">
                  <h1 className="text-3xl font-black tracking-tight">Discovery Ecosystem</h1>
                  <p className="text-muted-foreground">Find the perfect synergy for your next collaboration.</p>
                </div>

                <div className="flex flex-wrap gap-4 items-center p-4 bg-white rounded-2xl shadow-sm border">
                  <div className="flex-1 min-w-[200px] flex items-center gap-3 bg-muted/50 px-4 py-2 rounded-xl border border-transparent focus-within:border-primary/20 transition-all">
                    <Search className="w-4 h-4 text-muted-foreground" />
                    <input 
                      className="bg-transparent border-none focus:outline-none w-full text-sm" 
                      placeholder="Search profiles..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" className="rounded-xl h-10 text-xs font-bold">Category</Button>
                    <Button className="rounded-xl h-10 text-xs font-bold shadow-md shadow-primary/20">Apply Filters</Button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {(activeUser.type === 'brand' ? MOCK_INFLUENCERS : MOCK_BRANDS).map((profile) => (
                    <Card key={profile.id} className="overflow-hidden border-none shadow-sm hover:shadow-lg transition-all rounded-3xl bg-white group cursor-pointer">
                      <div className="h-24 bg-gradient-to-br from-primary/20 to-accent/20"></div>
                      <CardContent className="p-6 pt-0 relative">
                        <div className="absolute -top-8 left-6">
                          <Avatar className="h-16 w-16 border-4 border-white shadow-xl rounded-2xl">
                            <AvatarImage className="object-cover" src={(profile as any).logo || (profile as any).avatar} />
                            <AvatarFallback className="text-xl font-black">{profile.name[0]}</AvatarFallback>
                          </Avatar>
                        </div>
                        <div className="mt-10 space-y-3">
                          <h3 className="text-lg font-black group-hover:text-primary transition-colors">{profile.name}</h3>
                          <p className="text-xs text-muted-foreground line-clamp-2 font-medium leading-relaxed">{profile.description}</p>
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {(profile.type === 'brand' ? (profile as BrandProfile).campaignInterests : (profile as InfluencerProfile).niche).slice(0, 2).map((tag, idx) => (
                              <Badge key={idx} variant="secondary" className="bg-primary/5 text-primary text-[9px] font-bold px-2 py-0 border-none">{tag}</Badge>
                            ))}
                          </div>
                          <Button variant="secondary" className="w-full mt-2 h-10 rounded-xl font-bold text-xs bg-muted hover:bg-primary hover:text-white transition-all shadow-none">
                            View Profile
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
                <div className="p-8 rounded-3xl bg-gradient-to-r from-primary to-accent text-white relative overflow-hidden shadow-xl">
                  <div className="relative z-10 space-y-4">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5" />
                      <span className="text-[10px] font-black uppercase tracking-widest text-white/80">AI Matching Engine</span>
                    </div>
                    <h1 className="text-3xl font-black tracking-tight">Synergy Optimization</h1>
                    <p className="text-white/80 max-w-md font-medium text-sm leading-relaxed">We've identified these partners based on shared audience data and campaign conversion history.</p>
                    <Button 
                      onClick={runAIRecommendation} 
                      disabled={loadingAI}
                      className="bg-white text-primary hover:bg-white/90 font-black rounded-xl h-11 px-8 shadow-lg"
                    >
                      {loadingAI ? 'Analyzing...' : 'Refresh Matches'}
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {loadingAI ? (
                    [1,2,3,4].map(i => (
                      <Card key={i} className="animate-pulse bg-muted/50 h-64 rounded-3xl border-none"></Card>
                    ))
                  ) : (
                    recommendations.map((suggestion, idx) => {
                      const partner = (activeUser.type === 'brand' ? MOCK_INFLUENCERS : MOCK_BRANDS).find(p => p.id === suggestion.partnerId) || 
                                     (activeUser.type === 'brand' ? MOCK_INFLUENCERS : MOCK_BRANDS)[0];
                      return (
                        <Card key={idx} className="rounded-3xl border-none shadow-sm hover:shadow-md transition-all p-6 bg-white overflow-hidden relative">
                           <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -mr-12 -mt-12"></div>
                           <div className="space-y-6 relative z-10">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                  <Avatar className="h-14 w-14 rounded-xl shadow-lg border-2 border-white">
                                    <AvatarImage className="object-cover" src={(partner as any).logo || (partner as any).avatar} />
                                    <AvatarFallback>{suggestion.partnerName[0]}</AvatarFallback>
                                  </Avatar>
                                  <div>
                                    <h3 className="font-black text-lg leading-none">{suggestion.partnerName}</h3>
                                    <Badge variant="outline" className="mt-2 text-[9px] uppercase border-primary/20 text-primary font-bold">98% Synergy</Badge>
                                  </div>
                                </div>
                              </div>
                              <div className="bg-muted/30 p-4 rounded-2xl text-xs text-muted-foreground italic font-medium">
                                "{suggestion.reasonForMatch}"
                              </div>
                              <div className="flex gap-3">
                                <Button className="flex-1 h-11 rounded-xl font-bold shadow-md shadow-primary/10" onClick={() => handleConnect(suggestion.partnerName)}>
                                  Connect
                                </Button>
                                <Button variant="outline" className="flex-1 h-11 rounded-xl font-bold">Details</Button>
                              </div>
                           </div>
                        </Card>
                      )
                    })
                  )}
                </div>
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="space-y-8 animate-in">
                 {/* Profile Redesign: Clean, Clear, Professional */}
                 <div className="bg-white shadow-sm border border-border/50 rounded-3xl overflow-hidden">
                    <div className="h-64 sm:h-80 relative overflow-hidden group">
                       <img 
                        src={activeUser.bannerUrl || "https://picsum.photos/seed/default/1200/400"} 
                        alt="Profile Banner" 
                        className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
                       />
                       <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                       <Button 
                         variant="secondary" 
                         size="sm" 
                         className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-md border-none rounded-xl font-bold"
                         onClick={() => toast({ title: "Customization", description: "Select a professional banner." })}
                       >
                         <Camera className="w-4 h-4 mr-2" />
                         Update Banner
                       </Button>
                    </div>

                    <div className="relative px-6 pb-8 lg:px-10">
                       <div className="flex flex-col lg:flex-row lg:items-end gap-6">
                          {/* Avatar - Anchor for layout */}
                          <div className="-mt-16 sm:-mt-20 flex-shrink-0 relative z-10">
                             <div className="p-1 bg-white rounded-3xl shadow-xl inline-block">
                                <Avatar className="h-32 w-32 sm:h-40 sm:w-40 rounded-[1.5rem] border-4 border-white shadow-inner">
                                  <AvatarImage className="object-cover" src={(activeUser as any).logo || (activeUser as any).avatar} />
                                  <AvatarFallback className="text-4xl font-black bg-muted">{activeUser.name[0]}</AvatarFallback>
                                </Avatar>
                                <div className="absolute bottom-2 right-2 bg-primary p-1.5 rounded-xl border-4 border-white shadow-lg">
                                   <CheckCircle2 className="w-5 h-5 text-white" />
                                </div>
                             </div>
                          </div>

                          {/* Info Header - Clearly below banner line for visibility */}
                          <div className="flex-1 space-y-4 pb-1">
                             <div className="space-y-1">
                                <div className="flex flex-wrap items-center gap-3">
                                   <h2 className="text-3xl sm:text-4xl font-black text-foreground tracking-tight">{activeUser.name}</h2>
                                   <Badge className="bg-primary text-white border-none py-1 px-3 rounded-lg font-black text-[10px] uppercase tracking-widest">{activeUser.type}</Badge>
                                </div>
                                <div className="flex items-center gap-2 text-muted-foreground font-bold text-sm">
                                   <Globe className="w-4 h-4 text-primary" />
                                   <span>SynergyLink Verified Professional</span>
                                </div>
                             </div>

                             {/* Key Metrics */}
                             <div className="flex flex-wrap items-center gap-6 py-2">
                                <div className="flex items-center gap-3">
                                   <div className="p-2 bg-primary/5 rounded-xl">
                                      <Users className="w-5 h-5 text-primary" />
                                   </div>
                                   <div>
                                      <p className="text-lg font-black leading-none">{activeUser.followers || "1.2M"}</p>
                                      <p className="text-[9px] text-muted-foreground uppercase font-black tracking-tighter">Followers</p>
                                   </div>
                                </div>
                                <div className="flex items-center gap-3">
                                   <div className="p-2 bg-accent/5 rounded-xl">
                                      <TrendingUp className="w-5 h-5 text-accent" />
                                   </div>
                                   <div>
                                      <p className="text-lg font-black leading-none">{activeUser.engagementRate || "8.4%"}</p>
                                      <p className="text-[9px] text-muted-foreground uppercase font-black tracking-tighter">Engagement</p>
                                   </div>
                                </div>
                             </div>
                          </div>

                          {/* Action Buttons - Professional Alignment */}
                          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto pb-2">
                             <Button 
                               onClick={() => handleConnect(activeUser.name)}
                               className="flex-1 lg:flex-none h-12 px-8 rounded-xl bg-primary hover:bg-primary/90 text-white font-black shadow-lg shadow-primary/20 transition-all gap-2"
                             >
                                <Plus className="w-5 h-5" />
                                Connect
                             </Button>
                             <Button 
                               variant="outline" 
                               className="flex-1 lg:flex-none h-12 px-8 rounded-xl border-2 font-black transition-all gap-2"
                             >
                                <Mail className="w-5 h-5" />
                                Contact
                             </Button>
                          </div>
                       </div>
                    </div>
                 </div>

                 <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Identity Sidebar */}
                    <div className="space-y-6">
                       <Card className="border-none shadow-sm rounded-3xl bg-white p-6 relative overflow-hidden group">
                          <div className="absolute top-0 left-0 w-1.5 h-full bg-primary group-hover:w-2 transition-all"></div>
                          <h3 className="text-lg font-black mb-6 flex items-center gap-2">
                             <Heart className="w-5 h-5 text-primary" />
                             Identity & Vision
                          </h3>
                          <div className="space-y-6">
                             <div>
                                <p className="text-[9px] font-black text-primary uppercase tracking-widest mb-3">Core Interests</p>
                                <div className="flex flex-wrap gap-2">
                                   {(activeUser.interests || ['Marketing', 'Strategy']).map((item, idx) => (
                                      <Badge key={idx} variant="secondary" className="bg-primary/5 text-primary border-none py-1.5 px-3 rounded-lg font-bold text-[10px]">
                                         {item}
                                      </Badge>
                                   ))}
                                </div>
                             </div>
                             {activeUser.type === 'influencer' && (
                                <div>
                                   <p className="text-[9px] font-black text-accent uppercase tracking-widest mb-3">Lifestyle & Hobbies</p>
                                   <div className="flex flex-wrap gap-2">
                                      {(activeUser as InfluencerProfile).hobbies?.map((item, idx) => (
                                         <Badge key={idx} variant="outline" className="border-accent/20 text-accent font-bold py-1.5 px-3 rounded-lg bg-accent/5 text-[10px]">
                                            {item}
                                         </Badge>
                                      ))}
                                   </div>
                                </div>
                             )}
                             {activeUser.type === 'brand' && (
                                <div>
                                   <p className="text-[9px] font-black text-accent uppercase tracking-widest mb-3">Brand Values</p>
                                   <div className="flex flex-wrap gap-2">
                                      {(activeUser as BrandProfile).values?.map((item, idx) => (
                                         <Badge key={idx} variant="outline" className="border-accent/20 text-accent font-bold py-1.5 px-3 rounded-lg bg-accent/5 text-[10px]">
                                            {item}
                                         </Badge>
                                      ))}
                                   </div>
                                </div>
                             )}
                          </div>
                       </Card>

                       <Card className="border-none shadow-sm rounded-3xl bg-white p-6">
                          <h3 className="text-lg font-black mb-4">Ecosystem Tier</h3>
                          <div className="space-y-1">
                             {[
                               { label: 'Status', value: 'Active Now', color: 'text-green-500' },
                               { label: 'Level', value: 'Tier 1 Pro', color: 'text-primary' },
                               { label: 'Region', value: 'Global', color: 'text-foreground' }
                             ].map((spec, i) => (
                               <div key={i} className="flex justify-between items-center py-3 border-b border-border last:border-none">
                                  <span className="text-muted-foreground font-bold text-xs">{spec.label}</span>
                                  <span className={cn("font-black text-xs", spec.color)}>{spec.value}</span>
                               </div>
                             ))}
                          </div>
                       </Card>
                    </div>

                    {/* Content Intelligence */}
                    <div className="lg:col-span-2 space-y-6">
                       <Card className="border-none shadow-sm rounded-3xl bg-white overflow-hidden">
                          <Tabs defaultValue="about" className="w-full">
                             <TabsList className="w-full justify-start rounded-none border-b bg-transparent h-14 px-6 gap-8">
                                {['about', 'portfolio', 'insights'].map((tab) => (
                                  <TabsTrigger 
                                    key={tab}
                                    value={tab} 
                                    className="text-xs font-black data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-full transition-all uppercase tracking-widest px-0"
                                  >
                                    {tab}
                                  </TabsTrigger>
                                ))}
                             </TabsList>

                             <TabsContent value="about" className="p-8 lg:p-10 space-y-8 animate-in focus-visible:ring-0">
                                <div className="space-y-4">
                                   <h3 className="text-2xl font-black text-foreground tracking-tight">Professional Bio</h3>
                                   <p className="text-muted-foreground leading-relaxed text-lg font-medium">
                                      {activeUser.description}
                                   </p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                   <div className="p-6 rounded-2xl bg-muted/20 border border-primary/5">
                                      <p className="text-[9px] font-black text-primary uppercase tracking-widest mb-4">
                                        Focus Area
                                      </p>
                                      <div className="flex flex-wrap gap-2">
                                         {(activeUser.type === 'brand' ? (activeUser as BrandProfile).campaignInterests : (activeUser as InfluencerProfile).niche).map((item, idx) => (
                                            <Badge key={idx} variant="secondary" className="bg-white text-primary border-primary/10 font-bold py-2 px-4 shadow-sm rounded-lg">{item}</Badge>
                                         ))}
                                      </div>
                                   </div>
                                   <div className="p-6 rounded-2xl bg-muted/20 border border-primary/5">
                                      <p className="text-[9px] font-black text-primary uppercase tracking-widest mb-4">
                                        Target Audience
                                      </p>
                                      <p className="text-base font-black leading-relaxed text-foreground/80">
                                         {activeUser.type === 'brand' 
                                          ? (activeUser as BrandProfile).targetAudience 
                                          : (activeUser as InfluencerProfile).audienceDemographics}
                                      </p>
                                   </div>
                                </div>
                             </TabsContent>

                             <TabsContent value="portfolio" className="p-8 lg:p-10 animate-in focus-visible:ring-0">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-10 gap-6">
                                   <div className="space-y-1">
                                      <h3 className="text-2xl font-black tracking-tight">Work Showcase</h3>
                                      <p className="text-muted-foreground text-sm font-medium">Proven impact and creative highlights.</p>
                                   </div>
                                   <Button className="rounded-xl h-11 px-6 font-bold text-sm gap-2 shadow-lg shadow-primary/10" onClick={handleUploadWork}>
                                      <Plus className="w-4 h-4" />
                                      Add Work
                                   </Button>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                   {(activeUser.portfolio || []).map((item) => (
                                      <div key={item.id} className="group relative rounded-2xl overflow-hidden shadow-md aspect-video cursor-pointer">
                                         <img 
                                          src={item.imageUrl} 
                                          alt={item.title} 
                                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                         />
                                         <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-6">
                                            <h4 className="text-white font-black text-xl mb-1">{item.title}</h4>
                                            {item.description && <p className="text-white/70 text-[10px] line-clamp-2 mb-4 font-medium">{item.description}</p>}
                                            <Button size="sm" className="w-fit rounded-lg bg-white text-primary hover:bg-white/90 font-bold text-[10px] h-8 px-4">
                                               Case Study
                                            </Button>
                                         </div>
                                      </div>
                                   ))}
                                   {(!activeUser.portfolio || activeUser.portfolio.length === 0) && (
                                      <div className="col-span-2 py-20 text-center bg-muted/10 rounded-3xl border-2 border-dashed border-muted/30">
                                         <ImageIcon className="w-10 h-10 text-muted/50 mx-auto mb-4" />
                                         <h4 className="text-xl font-black mb-2">Build Your Portfolio</h4>
                                         <p className="text-muted-foreground font-medium max-w-xs mx-auto mb-6 text-sm">Showcase your successful campaigns to attract high-tier partners.</p>
                                         <Button variant="outline" className="rounded-xl h-10 px-8 font-bold text-xs" onClick={handleUploadWork}>Add First Project</Button>
                                      </div>
                                   )}
                                </div>
                             </TabsContent>

                             <TabsContent value="insights" className="p-8 lg:p-10 animate-in text-center py-20 focus-visible:ring-0">
                                <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                   <BarChart3 className="w-8 h-8 text-primary" />
                                </div>
                                <h3 className="text-2xl font-black mb-2">Data Analytics</h3>
                                <p className="text-muted-foreground text-base max-w-sm mx-auto leading-relaxed font-medium">
                                   Campaign performance data and audience insights will be available once your first partnership goes live.
                                </p>
                             </TabsContent>
                          </Tabs>
                       </Card>
                    </div>
                 </div>
              </div>
            )}

            {activeTab === 'messages' && (
              <Card className="rounded-3xl overflow-hidden border-none shadow-xl h-[70vh] flex flex-col bg-white animate-in">
                 <div className="p-4 border-b flex items-center justify-between bg-white/50 backdrop-blur-md">
                    <div className="flex items-center gap-3">
                       <Avatar className="h-10 w-10 rounded-xl">
                          <AvatarImage src="https://picsum.photos/seed/chat/100/100" />
                          <AvatarFallback>AR</AvatarFallback>
                       </Avatar>
                       <div>
                          <p className="font-bold text-sm">Alex Rivers</p>
                          <div className="flex items-center gap-1.5">
                             <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                             <span className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Online</span>
                          </div>
                       </div>
                    </div>
                    <Button variant="ghost" size="icon" className="rounded-xl"><Plus className="w-5 h-5" /></Button>
                 </div>
                 
                 <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-muted/10">
                    {MOCK_MESSAGES.map((msg) => (
                      <div key={msg.id} className={cn("flex", msg.senderId === activeUser.id ? 'justify-end' : 'justify-start')}>
                        <div className={cn(
                          "max-w-[75%] rounded-2xl p-4 text-sm shadow-sm",
                          msg.senderId === activeUser.id 
                            ? 'bg-primary text-white rounded-tr-none' 
                            : 'bg-white rounded-tl-none border border-border/50'
                        )}>
                          <p className="font-medium leading-relaxed">{msg.content}</p>
                          <p className={cn(
                            "text-[8px] font-bold uppercase mt-2 opacity-70",
                            msg.senderId === activeUser.id ? 'text-right' : 'text-left'
                          )}>
                            {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      </div>
                    ))}
                 </div>

                 <div className="p-4 border-t bg-white">
                    <div className="flex gap-2 items-center bg-muted/30 p-2 rounded-xl">
                       <input 
                        className="flex-1 bg-transparent border-none focus:outline-none text-sm px-3" 
                        placeholder="Type a message..."
                       />
                       <Button size="icon" className="rounded-lg bg-primary w-10 h-10 shadow-lg shadow-primary/20">
                          <Sparkles className="w-4 h-4 text-white" />
                       </Button>
                    </div>
                 </div>
              </Card>
            )}

          </div>
        </div>
      </main>

      {/* Mobile Nav */}
      <nav className="md:hidden sticky bottom-0 bg-white border-t flex justify-around items-center p-3 z-50">
        {[
          { id: 'dashboard', icon: LayoutDashboard },
          { id: 'discover', icon: MousePointer2 },
          { id: 'matching', icon: Sparkles },
          { id: 'messages', icon: MessageSquare },
          { id: 'profile', icon: UserCircle },
        ].map((item) => (
          <Button
            key={item.id}
            variant="ghost"
            size="icon"
            className={cn(
              "rounded-xl transition-all",
              activeTab === item.id ? 'text-primary bg-primary/10' : 'text-muted-foreground'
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
