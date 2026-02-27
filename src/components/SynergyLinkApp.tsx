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
  MousePointer2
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
      {/* Dynamic Glass Navigation */}
      <header className="sticky top-0 z-50 glass-card border-b px-4 py-3 sm:px-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-primary rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-xl shadow-primary/30 transform hover:rotate-6 transition-transform cursor-pointer">
            <Zap className="fill-white" />
          </div>
          <span className="font-bold text-2xl text-foreground tracking-tight hidden sm:block">SynergyLink</span>
        </div>

        <div className="flex items-center gap-4 sm:gap-6">
          <div className="hidden lg:flex bg-muted/50 rounded-2xl px-4 py-2 items-center gap-2 border border-border/50 focus-within:ring-2 ring-primary/20 transition-all">
            <Search className="w-4 h-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search ecosystem..." 
              className="bg-transparent border-none focus:outline-none text-sm w-48"
            />
          </div>
          
          <Button variant="ghost" size="icon" className="relative hover:bg-primary/5">
            <Bell className="w-5 h-5 text-muted-foreground" />
            <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-accent rounded-full border-2 border-background animate-pulse"></span>
          </Button>

          <div className="h-8 w-[1px] bg-border mx-2 hidden sm:block"></div>

          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold group-hover:text-primary transition-colors">{activeUser.name}</p>
              <Badge variant="outline" className="text-[10px] uppercase h-5 font-bold tracking-wider">{activeUser.type}</Badge>
            </div>
            <Avatar className="h-10 w-10 border-2 border-primary/20 ring-4 ring-transparent group-hover:ring-primary/10 transition-all">
              <AvatarImage src={activeUser.type === 'brand' ? (activeUser as BrandProfile).logo : (activeUser as InfluencerProfile).avatar} />
              <AvatarFallback>{activeUser.name[0]}</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col md:flex-row max-w-[1600px] mx-auto w-full p-4 sm:p-6 lg:p-8 gap-8">
        {/* Sidebar Navigation */}
        <aside className="w-full md:w-72 flex flex-col gap-4">
          <nav className="flex flex-row md:flex-col overflow-x-auto md:overflow-visible gap-3 p-1">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
              { id: 'discover', label: 'Discover', icon: MousePointer2 },
              { id: 'matching', label: 'AI Matchmaking', icon: Sparkles },
              { id: 'messages', label: 'Collaborations', icon: MessageSquare },
              { id: 'profile', label: 'My Profile', icon: UserCircle },
            ].map((item) => (
              <Button
                key={item.id}
                variant={activeTab === item.id ? 'default' : 'ghost'}
                className={cn(
                  "justify-start gap-4 h-14 px-5 rounded-2xl transition-all duration-300",
                  activeTab === item.id 
                    ? 'shadow-xl shadow-primary/20 scale-[1.02]' 
                    : 'hover:bg-primary/5 hover:translate-x-1'
                )}
                onClick={() => setActiveTab(item.id)}
              >
                <item.icon className={cn("w-5 h-5", activeTab === item.id ? 'text-white' : 'text-primary')} />
                <span className="font-bold whitespace-nowrap">{item.label}</span>
              </Button>
            ))}
          </nav>
          
          <div className="mt-auto pt-8 border-t border-border hidden md:flex flex-col gap-6">
             <Card className="glass-card border-none overflow-hidden relative group">
               <CardContent className="p-6 flex flex-col gap-4 relative z-10">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-black text-primary uppercase tracking-widest">Workspace</p>
                    <ShieldCheck className="w-4 h-4 text-primary" />
                  </div>
                  <h4 className="font-bold text-sm">Pro Membership</h4>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full bg-white/50 border-primary/20 hover:bg-primary/10 rounded-xl h-10 font-bold"
                    onClick={toggleUserRole}
                  >
                    Switch to {activeUser.type === 'brand' ? 'Creator' : 'Partner'}
                  </Button>
               </CardContent>
               <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-500"></div>
             </Card>
             <Button variant="ghost" className="justify-start gap-4 text-muted-foreground hover:bg-destructive/5 hover:text-destructive rounded-2xl h-12">
                <LogOut className="w-5 h-5" />
                <span className="font-bold">Sign Out</span>
             </Button>
          </div>
        </aside>

        {/* Dynamic Content Surface */}
        <div className="flex-1 min-w-0">
          <div className="animate-fade-up space-y-8">
            
            {activeTab === 'dashboard' && (
              <div className="space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div>
                    <h1 className="text-4xl font-black tracking-tight text-foreground">Welcome back, {activeUser.name.split(' ')[0]}</h1>
                    <p className="text-muted-foreground text-lg font-medium">Your ecosystem performance is trending up this week.</p>
                  </div>
                  <Button size="lg" className="rounded-2xl h-14 px-8 font-bold shadow-2xl shadow-primary/30 hover:scale-105 transition-transform">
                    <Plus className="w-5 h-5 mr-2" />
                    Launch Campaign
                  </Button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    { label: 'Live Partnerships', value: '14', trend: '+3', icon: Users, color: 'text-primary' },
                    { label: 'Total Reach', value: '2.4M', trend: '+12%', icon: TrendingUp, color: 'text-accent' },
                    { label: 'Global ROI', value: '4.8x', trend: 'Optimized', icon: Zap, color: 'text-orange-500' }
                  ].map((stat, i) => (
                    <Card key={i} className="border-none shadow-sm hover:shadow-xl transition-all duration-300 rounded-3xl group">
                      <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                          <CardDescription className="font-bold uppercase text-[10px] tracking-widest">{stat.label}</CardDescription>
                          <stat.icon className={cn("w-5 h-5", stat.color)} />
                        </div>
                        <CardTitle className="text-4xl font-black mt-2">{stat.value}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <Badge variant="secondary" className="bg-primary/5 text-primary font-bold">{stat.trend}</Badge>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                  <Card className="rounded-[2.5rem] border-none shadow-sm p-2 bg-white">
                    <CardHeader className="p-6">
                      <CardTitle className="text-xl font-bold">Engagement Velocity</CardTitle>
                      <CardDescription>Real-time interactions across your network.</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[300px] p-4">
                      <PartnershipChart partnerships={MOCK_PARTNERSHIPS} />
                    </CardContent>
                  </Card>

                  <Card className="rounded-[2.5rem] border-none shadow-sm bg-white overflow-hidden">
                    <CardHeader className="flex flex-row items-center justify-between p-6">
                      <div>
                        <CardTitle className="text-xl font-bold">Active Connections</CardTitle>
                        <CardDescription>Review and manage your current collaborations.</CardDescription>
                      </div>
                      <Button variant="ghost" size="sm" className="text-primary font-bold hover:bg-primary/5">Analyze All</Button>
                    </CardHeader>
                    <CardContent className="p-0">
                      <div className="space-y-1 px-4 pb-6">
                        {MOCK_PARTNERSHIPS.map((p) => (
                          <div key={p.id} className="flex items-center justify-between p-4 rounded-3xl hover:bg-muted/50 transition-all group cursor-pointer border border-transparent hover:border-primary/10">
                            <div className="flex items-center gap-4">
                              <Avatar className="h-12 w-12 rounded-2xl ring-4 ring-muted group-hover:ring-primary/20 transition-all">
                                <AvatarImage src={`https://picsum.photos/seed/${p.id}/100/100`} />
                                <AvatarFallback>{activeUser.type === 'brand' ? p.influencerName[0] : p.brandName[0]}</AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-bold text-base">{activeUser.type === 'brand' ? p.influencerName : p.brandName}</p>
                                <p className="text-xs text-muted-foreground font-medium">{p.campaignName}</p>
                              </div>
                            </div>
                            <div className="text-right flex flex-col items-end gap-2">
                              <Badge 
                                className={cn(
                                  "capitalize px-3 py-1 font-bold border-none",
                                  p.status === 'active' ? 'bg-primary/10 text-primary' : 
                                  p.status === 'pending' ? 'bg-amber-500/10 text-amber-600' : 'bg-muted text-muted-foreground'
                                )}
                              >
                                {p.status}
                              </Badge>
                              <p className="text-[10px] text-muted-foreground font-bold tracking-tighter">SINCE {new Date(p.startDate).toLocaleDateString()}</p>
                            </div>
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
                <div className="space-y-2">
                  <h1 className="text-4xl font-black tracking-tight">Ecosystem Discovery</h1>
                  <p className="text-muted-foreground text-lg">Filter through high-performance creators and premium brands.</p>
                </div>

                <div className="flex flex-wrap gap-4 items-center p-6 bg-white rounded-[2rem] shadow-sm border border-border/50">
                  <div className="flex-1 min-w-[280px] flex items-center gap-4 bg-muted/30 px-5 py-3 rounded-2xl border border-transparent focus-within:border-primary/30 transition-all group">
                    <Search className="w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                    <input 
                      className="bg-transparent border-none focus:outline-none w-full text-base font-medium" 
                      placeholder={`Find your next ${activeUser.type === 'brand' ? 'Creator' : 'Partner'}...`}
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <div className="flex gap-3">
                    <Button variant="outline" className="rounded-2xl h-12 font-bold px-6">Industry</Button>
                    <Button variant="outline" className="rounded-2xl h-12 font-bold px-6">Location</Button>
                    <Button variant="default" className="rounded-2xl h-12 font-bold px-8 shadow-lg shadow-primary/20">Apply Filters</Button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
                  {(activeUser.type === 'brand' ? MOCK_INFLUENCERS : MOCK_BRANDS).map((profile, i) => (
                    <Card key={profile.id} className="overflow-hidden border-none shadow-sm hover:shadow-2xl transition-all duration-500 group cursor-pointer rounded-[2rem] bg-white hover-lift">
                      <div className="h-32 hero-gradient opacity-90 relative overflow-hidden">
                        <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white/20 rounded-full blur-2xl"></div>
                      </div>
                      <CardContent className="p-6 pt-0 relative">
                        <div className="absolute -top-12 left-6">
                          <Avatar className="h-24 w-24 border-8 border-white shadow-2xl rounded-3xl group-hover:scale-110 transition-transform">
                            <AvatarImage className="object-cover" src={(profile as any).logo || (profile as any).avatar} />
                            <AvatarFallback className="text-2xl font-black">{profile.name[0]}</AvatarFallback>
                          </Avatar>
                        </div>
                        <div className="mt-16 space-y-4">
                          <div className="flex items-center justify-between">
                            <h3 className="text-xl font-black group-hover:text-primary transition-colors">{profile.name}</h3>
                            <CheckCircle2 className="w-5 h-5 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                          <p className="text-sm text-muted-foreground line-clamp-2 font-medium leading-relaxed">{profile.description}</p>
                          <div className="flex flex-wrap gap-2 pt-2">
                            {(profile.type === 'brand' ? (profile as BrandProfile).campaignInterests : (profile as InfluencerProfile).niche).slice(0, 3).map((tag, idx) => (
                              <Badge key={idx} variant="secondary" className="bg-primary/5 text-primary text-[10px] font-bold px-3 py-1 border-none">{tag}</Badge>
                            ))}
                          </div>
                          <Button className="w-full mt-4 h-12 rounded-2xl font-bold bg-muted text-foreground hover:bg-primary hover:text-white transition-all shadow-none hover:shadow-xl hover:shadow-primary/30">
                            Professional Profile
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
                <div className="p-10 rounded-[3rem] hero-gradient text-white relative overflow-hidden shadow-2xl animate-in">
                  <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-white/20 rounded-xl backdrop-blur-md">
                          <Sparkles className="w-6 h-6 text-white animate-pulse" />
                        </div>
                        <span className="text-xs font-black uppercase tracking-[0.3em] text-white/90">Predictive Matching Engine</span>
                      </div>
                      <h1 className="text-5xl font-black tracking-tight leading-none">Synergy Optimization</h1>
                      <p className="text-white/80 max-w-lg text-lg font-medium leading-relaxed">Our neural network analyzed 10k+ data points from your profile to identify partners with maximum conversion potential.</p>
                    </div>
                    <Button 
                      onClick={runAIRecommendation} 
                      disabled={loadingAI}
                      className="bg-white text-primary hover:bg-white/90 font-black px-12 py-8 rounded-[2rem] h-auto shadow-2xl text-xl hover:scale-105 transition-all disabled:opacity-50"
                    >
                      {loadingAI ? 'Analyzing...' : 'Refresh Algorithm'}
                    </Button>
                  </div>
                  {/* Decorative Elements */}
                  <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-float"></div>
                  <div className="absolute top-0 left-1/4 w-48 h-48 bg-accent/30 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {loadingAI ? (
                    [1,2,3,4].map(i => (
                      <Card key={i} className="animate-pulse bg-muted h-72 rounded-[2.5rem] border-none"></Card>
                    ))
                  ) : (
                    recommendations.map((suggestion, idx) => {
                      const partner = (activeUser.type === 'brand' ? MOCK_INFLUENCERS : MOCK_BRANDS).find(p => p.id === suggestion.partnerId) || 
                                     (activeUser.type === 'brand' ? MOCK_INFLUENCERS : MOCK_BRANDS)[0];
                      return (
                        <Card key={idx} className="rounded-[2.5rem] border-none shadow-sm hover:shadow-2xl transition-all duration-500 group overflow-hidden bg-white hover-lift">
                           <CardContent className="p-0 flex h-full">
                              <div className="w-3 hero-gradient group-hover:w-6 transition-all duration-500"></div>
                              <div className="p-8 flex flex-col justify-between flex-1">
                                <div className="space-y-6">
                                  <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-5">
                                      <Avatar className="h-16 w-16 rounded-3xl ring-4 ring-primary/5 shadow-xl group-hover:scale-110 transition-transform">
                                        <AvatarImage className="object-cover" src={(partner as any).logo || (partner as any).avatar} />
                                        <AvatarFallback>{suggestion.partnerName[0]}</AvatarFallback>
                                      </Avatar>
                                      <div>
                                        <h3 className="text-2xl font-black">{suggestion.partnerName}</h3>
                                        <div className="flex items-center gap-2 mt-1">
                                          <TrendingUp className="w-3 h-3 text-primary" />
                                          <span className="text-xs font-bold text-primary uppercase tracking-widest">98% Synergy Match</span>
                                        </div>
                                      </div>
                                    </div>
                                    <Badge className="bg-primary text-white border-none px-4 py-1.5 rounded-xl font-bold">Top Match</Badge>
                                  </div>
                                  <div className="bg-muted/30 p-6 rounded-[2rem] border border-border/50 group-hover:bg-primary/5 transition-colors">
                                    <p className="text-base text-muted-foreground leading-relaxed font-medium">
                                      "{suggestion.reasonForMatch}"
                                    </p>
                                  </div>
                                </div>
                                <div className="flex gap-4 mt-8">
                                  <Button 
                                    className="flex-1 h-14 rounded-2xl shadow-xl shadow-primary/20 font-black text-lg"
                                    onClick={() => handleConnect(suggestion.partnerName)}
                                  >
                                    Initiate Collab
                                  </Button>
                                  <Button variant="outline" className="flex-1 h-14 rounded-2xl border-2 font-black text-lg hover:bg-muted transition-all">
                                    View Intel
                                  </Button>
                                </div>
                              </div>
                           </CardContent>
                        </Card>
                      )
                    })
                  )}
                </div>
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="space-y-8 pb-12 animate-in">
                 {/* Modern Profile Architecture */}
                 <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-white relative">
                    <div className="h-80 relative group overflow-hidden">
                       <img 
                        src={activeUser.bannerUrl || "https://picsum.photos/seed/default/1200/400"} 
                        alt="Profile Banner" 
                        className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110"
                       />
                       <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                       <div className="absolute bottom-8 right-8 flex gap-3">
                          <Button 
                            variant="secondary" 
                            size="lg" 
                            className="bg-white/10 backdrop-blur-xl border-white/20 text-white hover:bg-white/30 rounded-2xl font-bold h-12 shadow-2xl"
                            onClick={() => toast({ title: "Customization", description: "Select a professional workspace cover." })}
                          >
                            <Camera className="w-5 h-5 mr-2" />
                            Edit Cover
                          </Button>
                       </div>
                    </div>

                    <div className="px-8 pb-12 lg:px-12">
                       {/* Profile Header Core */}
                       <div className="flex flex-col lg:flex-row gap-8 lg:items-end -mt-24 lg:-mt-28 relative z-20">
                          <div className="flex-shrink-0">
                            <div className="p-2 bg-white rounded-[3rem] shadow-2xl group cursor-pointer inline-block">
                              <Avatar className="h-44 w-44 lg:h-52 lg:w-52 rounded-[2.8rem] border-[10px] border-white shadow-inner group-hover:scale-[1.02] transition-transform duration-500">
                                <AvatarImage className="object-cover" src={(activeUser as any).logo || (activeUser as any).avatar} />
                                <AvatarFallback className="rounded-[2.8rem] text-5xl font-black bg-muted">{activeUser.name[0]}</AvatarFallback>
                              </Avatar>
                              <div className="absolute bottom-4 right-4 bg-primary p-2.5 rounded-2xl border-[6px] border-white shadow-xl animate-bounce">
                                 <CheckCircle2 className="w-7 h-7 text-white" />
                              </div>
                            </div>
                          </div>

                          <div className="flex-1 space-y-6 pt-4">
                             <div className="space-y-2">
                                <div className="flex flex-wrap items-center gap-4">
                                   <h2 className="text-4xl lg:text-5xl font-black text-foreground">{activeUser.name}</h2>
                                   <Badge className="bg-primary/90 text-white border-none py-1.5 px-4 h-fit rounded-xl font-black text-xs uppercase tracking-widest">{activeUser.type}</Badge>
                                </div>
                                <p className="text-xl text-muted-foreground font-bold flex items-center gap-2">
                                   <Globe className="w-5 h-5 text-primary" />
                                   Verified SynergyLink Executive
                                </p>
                             </div>

                             <div className="flex flex-wrap items-center gap-10 py-2">
                                <div className="flex items-center gap-4 group">
                                   <div className="p-3 bg-primary/10 rounded-2xl group-hover:bg-primary/20 transition-colors">
                                      <Users className="w-6 h-6 text-primary" />
                                   </div>
                                   <div>
                                      <p className="text-2xl font-black leading-none">{activeUser.followers || "1.2M"}</p>
                                      <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] font-black mt-2">Global Audience</p>
                                   </div>
                                </div>
                                <div className="flex items-center gap-4 group">
                                   <div className="p-3 bg-accent/10 rounded-2xl group-hover:bg-accent/20 transition-colors">
                                      <TrendingUp className="w-6 h-6 text-accent" />
                                   </div>
                                   <div>
                                      <p className="text-2xl font-black leading-none">{activeUser.engagementRate || "8.4%"}</p>
                                      <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] font-black mt-2">Avg. Engagement</p>
                                   </div>
                                </div>
                             </div>
                          </div>

                          <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto pb-4">
                             <Button 
                               onClick={() => handleConnect(activeUser.name)}
                               className="flex-1 lg:flex-none h-16 px-10 rounded-2xl bg-primary hover:bg-primary/90 text-white font-black text-xl shadow-2xl shadow-primary/30 hover:scale-105 transition-all gap-3"
                             >
                                <Plus className="w-6 h-6" />
                                Partner Up
                             </Button>
                             <Button 
                               variant="outline" 
                               className="flex-1 lg:flex-none h-16 px-10 rounded-2xl border-2 border-primary/20 font-black text-xl hover:bg-muted transition-all gap-3"
                             >
                                <MessageSquare className="w-6 h-6" />
                                Contact
                             </Button>
                          </div>
                       </div>
                    </div>
                 </Card>

                 <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Professional Dossier */}
                    <div className="space-y-8">
                       <Card className="border-none shadow-sm rounded-[2.5rem] bg-white p-8 group overflow-hidden relative">
                          <div className="absolute top-0 left-0 w-2 bg-primary h-full group-hover:w-4 transition-all"></div>
                          <h3 className="text-2xl font-black mb-8 flex items-center gap-3">
                             <Heart className="w-7 h-7 text-primary" />
                             Identity & Focus
                          </h3>
                          <div className="space-y-8">
                             <div>
                                <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-4">Core Interests</p>
                                <div className="flex flex-wrap gap-2">
                                   {(activeUser.interests || ['Marketing', 'Technology']).map((item, idx) => (
                                      <Badge key={idx} variant="secondary" className="bg-primary/5 text-primary border-primary/10 py-2 px-4 rounded-xl font-bold">
                                         {item}
                                      </Badge>
                                   ))}
                                </div>
                             </div>
                             {activeUser.type === 'influencer' && (
                                <div>
                                   <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-4">Lifestyle & Hobbies</p>
                                   <div className="flex flex-wrap gap-2">
                                      {(activeUser as InfluencerProfile).hobbies?.map((item, idx) => (
                                         <Badge key={idx} variant="outline" className="border-accent/30 text-accent font-bold py-2 px-4 rounded-xl bg-accent/5">
                                            {item}
                                         </Badge>
                                      ))}
                                   </div>
                                </div>
                             )}
                             {activeUser.type === 'brand' && (
                                <div>
                                   <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-4">Organizational Values</p>
                                   <div className="flex flex-wrap gap-2">
                                      {(activeUser as BrandProfile).values?.map((item, idx) => (
                                         <Badge key={idx} variant="outline" className="border-accent/30 text-accent font-bold py-2 px-4 rounded-xl bg-accent/5">
                                            {item}
                                         </Badge>
                                      ))}
                                   </div>
                                </div>
                             )}
                          </div>
                       </Card>

                       <Card className="border-none shadow-sm rounded-[2.5rem] bg-white p-8">
                          <h3 className="text-2xl font-black mb-8">Network Specs</h3>
                          <div className="space-y-2">
                             {[
                               { label: 'Availability', value: 'Open for Collabs', color: 'text-green-500' },
                               { label: 'Member Level', value: 'Elite Tier', color: 'text-primary' },
                               { label: 'Primary Base', value: 'Global Reach', color: 'text-foreground' }
                             ].map((spec, i) => (
                               <div key={i} className="flex justify-between items-center py-4 border-b border-border last:border-none">
                                  <span className="text-muted-foreground font-bold text-sm">{spec.label}</span>
                                  <span className={cn("font-black text-sm", spec.color)}>{spec.value}</span>
                               </div>
                             ))}
                          </div>
                       </Card>
                    </div>

                    {/* Main Content Intelligence */}
                    <div className="lg:col-span-2 space-y-8">
                       <Card className="border-none shadow-sm rounded-[3rem] bg-white overflow-hidden">
                          <Tabs defaultValue="about" className="w-full">
                             <TabsList className="w-full justify-start rounded-none border-b bg-transparent h-20 px-8 gap-12">
                                {['about', 'portfolio', 'analytics'].map((tab) => (
                                  <TabsTrigger 
                                    key={tab}
                                    value={tab} 
                                    className="text-lg font-black data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary data-[state=active]:border-b-4 data-[state=active]:border-primary rounded-none h-full transition-all uppercase tracking-widest px-0"
                                  >
                                    {tab}
                                  </TabsTrigger>
                                ))}
                             </TabsList>

                             <TabsContent value="about" className="p-10 lg:p-14 space-y-12 animate-in focus-visible:ring-0">
                                <div className="space-y-6">
                                   <h3 className="text-3xl font-black text-foreground tracking-tight">Executive Biography</h3>
                                   <p className="text-muted-foreground leading-relaxed text-2xl font-medium">
                                      {activeUser.description}
                                   </p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                   <div className="p-8 rounded-[2.5rem] bg-muted/20 border-2 border-primary/5 hover:border-primary/20 transition-all">
                                      <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-6">
                                        {activeUser.type === 'brand' ? 'Strategic Focus' : 'Creative Expertise'}
                                      </p>
                                      <div className="flex flex-wrap gap-2">
                                         {(activeUser.type === 'brand' ? (activeUser as BrandProfile).campaignInterests : (activeUser as InfluencerProfile).niche).map((item, idx) => (
                                            <Badge key={idx} variant="secondary" className="bg-white text-primary border-primary/10 font-black py-2.5 px-5 shadow-sm rounded-xl hover:scale-105 transition-transform">{item}</Badge>
                                         ))}
                                      </div>
                                   </div>
                                   <div className="p-8 rounded-[2.5rem] bg-muted/20 border-2 border-primary/5 hover:border-primary/20 transition-all">
                                      <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-6">
                                        {activeUser.type === 'brand' ? 'Target Demographics' : 'Audience Platform'}
                                      </p>
                                      <p className="text-xl font-black leading-relaxed text-foreground/80">
                                         {activeUser.type === 'brand' 
                                          ? (activeUser as BrandProfile).targetAudience 
                                          : (activeUser as InfluencerProfile).socialMediaPlatforms.join(' • ')}
                                      </p>
                                   </div>
                                </div>
                             </TabsContent>

                             <TabsContent value="portfolio" className="p-10 lg:p-14 animate-in focus-visible:ring-0">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-12 gap-8">
                                   <div className="space-y-2">
                                      <h3 className="text-4xl font-black tracking-tight">Success Gallery</h3>
                                      <p className="text-muted-foreground text-xl font-medium">Quantifiable results from previous elite partnerships.</p>
                                   </div>
                                   <Button className="rounded-[1.5rem] h-16 px-10 font-black text-lg gap-3 shadow-2xl shadow-primary/20 hover:scale-105 transition-all" onClick={handleUploadWork}>
                                      <Plus className="w-6 h-6" />
                                      New Project
                                   </Button>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                   {(activeUser.portfolio || []).map((item) => (
                                      <div key={item.id} className="group relative rounded-[2.5rem] overflow-hidden shadow-xl aspect-video cursor-pointer">
                                         <img 
                                          src={item.imageUrl} 
                                          alt={item.title} 
                                          className="w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
                                         />
                                         <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-10">
                                            <h4 className="text-white font-black text-3xl mb-3 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{item.title}</h4>
                                            {item.description && <p className="text-white/80 text-base line-clamp-2 mb-8 font-medium">{item.description}</p>}
                                            <Button size="lg" className="w-fit rounded-2xl bg-white text-primary hover:bg-white/90 font-black shadow-2xl">
                                               Case Study
                                               <ExternalLink className="w-4 h-4 ml-2" />
                                            </Button>
                                         </div>
                                      </div>
                                   ))}
                                   {(!activeUser.portfolio || activeUser.portfolio.length === 0) && (
                                      <div className="col-span-2 py-32 text-center bg-muted/10 rounded-[3rem] border-4 border-dashed border-muted/30 hover:border-primary/20 transition-colors">
                                         <div className="w-24 h-24 bg-white shadow-2xl rounded-3xl flex items-center justify-center mx-auto mb-8">
                                            <ImageIcon className="w-12 h-12 text-primary" />
                                         </div>
                                         <h4 className="text-3xl font-black mb-4">Build Your Legacy</h4>
                                         <p className="text-muted-foreground font-medium max-w-sm mx-auto mb-10 text-lg">Your portfolio represents your market value. Start showcasing your impact now.</p>
                                         <Button variant="outline" className="rounded-2xl h-16 px-12 border-2 font-black text-xl hover:bg-muted transition-all" onClick={handleUploadWork}>Add Milestone</Button>
                                      </div>
                                   )}
                                </div>
                             </TabsContent>

                             <TabsContent value="analytics" className="p-10 lg:p-14 animate-in text-center py-32 focus-visible:ring-0">
                                <div className="w-24 h-24 bg-primary/5 rounded-[2rem] flex items-center justify-center mx-auto mb-8 animate-pulse">
                                   <BarChart3 className="w-12 h-12 text-primary" />
                                </div>
                                <h3 className="text-4xl font-black mb-4">Insight Protocol</h3>
                                <p className="text-muted-foreground text-xl max-w-md mx-auto leading-relaxed font-medium">
                                   Detailed engagement heatmaps and conversion metrics will be accessible once your first verified campaign concludes.
                                </p>
                             </TabsContent>
                          </Tabs>
                       </Card>
                    </div>
                 </div>
              </div>
            )}

            {activeTab === 'messages' && (
              <Card className="rounded-[2.5rem] overflow-hidden border-none shadow-2xl h-[75vh] flex flex-col bg-white animate-in">
                 <div className="p-6 border-b flex items-center justify-between glass-card">
                    <div className="flex items-center gap-4">
                       <Avatar className="h-12 w-12 rounded-2xl ring-4 ring-primary/10">
                          <AvatarImage className="object-cover" src="https://picsum.photos/seed/chat/100/100" />
                          <AvatarFallback>AR</AvatarFallback>
                       </Avatar>
                       <div>
                          <p className="font-black text-lg">Alex Rivers</p>
                          <div className="flex items-center gap-2">
                             <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></span>
                             <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Active Now</span>
                          </div>
                       </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="icon" className="rounded-xl hover:bg-primary/5"><Users className="w-5 h-5" /></Button>
                      <Button variant="ghost" size="icon" className="rounded-xl hover:bg-primary/5"><Plus className="w-5 h-5" /></Button>
                    </div>
                 </div>
                 
                 <div className="flex-1 overflow-y-auto p-8 space-y-8 sidebar-gradient">
                    {MOCK_MESSAGES.map((msg) => (
                      <div key={msg.id} className={cn("flex group", msg.senderId === activeUser.id ? 'justify-end' : 'justify-start')}>
                        <div className={cn(
                          "max-w-[70%] rounded-3xl p-5 shadow-xl transition-all hover:scale-[1.01]",
                          msg.senderId === activeUser.id 
                            ? 'bg-primary text-white rounded-tr-none shadow-primary/20' 
                            : 'bg-white rounded-tl-none border border-border/50'
                        )}>
                          <p className="text-base font-medium leading-relaxed">{msg.content}</p>
                          <div className={cn(
                            "flex items-center gap-2 mt-4 opacity-70",
                            msg.senderId === activeUser.id ? 'justify-end' : 'justify-start'
                          )}>
                            <p className="text-[10px] font-black uppercase tracking-tighter">
                              {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </p>
                            {msg.senderId === activeUser.id && <CheckCircle2 className="w-3 h-3" />}
                          </div>
                        </div>
                      </div>
                    ))}
                 </div>

                 <div className="p-6 border-t bg-muted/20">
                    <div className="flex gap-3 items-center bg-white p-3 rounded-[1.5rem] shadow-2xl border border-primary/10 focus-within:ring-2 ring-primary/20 transition-all">
                       <Button variant="ghost" size="icon" className="text-primary rounded-xl hover:bg-primary/5">+</Button>
                       <input 
                        className="flex-1 bg-transparent border-none focus:outline-none text-base font-medium px-2" 
                        placeholder="Negotiate terms..."
                       />
                       <Button size="icon" className="rounded-xl bg-primary w-12 h-12 shadow-xl shadow-primary/30 hover:scale-110 transition-transform">
                          <Sparkles className="w-5 h-5 text-white" />
                       </Button>
                    </div>
                 </div>
              </Card>
            )}

          </div>
        </div>
      </main>

      {/* Modern Mobile Bottom Navigation */}
      <nav className="md:hidden sticky bottom-0 glass-card border-t flex justify-around items-center p-3 z-50 rounded-t-[2.5rem] shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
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
              "rounded-2xl w-12 h-12 transition-all duration-300",
              activeTab === item.id ? 'text-primary bg-primary/10 scale-110' : 'text-muted-foreground'
            )}
            onClick={() => setActiveTab(item.id)}
          >
            <item.icon className="w-6 h-6" />
          </Button>
        ))}
      </nav>
    </div>
  );
}
