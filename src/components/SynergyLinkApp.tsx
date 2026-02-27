
"use client"

import React, { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  LayoutDashboard, 
  MessageSquare, 
  Sparkles, 
  UserCircle, 
  Search, 
  LogOut, 
  Bell, 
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
  MoreHorizontal,
  Languages,
  ShieldAlert,
  Wallet,
  Lock,
  ArrowRight,
  Target,
  BarChart3,
  Shield,
  Star,
  Users
} from "lucide-react";
import { MOCK_BRANDS, MOCK_INFLUENCERS, MOCK_PARTNERSHIPS } from '@/lib/mock-data';
import { UserProfile, BrandProfile, InfluencerProfile, Partnership } from '@/lib/types';
import { PartnershipChart } from './dashboard/PartnershipChart';
import { aiOpportunityMatching } from '@/ai/flows/ai-opportunity-matching';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { useAuth, useFirestore, useUser } from '@/firebase';
import { initiateAnonymousSignIn } from '@/firebase/non-blocking-login';

const INDIAN_LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'hi', name: 'हिन्दी (Hindi)' },
  { code: 'bn', name: 'বাংলা (Bengali)' },
  { code: 'te', name: 'తెలుగు (Telugu)' },
  { code: 'mr', name: 'मराठी (Marathi)' },
  { code: 'ta', name: 'தமிழ் (Tamil)' },
  { code: 'ur', name: 'اردو (Urdu)' },
  { code: 'gu', name: 'ગુજરાતી (Gujarati)' },
  { code: 'kn', name: 'ಕನ್ನಡ (Kannada)' },
  { code: 'ml', name: 'മലയാളം (Malayalam)' },
  { code: 'pa', name: 'ਪੰਜਾਬੀ (Punjabi)' },
  { code: 'or', name: 'ਓਡ଼ਿଆ (Odia)' },
  { code: 'as', name: 'অসমীয়া (Assamese)' },
  { code: 'ks', name: 'کأشُر (Kashmiri)' },
  { code: 'sd', name: 'سنڌੀ (Sindhi)' },
  { code: 'sa', name: 'संस्कृतम् (Sanskrit)' },
];

