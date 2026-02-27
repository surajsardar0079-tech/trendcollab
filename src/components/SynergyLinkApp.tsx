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
  CheckCircle2
} from "lucide-react";
import { MOCK_BRANDS, MOCK_INFLUENCERS, MOCK_PARTNERSHIPS, MOCK_MESSAGES } from '@/lib/mock-data';
import { UserProfile, Partnership, Message, BrandProfile, InfluencerProfile, PortfolioItem } from '@/lib/types';
import { PartnershipChart } from './dashboard/PartnershipChart';
import { aiOpportunityMatching } from '@/ai/flows/ai-opportunity-matching';
import { useToast } from '@/hooks/use-toast';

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
      title: "Switched Role",
      description: `Now viewing as ${newUser.type === 'influencer' ? 'Influencer' : 'Brand'}`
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
        title: "AI Error",
        description: "Could not generate recommendations at this time."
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
      title: "Portfolio Upload",
      description: "Portfolio updated successfully."
    });
  };

  const handleConnect = () => {
    toast({
      title: "Connection Requested",
      description: `A connection request has been sent to ${activeUser.name}.`
    });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 glass-morphism border-b px-4 py-3 sm:px-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary/20">
            S
          </div>
          <span className="font-headline font-bold text-2xl text-primary tracking-tight hidden sm:block">SynergyLink</span>
        </div>

        <div className="flex items-center gap-4 sm:gap-6">
          <div className="hidden md:flex bg-muted rounded-full px-4 py-1.5 items-center gap-2 border">
            <Search className="w-4 h-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Quick search..." 
              className="bg-transparent border-none focus:outline-none text-sm w-40"
            />
          </div>
          
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full border-2 border-white"></span>
          </Button>

          <div className="h-8 w-[1px] bg-border mx-2 hidden sm:block"></div>

          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold">{activeUser.name}</p>
              <p className="text-xs text-muted-foreground capitalize">{activeUser.type}</p>
            </div>
            <Avatar className="h-10 w-10 border-2 border-primary/20">
              <AvatarImage src={activeUser.type === 'brand' ? (activeUser as BrandProfile).logo : (activeUser as InfluencerProfile).avatar} />
              <AvatarFallback>{activeUser.name[0]}</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col md:flex-row max-w-7xl mx-auto w-full p-4 gap-6">
        {/* Sidebar Navigation */}
        <aside className="w-full md:w-64 flex flex-col gap-2">
          <nav className="flex flex-row md:flex-col overflow-x-auto md:overflow-visible gap-2 p-1 md:p-0">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
              { id: 'discover', label: 'Discover', icon: Search },
              { id: 'matching', label: 'AI Matching', icon: Sparkles },
              { id: 'messages', label: 'Messages', icon: MessageSquare },
              { id: 'profile', label: 'Profile', icon: UserCircle },
            ].map((item) => (
              <Button
                key={item.id}
                variant={activeTab === item.id ? 'default' : 'ghost'}
                className={`justify-start gap-3 h-11 px-4 rounded-xl transition-all duration-200 ${
                  activeTab === item.id 
                    ? 'shadow-md shadow-primary/10' 
                    : 'hover:bg-primary/5 hover:text-primary'
                }`}
                onClick={() => setActiveTab(item.id)}
              >
                <item.icon className={`w-5 h-5 ${activeTab === item.id ? 'text-white' : 'text-primary'}`} />
                <span className="font-medium whitespace-nowrap">{item.label}</span>
              </Button>
            ))}
          </nav>
          
          <div className="mt-auto pt-6 border-t border-border hidden md:flex flex-col gap-4">
             <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-none">
               <CardContent className="p-4 flex flex-col gap-2">
                  <p className="text-xs font-semibold text-primary uppercase tracking-wider">Current Role</p>
                  <Badge variant="outline" className="w-fit bg-white/50">{activeUser.type}</Badge>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full mt-2 bg-white/80 border-primary/20 hover:bg-primary/10"
                    onClick={toggleUserRole}
                  >
                    Switch to {activeUser.type === 'brand' ? 'Influencer' : 'Brand'}
                  </Button>
               </CardContent>
             </Card>
             <Button variant="ghost" className="justify-start gap-3 text-destructive hover:bg-destructive/5 hover:text-destructive">
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
             </Button>
          </div>
        </aside>

        {/* Content Area */}
        <div className="flex-1 min-w-0">
          <div className="animate-fade-in space-y-6">
            
            {activeTab === 'dashboard' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h1 className="text-3xl font-bold tracking-tight">Welcome back, {activeUser.name}</h1>
                    <p className="text-muted-foreground">Here is what is happening with your partnerships today.</p>
                  </div>
                  <Button className="rounded-xl shadow-lg shadow-primary/20">New Campaign</Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Card className="border-none shadow-sm hover:shadow-md transition-shadow">
                    <CardHeader className="pb-2">
                      <CardDescription>Total Partnerships</CardDescription>
                      <CardTitle className="text-3xl font-bold">12</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Badge variant="secondary" className="bg-accent/10 text-accent-foreground">+2 this month</Badge>
                    </CardContent>
                  </Card>
                  <Card className="border-none shadow-sm hover:shadow-md transition-shadow">
                    <CardHeader className="pb-2">
                      <CardDescription>Estimated Reach</CardDescription>
                      <CardTitle className="text-3xl font-bold">1.2M</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Badge variant="secondary" className="bg-primary/10 text-primary-foreground">+15.4%</Badge>
                    </CardContent>
                  </Card>
                  <Card className="border-none shadow-sm hover:shadow-md transition-shadow">
                    <CardHeader className="pb-2">
                      <CardDescription>Active ROI</CardDescription>
                      <CardTitle className="text-3xl font-bold">4.2x</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Badge variant="secondary" className="bg-accent/10 text-accent-foreground">Exceeding targets</Badge>
                    </CardContent>
                  </Card>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card className="rounded-2xl border-none shadow-sm">
                    <CardHeader>
                      <CardTitle>Performance Trends</CardTitle>
                      <CardDescription>Reach and engagement across active campaigns.</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <PartnershipChart partnerships={MOCK_PARTNERSHIPS} />
                    </CardContent>
                  </Card>

                  <Card className="rounded-2xl border-none shadow-sm">
                    <CardHeader className="flex flex-row items-center justify-between">
                      <div>
                        <CardTitle>Active Partnerships</CardTitle>
                        <CardDescription>Overview of your current collaborations.</CardDescription>
                      </div>
                      <Button variant="ghost" size="sm" className="text-primary">View All</Button>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {MOCK_PARTNERSHIPS.map((p) => (
                        <div key={p.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-muted/50 transition-colors group cursor-pointer border border-transparent hover:border-primary/10">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-10 w-10">
                              <AvatarImage src={`https://picsum.photos/seed/${p.id}/100/100`} />
                              <AvatarFallback>{activeUser.type === 'brand' ? p.influencerName[0] : p.brandName[0]}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-semibold text-sm">{activeUser.type === 'brand' ? p.influencerName : p.brandName}</p>
                              <p className="text-xs text-muted-foreground">{p.campaignName}</p>
                            </div>
                          </div>
                          <Badge 
                            className={`capitalize ${
                              p.status === 'active' ? 'bg-primary/10 text-primary hover:bg-primary/20' : 
                              p.status === 'pending' ? 'bg-orange-500/10 text-orange-600' : 'bg-muted text-muted-foreground'
                            } border-none`}
                          >
                            {p.status}
                          </Badge>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {activeTab === 'discover' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h1 className="text-3xl font-bold tracking-tight">Discover Opportunities</h1>
                    <p className="text-muted-foreground">Find your next perfect collaboration.</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 items-center p-4 bg-white rounded-2xl shadow-sm border">
                  <div className="flex-1 min-w-[200px] flex items-center gap-2 border px-3 py-2 rounded-xl">
                    <Search className="w-4 h-4 text-muted-foreground" />
                    <input 
                      className="bg-transparent border-none focus:outline-none w-full text-sm" 
                      placeholder={`Search for ${activeUser.type === 'brand' ? 'influencers' : 'brands'}...`}
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <Button variant="outline" className="rounded-xl">Filters</Button>
                  <Button variant="outline" className="rounded-xl">Category</Button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {(activeUser.type === 'brand' ? MOCK_INFLUENCERS : MOCK_BRANDS).map((profile) => (
                    <Card key={profile.id} className="overflow-hidden border-none shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer transform hover:-translate-y-1">
                      <div className="h-24 bg-gradient-to-r from-primary to-accent opacity-80"></div>
                      <CardContent className="p-5 pt-0 relative">
                        <div className="absolute -top-10 left-5">
                          <Avatar className="h-20 w-20 border-4 border-white shadow-lg">
                            <AvatarImage src={(profile as any).logo || (profile as any).avatar} />
                            <AvatarFallback>{profile.name[0]}</AvatarFallback>
                          </Avatar>
                        </div>
                        <div className="mt-12 space-y-2">
                          <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{profile.name}</h3>
                          <p className="text-sm text-muted-foreground line-clamp-2">{profile.description}</p>
                          <div className="flex flex-wrap gap-1.5 pt-2">
                            {(profile.type === 'brand' ? (profile as BrandProfile).campaignInterests : (profile as InfluencerProfile).niche).slice(0, 3).map((tag, idx) => (
                              <Badge key={idx} variant="secondary" className="bg-primary/5 text-primary-foreground/70 font-normal text-[10px]">{tag}</Badge>
                            ))}
                          </div>
                        </div>
                        <Button className="w-full mt-6 rounded-xl group-hover:bg-accent group-hover:text-accent-foreground transition-all">View Profile</Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'matching' && (
              <div className="space-y-6">
                <div className="p-8 rounded-3xl bg-gradient-to-br from-primary to-accent/80 text-white relative overflow-hidden shadow-2xl">
                  <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 mb-2">
                        <Sparkles className="w-6 h-6 animate-pulse" />
                        <span className="text-sm font-bold uppercase tracking-widest text-white/80">AI Powered Engine</span>
                      </div>
                      <h1 className="text-4xl font-extrabold tracking-tight">AI Opportunity Matching</h1>
                      <p className="text-white/90 max-w-md text-lg">We analyzed your profile and campaign goals to find the most synergetic partners.</p>
                    </div>
                    <Button 
                      onClick={runAIRecommendation} 
                      disabled={loadingAI}
                      className="bg-white text-primary hover:bg-white/90 font-bold px-8 py-6 rounded-2xl h-auto shadow-xl"
                    >
                      {loadingAI ? 'Analyzing...' : 'Refresh Matches'}
                    </Button>
                  </div>
                  <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                  <div className="absolute top-0 left-1/2 w-32 h-32 bg-accent/20 rounded-full blur-2xl"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {loadingAI ? (
                    [1,2,3,4].map(i => (
                      <Card key={i} className="animate-pulse bg-muted h-64 rounded-3xl border-none"></Card>
                    ))
                  ) : (
                    recommendations.map((suggestion, idx) => {
                      const partner = (activeUser.type === 'brand' ? MOCK_INFLUENCERS : MOCK_BRANDS).find(p => p.id === suggestion.partnerId) || 
                                     (activeUser.type === 'brand' ? MOCK_INFLUENCERS : MOCK_BRANDS)[0];
                      return (
                        <Card key={idx} className="rounded-3xl border-none shadow-sm hover:shadow-md transition-all group overflow-hidden bg-white">
                           <CardContent className="p-0 flex h-full">
                              <div className="w-4 bg-primary/20 group-hover:bg-primary transition-colors"></div>
                              <div className="p-6 flex flex-col justify-between flex-1">
                                <div className="space-y-4">
                                  <div className="flex items-center gap-4">
                                    <Avatar className="h-14 w-14 ring-4 ring-primary/5">
                                      <AvatarImage src={(partner as any).logo || (partner as any).avatar} />
                                      <AvatarFallback>{suggestion.partnerName[0]}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                      <h3 className="text-xl font-bold">{suggestion.partnerName}</h3>
                                      <Badge className="bg-accent/10 text-accent-foreground border-none">98% Synergy Score</Badge>
                                    </div>
                                  </div>
                                  <div className="bg-muted/30 p-4 rounded-2xl">
                                    <p className="text-sm italic text-muted-foreground leading-relaxed">
                                      "{suggestion.reasonForMatch}"
                                    </p>
                                  </div>
                                </div>
                                <div className="flex gap-3 mt-6">
                                  <Button className="flex-1 rounded-xl shadow-lg shadow-primary/10">Request Collab</Button>
                                  <Button variant="outline" className="flex-1 rounded-xl">View Details</Button>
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

            {activeTab === 'messages' && (
              <Card className="rounded-2xl overflow-hidden border-none shadow-sm h-[70vh] flex flex-col bg-white">
                 <div className="p-4 border-b flex items-center justify-between">
                    <div className="flex items-center gap-3">
                       <Avatar className="h-10 w-10">
                          <AvatarImage src="https://picsum.photos/seed/chat/100/100" />
                          <AvatarFallback>C</AvatarFallback>
                       </Avatar>
                       <div>
                          <p className="font-bold">Alex Rivers</p>
                          <div className="flex items-center gap-1.5">
                             <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                             <span className="text-xs text-muted-foreground">Online</span>
                          </div>
                       </div>
                    </div>
                    <Button variant="ghost" size="icon"><Users className="w-5 h-5" /></Button>
                 </div>
                 
                 <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {MOCK_MESSAGES.map((msg) => (
                      <div key={msg.id} className={`flex ${msg.senderId === activeUser.id ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[70%] rounded-2xl p-4 shadow-sm ${
                          msg.senderId === activeUser.id 
                            ? 'bg-primary text-white rounded-tr-none' 
                            : 'bg-muted rounded-tl-none'
                        }`}>
                          <p className="text-sm">{msg.content}</p>
                          <p className={`text-[10px] mt-2 opacity-70 ${msg.senderId === activeUser.id ? 'text-right' : 'text-left'}`}>
                            {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      </div>
                    ))}
                 </div>

                 <div className="p-4 border-t bg-muted/20">
                    <div className="flex gap-2 items-center bg-white p-2 rounded-2xl shadow-sm border">
                       <Button variant="ghost" size="icon" className="text-primary rounded-xl">+</Button>
                       <input 
                        className="flex-1 bg-transparent border-none focus:outline-none text-sm px-2" 
                        placeholder="Type your message..."
                       />
                       <Button size="icon" className="rounded-xl bg-primary shadow-lg shadow-primary/20">
                          <Sparkles className="w-4 h-4" />
                       </Button>
                    </div>
                 </div>
              </Card>
            )}

            {activeTab === 'profile' && (
              <div className="space-y-6 pb-12">
                 {/* Professional Profile Header */}
                 <Card className="border-none shadow-xl rounded-[2rem] overflow-hidden bg-white group">
                    <div className="h-72 relative">
                       <img 
                        src={activeUser.bannerUrl || "https://picsum.photos/seed/default/1200/400"} 
                        alt="Banner" 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                       />
                       <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                       <Button 
                        variant="secondary" 
                        size="sm" 
                        className="absolute bottom-6 right-6 bg-white/20 backdrop-blur-md border-white/30 text-white hover:bg-white/40 rounded-xl"
                        onClick={() => toast({ title: "Banner Edit", description: "Select a high-resolution cover photo." })}
                       >
                         <Camera className="w-4 h-4 mr-2" />
                         Update Banner
                       </Button>
                    </div>

                    <div className="px-8 pb-10">
                       <div className="relative flex flex-col md:flex-row md:items-end gap-6 -mt-20 md:-mt-24">
                          <div className="relative z-10 p-1 bg-white rounded-[2.5rem] shadow-2xl">
                            <Avatar className="h-40 w-40 md:h-48 md:w-48 rounded-[2.2rem] border-4 border-white shadow-xl">
                              <AvatarImage className="object-cover" src={(activeUser as any).logo || (activeUser as any).avatar} />
                              <AvatarFallback className="rounded-[2.2rem] text-4xl">{activeUser.name[0]}</AvatarFallback>
                            </Avatar>
                            <div className="absolute -bottom-2 -right-2 bg-primary p-2 rounded-2xl border-4 border-white shadow-lg">
                               <CheckCircle2 className="w-6 h-6 text-white" />
                            </div>
                          </div>

                          <div className="flex-1 space-y-4 pt-4 md:pt-0">
                             <div className="space-y-1">
                                <div className="flex flex-wrap items-center gap-3">
                                   <h2 className="text-4xl font-black text-white md:text-foreground md:drop-shadow-none drop-shadow-lg">{activeUser.name}</h2>
                                   <Badge className="bg-primary/90 text-white border-none py-1 px-3 h-fit">{activeUser.type}</Badge>
                                </div>
                                <p className="text-lg text-white/90 md:text-muted-foreground font-medium flex items-center gap-2">
                                   <Globe className="w-4 h-4 text-primary" />
                                   SynergyLink Verified Partner
                                </p>
                             </div>

                             <div className="flex flex-wrap items-center gap-8 py-2">
                                <div className="flex items-center gap-3">
                                   <div className="p-2 bg-primary/10 rounded-xl">
                                      <Users className="w-5 h-5 text-primary" />
                                   </div>
                                   <div>
                                      <p className="text-xl font-bold leading-none">{activeUser.followers || "0"}</p>
                                      <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold mt-1">Followers</p>
                                   </div>
                                </div>
                                <div className="flex items-center gap-3">
                                   <div className="p-2 bg-accent/10 rounded-xl">
                                      <BarChart3 className="w-5 h-5 text-accent-foreground" />
                                   </div>
                                   <div>
                                      <p className="text-xl font-bold leading-none">{activeUser.engagementRate || "0%"}</p>
                                      <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold mt-1">Engagement</p>
                                   </div>
                                </div>
                             </div>
                          </div>

                          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto md:pb-2">
                             <Button 
                               onClick={handleConnect}
                               className="flex-1 md:flex-none h-14 px-8 rounded-2xl bg-primary hover:bg-primary/90 text-white font-bold text-lg shadow-xl shadow-primary/20 gap-2"
                             >
                                <Plus className="w-5 h-5" />
                                Connect
                             </Button>
                             <Button 
                               variant="outline" 
                               className="flex-1 md:flex-none h-14 px-8 rounded-2xl border-2 border-primary/20 font-bold text-lg gap-2"
                             >
                                <MessageCircle className="w-5 h-5" />
                                Message
                             </Button>
                          </div>
                       </div>
                    </div>
                 </Card>

                 <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Sidebar - Bio & Details */}
                    <div className="space-y-8">
                       <Card className="border-none shadow-sm rounded-3xl bg-white p-8">
                          <h3 className="text-xl font-black mb-6 flex items-center gap-2">
                             <Heart className="w-6 h-6 text-primary" />
                             {activeUser.type === 'brand' ? 'Brand Identity' : 'Creator Profile'}
                          </h3>
                          <div className="space-y-6">
                             <div>
                                <p className="text-xs font-bold text-primary uppercase tracking-widest mb-3">Interests</p>
                                <div className="flex flex-wrap gap-2">
                                   {(activeUser.interests || []).map((item, idx) => (
                                      <Badge key={idx} variant="secondary" className="bg-primary/5 text-primary-foreground border-primary/10 py-1 px-3">
                                         {item}
                                      </Badge>
                                   ))}
                                </div>
                             </div>
                             {activeUser.type === 'influencer' && (
                                <div>
                                   <p className="text-xs font-bold text-primary uppercase tracking-widest mb-3">Hobbies & Lifestyle</p>
                                   <div className="flex flex-wrap gap-2">
                                      {(activeUser as InfluencerProfile).hobbies?.map((item, idx) => (
                                         <Badge key={idx} variant="outline" className="border-accent/30 text-accent-foreground py-1 px-3">
                                            {item}
                                         </Badge>
                                      ))}
                                   </div>
                                </div>
                             )}
                             {activeUser.type === 'brand' && (
                                <div>
                                   <p className="text-xs font-bold text-primary uppercase tracking-widest mb-3">Core Values</p>
                                   <div className="flex flex-wrap gap-2">
                                      {(activeUser as BrandProfile).values?.map((item, idx) => (
                                         <Badge key={idx} variant="outline" className="border-accent/30 text-accent-foreground py-1 px-3">
                                            {item}
                                         </Badge>
                                      ))}
                                   </div>
                                </div>
                             )}
                          </div>
                       </Card>

                       <Card className="border-none shadow-sm rounded-3xl bg-white p-8">
                          <h3 className="text-xl font-black mb-6">Networking Details</h3>
                          <div className="space-y-4">
                             <div className="flex justify-between items-center text-sm py-3 border-b">
                                <span className="text-muted-foreground font-medium">Availability</span>
                                <Badge className="bg-green-500/10 text-green-600 border-none font-bold">Open to Collabs</Badge>
                             </div>
                             <div className="flex justify-between items-center text-sm py-3 border-b">
                                <span className="text-muted-foreground font-medium">Member Since</span>
                                <span className="font-bold">Jan 2024</span>
                             </div>
                             <div className="flex justify-between items-center text-sm py-3">
                                <span className="text-muted-foreground font-medium">Base Location</span>
                                <span className="font-bold">Global / Remote</span>
                             </div>
                          </div>
                       </Card>
                    </div>

                    {/* Main Content Area */}
                    <div className="lg:col-span-2 space-y-8">
                       <Card className="border-none shadow-sm rounded-[2rem] bg-white overflow-hidden">
                          <Tabs defaultValue="about" className="w-full">
                             <TabsList className="w-full justify-start rounded-none border-b bg-transparent h-16 px-8 gap-8">
                                <TabsTrigger value="about" className="text-lg font-bold data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary data-[state=active]:border-b-4 data-[state=active]:border-primary rounded-none h-full transition-all">About</TabsTrigger>
                                <TabsTrigger value="portfolio" className="text-lg font-bold data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary data-[state=active]:border-b-4 data-[state=active]:border-primary rounded-none h-full transition-all">Portfolio</TabsTrigger>
                                <TabsTrigger value="reviews" className="text-lg font-bold data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary data-[state=active]:border-b-4 data-[state=active]:border-primary rounded-none h-full transition-all">Reviews</TabsTrigger>
                             </TabsList>

                             <TabsContent value="about" className="p-10 space-y-10 animate-fade-in focus-visible:ring-0">
                                <div className="space-y-6">
                                   <h3 className="text-3xl font-black text-foreground">Biography</h3>
                                   <p className="text-muted-foreground leading-relaxed text-xl">
                                      {activeUser.description}
                                   </p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                   <div className="p-6 rounded-3xl bg-muted/30 border-2 border-primary/5">
                                      <p className="text-xs font-black text-primary uppercase tracking-widest mb-4">
                                        {activeUser.type === 'brand' ? 'Targeted Campaigns' : 'Content Specializations'}
                                      </p>
                                      <div className="flex flex-wrap gap-2">
                                         {(activeUser.type === 'brand' ? (activeUser as BrandProfile).campaignInterests : (activeUser as InfluencerProfile).niche).map((item, idx) => (
                                            <Badge key={idx} variant="secondary" className="bg-white text-primary border-primary/10 font-bold py-1.5 px-4 shadow-sm">{item}</Badge>
                                         ))}
                                      </div>
                                   </div>
                                   <div className="p-6 rounded-3xl bg-muted/30 border-2 border-primary/5">
                                      <p className="text-xs font-black text-primary uppercase tracking-widest mb-4">
                                        {activeUser.type === 'brand' ? 'Ideal Audience' : 'Platform Footprint'}
                                      </p>
                                      <p className="text-lg font-bold leading-relaxed text-foreground/80">
                                         {activeUser.type === 'brand' 
                                          ? (activeUser as BrandProfile).targetAudience 
                                          : (activeUser as InfluencerProfile).socialMediaPlatforms.join(' • ')}
                                      </p>
                                   </div>
                                </div>
                             </TabsContent>

                             <TabsContent value="portfolio" className="p-10 animate-fade-in focus-visible:ring-0">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-10 gap-6">
                                   <div>
                                      <h3 className="text-3xl font-black">Success Showcase</h3>
                                      <p className="text-muted-foreground text-lg">Highlighting impactful results and collaborations.</p>
                                   </div>
                                   <Button className="rounded-2xl h-14 px-8 font-bold gap-3 shadow-lg shadow-primary/20" onClick={handleUploadWork}>
                                      <Plus className="w-5 h-5" />
                                      Upload Work
                                   </Button>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                   {(activeUser.portfolio || []).map((item) => (
                                      <div key={item.id} className="group relative rounded-[2rem] overflow-hidden shadow-md aspect-video">
                                         <img 
                                          src={item.imageUrl} 
                                          alt={item.title} 
                                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                         />
                                         <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all flex flex-col justify-end p-8">
                                            <h4 className="text-white font-black text-2xl mb-2">{item.title}</h4>
                                            {item.description && <p className="text-white/80 text-sm line-clamp-2 mb-6">{item.description}</p>}
                                            <Button size="lg" variant="secondary" className="w-fit rounded-xl bg-white/20 backdrop-blur-md border-white/30 text-white hover:bg-white/40 font-bold">
                                               View Analytics
                                            </Button>
                                         </div>
                                      </div>
                                   ))}
                                   {(activeUser.portfolio?.length === 0 || !activeUser.portfolio) && (
                                      <div className="col-span-2 py-24 text-center bg-muted/20 rounded-[2.5rem] border-4 border-dashed border-muted">
                                         <div className="w-20 h-20 bg-muted/30 rounded-3xl flex items-center justify-center mx-auto mb-6">
                                            <ImageIcon className="w-10 h-10 text-muted-foreground" />
                                         </div>
                                         <h4 className="text-xl font-bold mb-2">Showcase Your Brilliance</h4>
                                         <p className="text-muted-foreground font-medium max-w-sm mx-auto mb-8">Your portfolio is empty. Add your best work to attract top partners.</p>
                                         <Button variant="outline" className="rounded-2xl h-14 px-10 border-2 font-bold" onClick={handleUploadWork}>Start Uploading</Button>
                                      </div>
                                   )}
                                </div>
                             </TabsContent>

                             <TabsContent value="reviews" className="p-10 animate-fade-in text-center py-24 focus-visible:ring-0">
                                <div className="w-20 h-20 bg-accent/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
                                   <Star className="w-10 h-10 text-accent" />
                                </div>
                                <h3 className="text-2xl font-black mb-3">Begin Your History</h3>
                                <p className="text-muted-foreground text-lg max-w-md mx-auto leading-relaxed">
                                   Testimonials from verified collaborations will appear here. Build your reputation by connecting with premium partners.
                                </p>
                             </TabsContent>
                          </Tabs>
                       </Card>
                    </div>
                 </div>
              </div>
            )}

          </div>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden sticky bottom-0 bg-white border-t flex justify-around p-2 z-50">
        {[
          { id: 'dashboard', icon: LayoutDashboard },
          { id: 'discover', icon: Search },
          { id: 'matching', icon: Sparkles },
          { id: 'messages', icon: MessageSquare },
          { id: 'profile', icon: UserCircle },
        ].map((item) => (
          <Button
            key={item.id}
            variant="ghost"
            size="icon"
            className={`rounded-xl ${activeTab === item.id ? 'text-primary bg-primary/10' : 'text-muted-foreground'}`}
            onClick={() => setActiveTab(item.id)}
          >
            <item.icon className="w-5 h-5" />
          </Button>
        ))}
      </nav>
    </div>
  );
}
