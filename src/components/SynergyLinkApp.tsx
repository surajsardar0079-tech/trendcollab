"use client"

import React, { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LayoutDashboard, Users, MessageSquare, Sparkles, UserCircle, Search, LogOut, Bell, Menu } from "lucide-react";
import { MOCK_BRANDS, MOCK_INFLUENCERS, MOCK_PARTNERSHIPS, MOCK_MESSAGES } from '@/lib/mock-data';
import { UserProfile, Partnership, Message } from '@/lib/types';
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
    if (activeUser.type === 'brand') {
      setActiveUser(MOCK_INFLUENCERS[0]);
    } else {
      setActiveUser(MOCK_BRANDS[0]);
    }
    toast({
      title: "Switched Role",
      description: `Now viewing as ${activeUser.type === 'brand' ? 'Influencer' : 'Brand'}`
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
              <AvatarImage src={activeUser.type === 'brand' ? (activeUser as any).logo : (activeUser as any).avatar} />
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
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                 <Card className="lg:col-span-1 border-none shadow-sm rounded-3xl overflow-hidden bg-white">
                    <div className="h-32 bg-primary"></div>
                    <div className="p-6 pt-0 relative">
                       <div className="absolute -top-12 left-6">
                          <Avatar className="h-24 w-24 border-4 border-white shadow-xl">
                            <AvatarImage src={(activeUser as any).logo || (activeUser as any).avatar} />
                            <AvatarFallback>{activeUser.name[0]}</AvatarFallback>
                          </Avatar>
                       </div>
                       <div className="mt-14 space-y-4">
                          <div>
                             <h2 className="text-2xl font-bold">{activeUser.name}</h2>
                             <p className="text-muted-foreground capitalize">{activeUser.type}</p>
                          </div>
                          <div className="flex gap-2">
                             <Button variant="outline" size="sm" className="flex-1 rounded-xl">Edit Profile</Button>
                             <Button size="sm" className="flex-1 rounded-xl shadow-md">Share</Button>
                          </div>
                          <div className="space-y-3 pt-4 border-t">
                             <div className="flex items-center gap-3 text-sm">
                                <Search className="w-4 h-4 text-primary" />
                                <span>{activeUser.type === 'brand' ? 'Multiple Campaigns' : 'Travel, Tech, Health'}</span>
                             </div>
                             <div className="flex items-center gap-3 text-sm">
                                <Users className="w-4 h-4 text-primary" />
                                <span>{activeUser.type === 'brand' ? 'Looking for 50+ Partners' : '500k Followers'}</span>
                             </div>
                          </div>
                       </div>
                    </div>
                 </Card>

                 <Card className="lg:col-span-2 border-none shadow-sm rounded-3xl bg-white">
                    <Tabs defaultValue="overview" className="w-full">
                       <TabsList className="w-full justify-start rounded-none border-b bg-transparent h-14 px-6 gap-6">
                          <TabsTrigger value="overview" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-full">Overview</TabsTrigger>
                          <TabsTrigger value="history" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-full">History</TabsTrigger>
                          <TabsTrigger value="settings" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-full">Settings</TabsTrigger>
                       </TabsList>
                       <TabsContent value="overview" className="p-8 space-y-6">
                          <div className="space-y-3">
                             <h3 className="text-lg font-bold">About {activeUser.name}</h3>
                             <p className="text-muted-foreground leading-relaxed">{activeUser.description}</p>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                             <div className="p-4 rounded-2xl bg-muted/30 border border-primary/5">
                                <p className="text-xs font-bold text-primary uppercase mb-2">
                                  {activeUser.type === 'brand' ? 'Campaign Interests' : 'Content Niches'}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                   {(activeUser.type === 'brand' ? (activeUser as BrandProfile).campaignInterests : (activeUser as InfluencerProfile).niche).map((item, idx) => (
                                      <Badge key={idx} variant="secondary" className="bg-white text-primary border-primary/10">{item}</Badge>
                                   ))}
                                </div>
                             </div>
                             <div className="p-4 rounded-2xl bg-muted/30 border border-primary/5">
                                <p className="text-xs font-bold text-primary uppercase mb-2">
                                  {activeUser.type === 'brand' ? 'Target Audience' : 'Social Platforms'}
                                </p>
                                <p className="text-sm font-medium">
                                   {activeUser.type === 'brand' ? (activeUser as BrandProfile).targetAudience : (activeUser as InfluencerProfile).socialMediaPlatforms.join(', ')}
                                </p>
                             </div>
                          </div>
                       </TabsContent>
                       <TabsContent value="history" className="p-8">
                          <p className="text-muted-foreground italic">No historical data available yet.</p>
                       </TabsContent>
                    </Tabs>
                 </Card>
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