export default function SynergyLinkApp() {
  const [activeUser, setActiveUser] = useState<UserProfile>(MOCK_BRANDS[0]);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [loadingAI, setLoadingAI] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [isSplashing, setIsSplashing] = useState(true);
  const { toast } = useToast();
  const auth = useAuth();
  const { user } = useUser();

  useEffect(() => {
    const timer = setTimeout(() => setIsSplashing(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  const handleJoin = () => {
    if (!user) {
      initiateAnonymousSignIn(auth);
      toast({
        title: "Joining TrendCollab...",
        description: "Setting up your secure professional profile."
      });
    }
  };

  const toggleUserRole = () => {
    const newUser = activeUser.id === 'b1' ? MOCK_INFLUENCERS[0] : MOCK_BRANDS[0];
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
    if (activeTab === 'matching' && recommendations.length === 0) {
      runAIRecommendation();
    }
  }, [activeTab]);

  if (isSplashing) {
    return (
      <div className="fixed inset-0 bg-background flex items-center justify-center z-[100] overflow-hidden">
        <div className="flex flex-col items-center gap-8">
          <div className="relative">
            <div className="w-24 h-24 bg-primary rounded-[2rem] flex items-center justify-center text-white shadow-2xl shadow-primary/30 animate-bounce">
              <Zap className="w-12 h-12 fill-white animate-pulse" />
            </div>
            <div className="absolute -inset-4 bg-primary/20 rounded-[2.5rem] blur-xl animate-pulse"></div>
          </div>
          <div className="space-y-2 text-center">
            <h1 className="text-4xl font-black tracking-tighter uppercase text-foreground animate-fade-up">trendcollab</h1>
            <p className="text-muted-foreground font-bold tracking-widest text-[10px] uppercase animate-fade-up delay-100">the secure sync ecosystem</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-body">
      {/* Header */}
      <header className="glass-header sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2 group cursor-pointer" onClick={() => setActiveTab('dashboard')}>
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform duration-300">
            <Zap className="w-5 h-5 fill-white" />
          </div>
          <span className="font-extrabold text-xl tracking-tighter text-foreground uppercase">trendcollab</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-2 mr-4">
            <Languages className="w-4 h-4 text-muted-foreground" />
            <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
              <SelectTrigger className="w-[180px] h-9 text-xs rounded-full border-muted-foreground/20">
                <SelectValue placeholder="Language" />
              </SelectTrigger>
              <SelectContent>
                {INDIAN_LANGUAGES.map((lang) => (
                  <SelectItem key={lang.code} value={lang.code}>
                    {lang.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="hidden md:flex bg-muted/60 rounded-full px-4 py-2 items-center gap-2 border border-border/40 w-64">
            <Search className="w-4 h-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search creators & brands..." 
              className="bg-transparent border-none focus:outline-none text-xs w-full"
            />
          </div>
          
          <div className="flex items-center gap-3">
            {!user && (
              <Button onClick={handleJoin} size="sm" className="rounded-full font-bold h-9 px-6 shadow-lg shadow-primary/10">
                Join Now
              </Button>
            )}
            <Button variant="ghost" size="icon" className="text-muted-foreground relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </Button>
            <div className="h-6 w-[1px] bg-border/60 mx-1"></div>
            <Avatar className="h-8 w-8 border-2 border-primary/10 cursor-pointer hover:scale-105 transition-transform" onClick={() => setActiveTab('profile')}>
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
                  "justify-start gap-4 h-11 px-4 rounded-xl font-semibold transition-all duration-300",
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
             <Card className="bg-gradient-to-br from-primary/10 to-accent/5 border-none p-5 rounded-2xl relative overflow-hidden">
               <div className="absolute -top-6 -right-6 w-16 h-16 bg-primary/10 rounded-full blur-2xl"></div>
               <div className="space-y-3 relative z-10">
                  <div className="flex justify-between items-start">
                    <h4 className="font-extrabold text-sm">Pro Subscription</h4>
                    <Badge className="bg-primary text-white text-[9px] font-bold px-1.5 py-0 border-none">LIVE</Badge>
                  </div>
                  <p className="text-[11px] text-muted-foreground font-medium">Get Escrow Protection & Priority Matching for <span className="text-primary font-bold">₹9.00/mo</span></p>
                  <Button size="sm" className="w-full rounded-lg font-bold text-[11px] py-0 h-8" onClick={toggleUserRole}>
                    Upgrade Now (₹9)
                  </Button>
               </div>
             </Card>
             <Button variant="ghost" className="justify-start gap-4 text-muted-foreground hover:text-destructive rounded-xl h-11 transition-colors">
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
                {/* Introduction Section */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                  <Card className="lg:col-span-2 rounded-[2.5rem] border-none profile-card-shadow bg-white overflow-hidden p-10 flex flex-col md:flex-row items-center gap-10">
                    <div className="space-y-6 flex-1">
                      <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full">
                        <Star className="w-4 h-4 fill-primary" />
                        <span className="text-xs font-bold uppercase tracking-widest">New Standard</span>
                      </div>
                      <h2 className="text-4xl font-black tracking-tighter leading-tight">Welcome to the<br/>Professional Middleman</h2>
                      <p className="text-muted-foreground font-medium leading-relaxed">
                        TrendCollab is India's first end-to-end sync ecosystem. We eliminate risk by holding payments in secure escrow and vetting every profile with AI safety auditing.
                      </p>
                      <div className="flex items-center gap-4">
                        <div className="flex -space-x-3">
                          {[1, 2, 3].map(i => (
                            <Avatar key={i} className="border-2 border-white w-10 h-10">
                              <AvatarImage src={`https://picsum.photos/seed/user${i}/100/100`} />
                            </Avatar>
                          ))}
                        </div>
                        <p className="text-xs font-bold text-muted-foreground">+2.4k Trusted Partners</p>
                      </div>
                    </div>
                    <div className="w-full md:w-64 space-y-4">
                      <div className="bg-primary/5 rounded-3xl p-6 border border-primary/10 space-y-3">
                        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg">
                          <ShieldCheck className="w-6 h-6" />
                        </div>
                        <h4 className="font-extrabold text-sm">₹9 Registration</h4>
                        <p className="text-[11px] text-muted-foreground font-medium">Verified credentials, escrow protection, and AI matching included.</p>
                      </div>
                      <Button onClick={handleJoin} className="w-full h-14 rounded-2xl font-black text-base shadow-xl shadow-primary/20">Get Started</Button>
                    </div>
                  </Card>

                  <Card className="rounded-[2.5rem] border-none profile-card-shadow bg-primary text-white p-10 relative overflow-hidden flex flex-col justify-between">
                    <div className="absolute top-0 right-0 p-8 opacity-10">
                      <Users className="w-32 h-32" />
                    </div>
                    <div className="relative z-10 space-y-4">
                       <h3 className="text-2xl font-black tracking-tight">The Sync Protocol</h3>
                       <p className="text-white/80 text-sm font-medium leading-relaxed">
                         Every collaboration is backed by milestone-based releases. No more payment delays or ghosting.
                       </p>
                    </div>
                    <div className="relative z-10 pt-6">
                      <ul className="space-y-3">
                        {[
                          "Vetted Safety Scores",
                          "Milestone Escrow",
                          "Dispute Resolution",
                          "Real-time ROI Sync"
                        ].map((item, idx) => (
                          <li key={idx} className="flex items-center gap-3 text-xs font-bold">
                            <CheckCircle2 className="w-4 h-4 text-white/40" /> {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Card>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                  <div>
                    <h1 className="text-4xl font-extrabold tracking-tighter">Hi, {activeUser.name.split(' ')[0]}</h1>
                    <p className="text-muted-foreground font-medium mt-1">TrendCollab is securing your active syncs.</p>
                  </div>
                  <div className="flex gap-3">
                    <Button variant="outline" className="rounded-xl h-12 font-bold px-6 border-2">
                       Sync Reports
                    </Button>
                    <Button size="lg" className="rounded-xl h-12 font-bold px-6 shadow-lg shadow-primary/20 hover-lift transition-all">
                      <Plus className="w-5 h-5 mr-2" />
                      New Campaign
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {[
                    { label: 'Sync Escrow', value: '₹1.2L', trend: 'Held Securely', icon: Lock, color: 'text-primary' },
                    { label: 'Safety Rating', value: '99%', trend: 'Elite Status', icon: ShieldCheck, color: 'text-green-500' },
                    { label: 'Network Reach', value: '1.2M', trend: 'Total Potential', icon: Globe, color: 'text-orange-500' }
                  ].map((stat, i) => (
                    <Card key={i} className="border-none profile-card-shadow rounded-3xl hover-lift bg-white">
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
                    <CardHeader className="flex flex-row items-center justify-between">
                      <CardTitle className="text-lg font-extrabold tracking-tight">Sync ROI Performance</CardTitle>
                      <Badge variant="secondary" className="bg-primary/5 text-primary">Live ROI</Badge>
                    </CardHeader>
                    <CardContent className="h-[280px]">
                      <PartnershipChart partnerships={MOCK_PARTNERSHIPS} />
                    </CardContent>
                  </Card>

                  <Card className="rounded-3xl border-none profile-card-shadow bg-white overflow-hidden">
                    <CardHeader className="flex flex-row items-center justify-between px-8 py-6">
                      <CardTitle className="text-lg font-extrabold tracking-tight">Protected Syncs (Escrow)</CardTitle>
                      <Button variant="ghost" size="sm" className="text-primary font-bold text-xs">Manage Escrow</Button>
                    </CardHeader>
                    <CardContent className="px-0 pt-0">
                      <div className="divide-y divide-border/40">
                        {MOCK_PARTNERSHIPS.map((p) => (
                          <div key={p.id} className="flex items-center justify-between px-8 py-5 hover:bg-muted/30 transition-all cursor-pointer group">
                            <div className="flex items-center gap-4">
                              <Avatar className="h-11 w-11 rounded-2xl">
                                <AvatarImage src={`https://picsum.photos/seed/${p.id}/100/100`} />
                                <AvatarFallback>{p.influencerName[0]}</AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-bold text-sm text-foreground group-hover:text-primary transition-colors">{activeUser.type === 'brand' ? p.influencerName : p.brandName}</p>
                                <div className="flex items-center gap-2 mt-0.5">
                                  <Badge className="text-[8px] bg-blue-500/10 text-blue-600 border-none font-bold px-1.5 h-4 flex items-center gap-1">
                                    <Lock className="w-2 h-2" /> Escrow {p.escrowStatus}
                                  </Badge>
                                  <p className="text-[10px] text-muted-foreground font-semibold">₹{(p.contractValue/1000).toFixed(1)}K</p>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                               <div className="text-right hidden sm:block">
                                  <p className="text-[10px] font-bold text-green-600">Sync Score: {p.aiSynergyScore}%</p>
                                  <p className="text-[8px] text-muted-foreground font-bold">VETTED</p>
                               </div>
                               <Badge className="capitalize text-[9px] px-2.5 py-0.5 border-none font-bold bg-primary/10 text-primary">{p.status}</Badge>
                            </div>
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
                 <div className="bg-white border-none profile-card-shadow rounded-[2.5rem] overflow-hidden">
                    {/* Banner Section */}
                    <div className="h-56 md:h-72 relative group">
                       <img 
                        src={activeUser.bannerUrl || "https://picsum.photos/seed/default/1200/400"} 
                        alt="Profile Cover" 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                       />
                       <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                       <Button 
                         variant="secondary" 
                         size="sm" 
                         className="absolute bottom-6 right-6 bg-white/90 backdrop-blur-md rounded-xl font-bold shadow-lg hover:bg-white"
                       >
                         <Camera className="w-4 h-4 mr-2" />
                         Edit Cover
                       </Button>
                    </div>

                    <div className="px-8 md:px-12 pb-10">
                       <div className="flex flex-col lg:flex-row gap-8 items-start">
                          {/* Avatar Group */}
                          <div className="-mt-16 md:-mt-24 flex-shrink-0 z-10">
                             <div className="inline-block p-2 bg-white rounded-[2.5rem] shadow-2xl">
                                <Avatar className="h-32 w-32 md:h-48 md:w-48 rounded-[2rem] border-4 border-white">
                                  <AvatarImage className="object-cover" src={(activeUser as any).logo || (activeUser as any).avatar} />
                                  <AvatarFallback className="text-4xl font-extrabold bg-muted text-muted-foreground">{activeUser.name[0]}</AvatarFallback>
                                </Avatar>
                             </div>
                          </div>

                          {/* Identity & Main Header Info */}
                          <div className="flex-1 pt-4 lg:pt-8 flex flex-col gap-6 w-full">
                             <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                <div className="space-y-2">
                                   <div className="flex items-center gap-3">
                                      <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter text-foreground">{activeUser.name}</h2>
                                      <CheckCircle2 className="w-6 h-6 text-primary" />
                                      {activeUser.isPro && (
                                        <Badge className="bg-primary text-white font-extrabold text-[10px] px-2 py-0.5 rounded-lg shadow-lg shadow-primary/20">PRO</Badge>
                                      )}
                                   </div>
                                   <div className="flex items-center gap-3">
                                      <Badge className="bg-primary/10 text-primary border-none text-[10px] font-bold uppercase tracking-widest px-3 py-1">
                                        {activeUser.type}
                                      </Badge>
                                      <span className="text-muted-foreground text-xs font-semibold flex items-center gap-1.5">
                                        <ShieldCheck className="w-3.5 h-3.5 text-green-500" /> TrendCollab Verified (Safety Score: {activeUser.safetyScore}%)
                                      </span>
                                   </div>
                                </div>

                                <div className="flex items-center gap-3">
                                   <Button onClick={handleJoin} className="h-12 px-10 rounded-xl font-extrabold shadow-xl shadow-primary/20 bg-primary hover:bg-primary/90 transition-all transform hover:scale-105 active:scale-95">
                                      {user ? 'Connected' : 'Connect (Safe Sync)'}
                                   </Button>
                                   <Button variant="outline" className="h-12 px-5 rounded-xl border-2 font-bold hover:bg-muted/50 transition-colors">
                                      <Mail className="w-5 h-5" />
                                   </Button>
                                   <Button variant="ghost" size="icon" className="h-12 w-12 rounded-xl text-muted-foreground hover:bg-muted transition-colors">
                                      <MoreHorizontal className="w-6 h-6" />
                                   </Button>
                                </div>
                             </div>

                             {/* Stats Banner */}
                             <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-6 border-y border-border/40">
                                <div className="space-y-1">
                                   <p className="text-2xl font-extrabold tracking-tight">{activeUser.followers || "1.2M"}</p>
                                   <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Global Reach</p>
                                </div>
                                <div className="space-y-1">
                                   <p className="text-2xl font-extrabold tracking-tight">{activeUser.engagementRate || "8.4%"}</p>
                                   <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Engagement</p>
                                </div>
                                <div className="space-y-1">
                                   <p className="text-2xl font-extrabold tracking-tight text-green-600">Secure</p>
                                   <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Sync Protection</p>
                                </div>
                                <div className="space-y-1">
                                   <p className="text-2xl font-extrabold tracking-tight text-primary">₹9 Tier</p>
                                   <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Account Status</p>
                                </div>
                             </div>
                          </div>
                       </div>
                    </div>
                 </div>

                 <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    <div className="space-y-8">
                       {/* Brand Safety Card */}
                       <Card className="border-none profile-card-shadow rounded-[2rem] p-8 space-y-6 bg-white relative overflow-hidden">
                          <div className="absolute top-0 right-0 p-4 opacity-5">
                            <ShieldAlert className="w-24 h-24 text-primary" />
                          </div>
                          <h3 className="text-lg font-extrabold flex items-center gap-2 relative z-10">
                             <ShieldCheck className="w-5 h-5 text-green-500" />
                             Middleman Trust
                          </h3>
                          <div className="space-y-4 relative z-10">
                             <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                   <span className="text-[10px] font-extrabold text-muted-foreground uppercase tracking-widest">Safety Score</span>
                                   <span className="text-xs font-bold text-primary">{activeUser.safetyScore}%</span>
                                </div>
                                <div className="h-2 bg-muted rounded-full overflow-hidden">
                                   <div 
                                     className="h-full bg-primary transition-all duration-1000" 
                                     style={{ width: `${activeUser.safetyScore}%` }}
                                   ></div>
                                </div>
                             </div>
                             <div className="p-4 rounded-2xl bg-primary/5 border border-primary/10">
                                <p className="text-[10px] font-bold text-primary flex items-center gap-1.5">
                                   <Lock className="w-3 h-3" /> SECURE SYNC ENABLED
                                </p>
                                <p className="text-[11px] text-muted-foreground mt-2 font-medium">
                                   All transactions for this profile are processed via TrendCollab Escrow for 100% financial security.
                                </p>
                             </div>
                          </div>
                       </Card>

                       <Card className="border-none profile-card-shadow rounded-[2rem] p-8 space-y-6 bg-white">
                          <h3 className="text-lg font-extrabold flex items-center gap-2">
                             <Heart className="w-5 h-5 text-primary" />
                             Core Values & Interests
                          </h3>
                          <div className="space-y-6">
                             <div className="space-y-3">
                                <p className="text-[10px] font-extrabold text-muted-foreground uppercase tracking-widest">Focus Areas</p>
                                <div className="flex flex-wrap gap-2">
                                   {(activeUser.type === 'brand' ? (activeUser as BrandProfile).campaignInterests : (activeUser as InfluencerProfile).niche).map((item, idx) => (
                                      <Badge key={idx} variant="secondary" className="bg-muted text-foreground border-none font-bold text-[10px] py-1.5 px-3">
                                         {item}
                                      </Badge>
                                   ))}
                                </div>
                             </div>
                             {activeUser.interests && (
                               <div className="space-y-3">
                                 <p className="text-[10px] font-extrabold text-muted-foreground uppercase tracking-widest">Interests</p>
                                 <div className="flex flex-wrap gap-2">
                                    {activeUser.interests.map((item, idx) => (
                                      <Badge key={idx} variant="outline" className="text-muted-foreground border-muted-foreground/20 font-bold text-[10px] py-1 px-3">
                                        {item}
                                      </Badge>
                                    ))}
                                 </div>
                               </div>
                             )}
                          </div>
                       </Card>
                    </div>

                    <div className="lg:col-span-2 space-y-8">
                       <Card className="border-none profile-card-shadow rounded-[2rem] overflow-hidden bg-white">
                          <Tabs defaultValue="overview" className="w-full">
                             <TabsList className="w-full justify-start rounded-none border-b border-border/40 bg-transparent h-16 px-8 gap-10">
                                {['overview', 'portfolio', 'financials'].map((tab) => (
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
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                   <div className="space-y-4">
                                      <h4 className="text-sm font-extrabold uppercase tracking-widest text-primary flex items-center gap-2">
                                         <Target className="w-4 h-4" /> Goal & Mission
                                      </h4>
                                      <p className="text-sm text-muted-foreground font-medium leading-relaxed">
                                         To create authentic connections that drive meaningful impact in the {activeUser.type === 'brand' ? 'market' : 'creator'} ecosystem.
                                      </p>
                                   </div>
                                   <div className="space-y-4">
                                      <h4 className="text-sm font-extrabold uppercase tracking-widest text-primary flex items-center gap-2">
                                         <BarChart3 className="w-4 h-4" /> Audience Insight
                                      </h4>
                                      <p className="text-sm text-muted-foreground font-medium leading-relaxed">
                                         {activeUser.type === 'brand' ? (activeUser as BrandProfile).targetAudience : (activeUser as InfluencerProfile).audienceDemographics}
                                      </p>
                                   </div>
                                </div>
                             </TabsContent>

                             <TabsContent value="portfolio" className="p-10 space-y-8 focus-visible:ring-0">
                                <div className="flex justify-between items-center">
                                   <h3 className="text-2xl font-extrabold tracking-tight">Proof of Work</h3>
                                   <Button variant="outline" className="rounded-xl font-bold border-2">
                                      <Plus className="w-4 h-4 mr-2" /> Add Case Study
                                   </Button>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                   {activeUser.portfolio?.map((item) => (
                                      <div key={item.id} className="group cursor-pointer space-y-4">
                                         <div className="relative aspect-video rounded-3xl overflow-hidden shadow-lg">
                                            <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                               <Button variant="secondary" className="rounded-xl font-bold">View Results</Button>
                                            </div>
                                         </div>
                                         <div>
                                            <h4 className="font-extrabold text-lg">{item.title}</h4>
                                            <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>
                                         </div>
                                      </div>
                                   ))}
                                </div>
                             </TabsContent>

                             <TabsContent value="financials" className="p-10 space-y-8 focus-visible:ring-0">
                                <div className="space-y-6">
                                   <div className="flex justify-between items-center">
                                      <h3 className="text-2xl font-extrabold tracking-tight">Trust Registry</h3>
                                      <Badge className="bg-green-500/10 text-green-600 border-none font-bold">TrendCollab Escrow Active</Badge>
                                   </div>
                                   <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                      <div className="p-6 rounded-2xl bg-muted/40 space-y-2 border border-border/40">
                                         <p className="text-[10px] font-bold text-muted-foreground uppercase">Funds in Escrow</p>
                                         <p className="text-2xl font-extrabold">₹45,000</p>
                                      </div>
                                      <div className="p-6 rounded-2xl bg-muted/40 space-y-2 border border-border/40">
                                         <p className="text-[10px] font-bold text-muted-foreground uppercase">Released Funds</p>
                                         <p className="text-2xl font-extrabold">₹2.8L</p>
                                      </div>
                                      <div className="p-6 rounded-2xl bg-muted/40 space-y-2 border border-border/40">
                                         <p className="text-[10px] font-bold text-muted-foreground uppercase">Dispute Rate</p>
                                         <p className="text-2xl font-extrabold text-green-600">0.0%</p>
                                      </div>
                                   </div>
                                   <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10 flex items-start gap-4 shadow-sm">
                                      <Wallet className="w-6 h-6 text-primary shrink-0 mt-1" />
                                      <div>
                                         <p className="font-bold text-sm">Escrow-Only Policy</p>
                                         <p className="text-xs text-muted-foreground font-medium mt-1 leading-relaxed">
                                            As a TrendCollab verified member, this user exclusively uses our secure middleman system. Direct payments are disabled to prevent ghosting and payment failure.
                                         </p>
                                      </div>
                                   </div>
                                </div>
                             </TabsContent>
                          </Tabs>
                       </Card>
                    </div>
                 </div>
              </div>
            )}

            {activeTab === 'discover' && (
              <div className="space-y-8">
                <div className="flex justify-between items-end">
                  <div>
                    <h1 className="text-4xl font-extrabold tracking-tighter">Market Ecosystem</h1>
                    <p className="text-muted-foreground font-medium mt-1">Discover TrendCollab verified and protected partners.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {(activeUser.type === 'brand' ? MOCK_INFLUENCERS : MOCK_BRANDS).map((profile) => (
                    <Card key={profile.id} className="group cursor-pointer rounded-[2.5rem] border-none profile-card-shadow bg-white overflow-hidden hover-lift transition-all">
                      <div className="h-28 bg-gradient-to-br from-primary/10 to-accent/10 group-hover:from-primary/20 group-hover:to-accent/20 transition-all duration-500 p-6 flex justify-end">
                         <Badge className="bg-white/90 text-primary border-none text-[9px] font-bold h-6 backdrop-blur-md">
                           Safety: {profile.safetyScore}%
                         </Badge>
                      </div>
                      <CardContent className="px-8 pb-8 -mt-12">
                        <Avatar className="h-20 w-20 border-4 border-white shadow-xl rounded-2xl mb-4 group-hover:scale-105 transition-transform">
                          <AvatarImage src={(profile as any).logo || (profile as any).avatar} className="object-cover" />
                          <AvatarFallback className="font-bold text-2xl">{profile.name[0]}</AvatarFallback>
                        </Avatar>
                        <div className="space-y-4">
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="text-xl font-extrabold tracking-tight group-hover:text-primary transition-colors">{profile.name}</h3>
                              <CheckCircle2 className="w-4 h-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <p className="text-[10px] uppercase font-extrabold text-muted-foreground tracking-widest">{profile.type}</p>
                          </div>
                          <p className="text-xs text-muted-foreground font-medium line-clamp-2 leading-relaxed">{profile.description}</p>
                          <Button className="w-full rounded-xl font-bold h-11 bg-muted text-foreground hover:bg-primary hover:text-white border-none shadow-none mt-4 transition-all">
                             Safe Connect (Free)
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
                        <span className="text-[11px] font-extrabold uppercase tracking-widest text-white/80">TrendCollab AI Sync</span>
                      </div>
                      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter leading-none">AI-Vetted<br/>Sync Partners</h1>
                      <p className="text-white/80 max-w-md font-medium text-lg">Our AI audits content safety, audience authenticity, and professional reliability. No more ghosting.</p>
                      <Button 
                        onClick={runAIRecommendation} 
                        disabled={loadingAI}
                        className="bg-white text-primary hover:bg-white/90 font-extrabold rounded-xl h-14 px-10 shadow-2xl shadow-black/10 text-base transition-all transform hover:scale-105 active:scale-95"
                      >
                        {loadingAI ? 'Predicting Synergies...' : 'Run Synergy Scan'}
                      </Button>
                   </div>
                   <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-12 transform translate-x-20"></div>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {loadingAI ? (
                    [1,2,3,4].map(i => (
                      <Card key={i} className="animate-pulse bg-white rounded-[2rem] h-64 border-none shadow-sm"></Card>
                    ))
                  ) : (
                    recommendations.map((suggestion, idx) => {
                      const partner = (activeUser.type === 'brand' ? MOCK_INFLUENCERS : MOCK_BRANDS).find(p => p.id === suggestion.partnerId) || 
                                     (activeUser.type === 'brand' ? MOCK_INFLUENCERS : MOCK_BRANDS)[0];
                      const randomScore = 90 + Math.floor(Math.random() * 9);
                      return (
                        <Card key={idx} className="rounded-[2rem] border-none profile-card-shadow p-8 bg-white hover-lift relative group overflow-hidden">
                           <div className="absolute top-8 right-8 flex flex-col items-end gap-2">
                              <Badge className="bg-green-500/10 text-green-600 border-none font-bold text-[10px]">{randomScore}% Synergy</Badge>
                              <Badge className="bg-primary/10 text-primary border-none font-bold text-[9px]"><ShieldCheck className="w-3 h-3 mr-1" /> AI Vetted</Badge>
                           </div>
                           <div className="space-y-6 relative z-10">
                              <div className="flex items-center gap-5">
                                <Avatar className="h-16 w-16 rounded-2xl shadow-lg border-2 border-white">
                                  <AvatarImage className="object-cover" src={(partner as any).logo || (partner as any).avatar} />
                                  <AvatarFallback className="font-bold">{suggestion.partnerName[0]}</AvatarFallback>
                                </Avatar>
                                <div>
                                  <h3 className="font-extrabold text-xl leading-none">{suggestion.partnerName}</h3>
                                  <p className="text-[10px] text-muted-foreground mt-1 font-bold uppercase tracking-widest">TrendCollab Secured Partner</p>
                                </div>
                              </div>
                              <div className="bg-muted/40 p-5 rounded-2xl text-sm text-muted-foreground font-medium italic border-l-4 border-primary/20 leading-relaxed">
                                "{suggestion.reasonForMatch}"
                              </div>
                              <div className="flex gap-3 pt-2">
                                <Button className="flex-1 h-12 rounded-xl font-extrabold shadow-lg shadow-primary/10 bg-primary hover:bg-primary/90">Request Sync</Button>
                                <Button variant="outline" className="flex-1 h-12 rounded-xl font-bold border-2 hover:bg-muted/50">Full Audit Report</Button>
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
      <nav className="md:hidden sticky bottom-0 bg-white/95 backdrop-blur-lg border-t px-6 py-4 flex justify-between items-center z-50 shadow-[0_-4px_20px_-10px_rgba(0,0,0,0.1)]">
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

