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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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
  Users,
  Loader2,
  AlertCircle
} from "lucide-react";
import { MOCK_BRANDS, MOCK_INFLUENCERS, MOCK_PARTNERSHIPS } from '@/lib/mock-data';
import { UserProfile, BrandProfile, InfluencerProfile, Partnership } from '@/lib/types';
import { aiOpportunityMatching } from '@/ai/flows/ai-opportunity-matching';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { useAuth, useFirestore, useUser, useCollection, useDoc, useMemoFirebase } from '@/firebase';
import { initiateAnonymousSignIn } from '@/firebase/non-blocking-login';
import { collection, doc, query, where, limit } from 'firebase/firestore';
import { setDocumentNonBlocking } from '@/firebase/non-blocking-updates';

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
  { code: 'or', name: 'ਓਡ଼ਿਆ (Odia)' },
  { code: 'as', name: 'অসমীয়া (Assamese)' },
  { code: 'ks', name: 'کأشُر (Kashmiri)' },
  { code: 'sd', name: 'سنڌੀ (Sindhi)' },
  { code: 'sa', name: 'संस्कृतम् (Sanskrit)' },
];

export default function SynergyLinkApp() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const auth = useAuth();
  const { toast } = useToast();

  const [activeTab, setActiveTab] = useState('dashboard');
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [loadingAI, setLoadingAI] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [isSplashing, setIsSplashing] = useState(true);
  const [onboardingOpen, setOnboardingOpen] = useState(false);

  // Firestore Data Fetching
  const brandProfilesQuery = useMemoFirebase(() => collection(firestore, 'brandProfiles'), [firestore]);
  const { data: liveBrands, isLoading: loadingBrands } = useCollection<BrandProfile>(brandProfilesQuery);

  const influencerProfilesQuery = useMemoFirebase(() => collection(firestore, 'influencerProfiles'), [firestore]);
  const { data: liveInfluencers, isLoading: loadingInfluencers } = useCollection<InfluencerProfile>(influencerProfilesQuery);

  // User Profile Detection
  const brandDocRef = useMemoFirebase(() => user ? doc(firestore, 'brandProfiles', user.uid) : null, [firestore, user]);
  const { data: brandProfile } = useDoc<BrandProfile>(brandDocRef);

  const influencerDocRef = useMemoFirebase(() => user ? doc(firestore, 'influencerProfiles', user.uid) : null, [firestore, user]);
  const { data: influencerProfile } = useDoc<InfluencerProfile>(influencerDocRef);

  const activeUserProfile = brandProfile || influencerProfile || MOCK_BRANDS[0];
  const isProfileComplete = !!(brandProfile || influencerProfile);

  useEffect(() => {
    const timer = setTimeout(() => setIsSplashing(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (user && !isUserLoading && !isProfileComplete && !isSplashing) {
      setOnboardingOpen(true);
    }
  }, [user, isUserLoading, isProfileComplete, isSplashing]);

  const handleJoin = () => {
    if (!user) {
      initiateAnonymousSignIn(auth);
      toast({
        title: "Joining TrendCollab Beta...",
        description: "Synchronizing your secure environment."
      });
    }
  };

  const handleOnboardingSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user) return;

    const formData = new FormData(e.currentTarget);
    const type = formData.get('type') as 'brand' | 'influencer';
    const name = formData.get('name') as string;
    const description = formData.get('description') as string;

    const profileData = {
      id: user.uid,
      userId: user.uid,
      type,
      name,
      description,
      safetyScore: 95,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      campaignInterests: type === 'brand' ? ['General Marketing'] : [],
      niche: type === 'influencer' ? ['Lifestyle'] : [],
      followers: "0",
      engagementRate: "0%",
      targetAudience: "General",
      audienceDemographics: "General",
      budget: "₹0",
    };

    const collectionName = type === 'brand' ? 'brandProfiles' : 'influencerProfiles';
    const profileRef = doc(firestore, collectionName, user.uid);
    
    setDocumentNonBlocking(profileRef, profileData, { merge: true });
    
    setOnboardingOpen(false);
    toast({
      title: "Profile Created!",
      description: `Welcome to the TrendCollab Beta, ${name}.`
    });
  };

  const runAIRecommendation = async () => {
    setLoadingAI(true);
    try {
      const potentialPartners = activeUserProfile.type === 'brand' ? (liveInfluencers?.length ? liveInfluencers : MOCK_INFLUENCERS) : (liveBrands?.length ? liveBrands : MOCK_BRANDS);
      const result = await aiOpportunityMatching({
        requesterProfile: activeUserProfile as any,
        potentialPartners: potentialPartners as any
      });
      setRecommendations(result.suggestions);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "AI Engine Offline",
        description: "Retry synergy scan in a moment."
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
            <p className="text-muted-foreground font-bold tracking-widest text-[10px] uppercase animate-fade-up delay-100">secure sync ecosystem • beta v1.0</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-body">
      {/* Beta Header */}
      <header className="glass-header sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3 group cursor-pointer" onClick={() => setActiveTab('dashboard')}>
          <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform duration-300">
            <Zap className="w-5 h-5 fill-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-xl tracking-tighter text-foreground uppercase leading-none">trendcollab</span>
            <Badge variant="outline" className="text-[8px] h-4 w-fit px-1 border-primary/20 text-primary font-black uppercase tracking-widest mt-0.5 bg-primary/5">Beta v1.0</Badge>
          </div>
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
              placeholder="Search live ecosystem..." 
              className="bg-transparent border-none focus:outline-none text-xs w-full"
            />
          </div>
          
          <div className="flex items-center gap-3">
            {!user && (
              <Button onClick={handleJoin} size="sm" className="rounded-full font-bold h-9 px-6 shadow-lg shadow-primary/10">
                Join Beta
              </Button>
            )}
            <Button variant="ghost" size="icon" className="text-muted-foreground relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </Button>
            <div className="h-6 w-[1px] bg-border/60 mx-1"></div>
            <Avatar className="h-9 w-9 border-2 border-primary/10 cursor-pointer hover:scale-105 transition-transform" onClick={() => setActiveTab('profile')}>
              <AvatarImage src={activeUserProfile.type === 'brand' ? (activeUserProfile as BrandProfile).logo : (activeUserProfile as InfluencerProfile).avatar} />
              <AvatarFallback>{activeUserProfile.name[0]}</AvatarFallback>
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
                    <h4 className="font-extrabold text-sm text-foreground">Beta Access</h4>
                    <Badge className="bg-primary text-white text-[9px] font-bold px-1.5 py-0 border-none">LIVE</Badge>
                  </div>
                  <p className="text-[11px] text-muted-foreground font-medium">Testing live payments & escrow system. Registration is currently <span className="text-primary font-bold">₹9.00</span></p>
                  <Button size="sm" className="w-full rounded-lg font-bold text-[11px] py-0 h-8">
                    View Beta T&C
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
          {activeTab === 'dashboard' && (
            <div className="animate-fade-up space-y-8">
              {/* Introduction Section */}
              <div className="space-y-4">
                <h1 className="text-4xl font-black tracking-tight text-foreground">Welcome to TrendCollab</h1>
                <p className="text-lg text-muted-foreground font-medium max-w-2xl leading-relaxed">
                  The first AI-powered "Middleman" platform designed to eliminate risk in brand-influencer collaborations. We provide the safety, so you can provide the reach.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                <Card className="lg:col-span-2 rounded-[2.5rem] border-none profile-card-shadow bg-white overflow-hidden p-10 flex flex-col md:flex-row items-center gap-10 relative">
                  <div className="space-y-6 flex-1 relative z-10">
                    <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full">
                      <Star className="w-4 h-4 fill-primary" />
                      <span className="text-xs font-bold uppercase tracking-widest">Middleman Protocol</span>
                    </div>
                    <h2 className="text-4xl font-black tracking-tighter leading-tight">Secure Your First<br/>Sync Collaboration</h2>
                    <p className="text-muted-foreground font-medium leading-relaxed">
                      Every transaction on TrendCollab is protected by milestone-based escrow. We hold the funds so you can focus on the sync.
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="flex -space-x-3">
                        {[1, 2, 3].map(i => (
                          <Avatar key={i} className="border-2 border-white w-10 h-10 shadow-sm">
                            <AvatarImage src={`https://picsum.photos/seed/user${i}/100/100`} />
                          </Avatar>
                        ))}
                      </div>
                      <p className="text-xs font-bold text-muted-foreground">Beta Participants Active</p>
                    </div>
                  </div>
                  <div className="w-full md:w-64 space-y-4 relative z-10">
                    <div className="bg-primary/5 rounded-3xl p-6 border border-primary/10 space-y-3">
                      <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg">
                        <ShieldCheck className="w-6 h-6" />
                      </div>
                      <h4 className="font-extrabold text-sm">Escrow Protection</h4>
                      <p className="text-[11px] text-muted-foreground font-medium">₹9 Beta entry. Full escrow release upon verified sync milestones.</p>
                    </div>
                    <Button onClick={() => setActiveTab('discover')} className="w-full h-14 rounded-2xl font-black text-base shadow-xl shadow-primary/20">Explore Ecosystem</Button>
                  </div>
                </Card>

                <Card className="rounded-[2.5rem] border-none profile-card-shadow bg-primary text-white p-10 relative overflow-hidden flex flex-col justify-between">
                  <div className="absolute top-0 right-0 p-8 opacity-10">
                    <Users className="w-32 h-32" />
                  </div>
                  <div className="relative z-10 space-y-4">
                     <h3 className="text-2xl font-black tracking-tight">Beta Objectives</h3>
                     <p className="text-white/80 text-sm font-medium leading-relaxed">
                       Help us stress-test the sync architecture. Report malfunctions to earn exclusive early-adopter rewards.
                     </p>
                  </div>
                  <div className="relative z-10 pt-6">
                    <ul className="space-y-3">
                      {[
                        "Verify Escrow Logic",
                        "Audit AI Matches",
                        "Test Chat Latency",
                        "Live Sync Dashboard"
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
                  <h1 className="text-4xl font-extrabold tracking-tighter">Hi, {activeUserProfile.name.split(' ')[0]}</h1>
                  <p className="text-muted-foreground font-medium mt-1">Beta sync protection is active for your account.</p>
                </div>
                <div className="flex gap-3">
                  <Button variant="outline" className="rounded-xl h-12 font-bold px-6 border-2">
                     Beta Logs
                  </Button>
                  <Button size="lg" className="rounded-xl h-12 font-bold px-6 shadow-lg shadow-primary/20 hover-lift transition-all">
                    <Plus className="w-5 h-5 mr-2" />
                    New Campaign
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {[
                  { label: 'Ecosystem Reach', value: (liveInfluencers?.length || 0) + (liveBrands?.length || 0) + ' Users', trend: 'Live Beta Participants', icon: Globe, color: 'text-primary' },
                  { label: 'Safety Score', value: activeUserProfile.safetyScore + '%', trend: 'Vetted Reliability', icon: ShieldCheck, color: 'text-green-500' },
                  { label: 'Beta Tier', value: '₹9.00', trend: 'Early Adopter Status', icon: Wallet, color: 'text-orange-500' }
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
            </div>
          )}

          {activeTab === 'discover' && (
            <div className="animate-fade-up space-y-8">
              <div className="flex flex-col gap-2">
                <h1 className="text-4xl font-extrabold tracking-tighter">Live Ecosystem</h1>
                <p className="text-muted-foreground font-medium">Discover real people and verified brands in the beta sync.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {activeUserProfile.type === 'brand' ? (
                  <>
                    {liveInfluencers?.map((influencer) => (
                      <ProfileCard key={influencer.id} profile={influencer} />
                    ))}
                    {!liveInfluencers?.length && MOCK_INFLUENCERS.map((influencer) => (
                      <ProfileCard key={influencer.id} profile={influencer} isMock />
                    ))}
                  </>
                ) : (
                  <>
                    {liveBrands?.map((brand) => (
                      <ProfileCard key={brand.id} profile={brand} />
                    ))}
                    {!liveBrands?.length && MOCK_BRANDS.map((brand) => (
                      <ProfileCard key={brand.id} profile={brand} isMock />
                    ))}
                  </>
                )}
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <ProfileSection profile={activeUserProfile} isOwner={true} onJoin={handleJoin} user={user} />
          )}

          {activeTab === 'matching' && (
            <div className="animate-fade-up space-y-8">
              <Card className="rounded-[2.5rem] bg-gradient-to-r from-primary to-accent p-12 text-white overflow-hidden relative border-none shadow-2xl">
                 <div className="relative z-10 space-y-6">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5" />
                      <span className="text-[11px] font-extrabold uppercase tracking-widest text-white/80">AI Beta Matching</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter leading-none">Synergy Scan<br/>Beta Mode</h1>
                    <p className="text-white/80 max-w-md font-medium text-lg">Predicting the most profitable sync partners using audience demographics and safety audits.</p>
                    <Button 
                      onClick={runAIRecommendation} 
                      disabled={loadingAI}
                      className="bg-white text-primary hover:bg-white/90 font-extrabold rounded-xl h-14 px-10 shadow-2xl shadow-black/10 text-base transition-all transform hover:scale-105 active:scale-95"
                    >
                      {loadingAI ? (
                        <><Loader2 className="w-5 h-5 animate-spin mr-2" /> Auditing Syncs...</>
                      ) : 'Run Synergy Scan'}
                    </Button>
                 </div>
                 <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-12 transform translate-x-20"></div>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {recommendations.map((suggestion, idx) => {
                  const pool = activeUserProfile.type === 'brand' ? (liveInfluencers?.length ? liveInfluencers : MOCK_INFLUENCERS) : (liveBrands?.length ? liveBrands : MOCK_BRANDS);
                  const partner = pool.find(p => p.id === suggestion.partnerId) || pool[0];
                  return (
                    <Card key={idx} className="rounded-[2rem] border-none profile-card-shadow p-8 bg-white hover-lift relative group overflow-hidden animate-fade-up" style={{ animationDelay: `${idx * 100}ms` }}>
                       <div className="absolute top-8 right-8 flex flex-col items-end gap-2">
                          <Badge className="bg-green-500/10 text-green-600 border-none font-bold text-[10px]">90%+ Synergy</Badge>
                       </div>
                       <div className="space-y-6 relative z-10">
                          <div className="flex items-center gap-5">
                            <Avatar className="h-16 w-16 rounded-2xl shadow-lg border-2 border-white">
                              <AvatarImage className="object-cover" src={(partner as any).logo || (partner as any).avatar} />
                              <AvatarFallback className="font-bold">{suggestion.partnerName[0]}</AvatarFallback>
                            </Avatar>
                            <div>
                              <h3 className="font-extrabold text-xl leading-none">{suggestion.partnerName}</h3>
                              <p className="text-[10px] text-muted-foreground mt-1 font-bold uppercase tracking-widest">Beta Vetted Partner</p>
                            </div>
                          </div>
                          <div className="bg-muted/40 p-5 rounded-2xl text-sm text-muted-foreground font-medium italic border-l-4 border-primary/20 leading-relaxed">
                            "{suggestion.reasonForMatch}"
                          </div>
                          <div className="flex gap-3 pt-2">
                            <Button className="flex-1 h-12 rounded-xl font-extrabold shadow-lg shadow-primary/10 bg-primary hover:bg-primary/90">Request Sync</Button>
                          </div>
                       </div>
                    </Card>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Onboarding Dialog for Real Users */}
      <Dialog open={onboardingOpen} onOpenChange={setOnboardingOpen}>
        <DialogContent className="sm:max-w-[500px] rounded-[2rem] p-10">
          <DialogHeader className="text-center space-y-4">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-2 text-primary">
              <UserCircle className="w-8 h-8" />
            </div>
            <DialogTitle className="text-3xl font-black tracking-tighter">Complete Your Profile</DialogTitle>
            <DialogDescription className="text-muted-foreground font-medium text-base">
              To participate in the beta ecosystem, we need to know who you are. This data is stored securely in Firestore.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleOnboardingSubmit} className="space-y-6 pt-4">
            <div className="space-y-4">
              <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Identify As</label>
              <div className="grid grid-cols-2 gap-4">
                <label className="flex flex-col items-center gap-3 p-4 border-2 rounded-2xl cursor-pointer hover:bg-primary/5 transition-colors border-border/60 has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                  <input type="radio" name="type" value="influencer" defaultChecked className="hidden" />
                  <Users className="w-6 h-6 text-primary" />
                  <span className="font-bold text-sm">Influencer</span>
                </label>
                <label className="flex flex-col items-center gap-3 p-4 border-2 rounded-2xl cursor-pointer hover:bg-primary/5 transition-colors border-border/60 has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                  <input type="radio" name="type" value="brand" className="hidden" />
                  <BarChart3 className="w-6 h-6 text-primary" />
                  <span className="font-bold text-sm">Brand</span>
                </label>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Full Name / Brand Name</label>
              <Input name="name" required placeholder="e.g. Alex Rivers or EcoWear" className="h-12 rounded-xl border-2" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Short Bio / Mission</label>
              <Textarea name="description" required placeholder="Tell the ecosystem what you're sync-ing about..." className="min-h-[100px] rounded-xl border-2" />
            </div>
            <Button type="submit" className="w-full h-14 rounded-2xl font-black text-base shadow-xl shadow-primary/20 mt-4">
              Join Beta Ecosystem
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      {/* Mobile Navigation */}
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

function ProfileCard({ profile, isMock = false }: { profile: any, isMock?: boolean }) {
  return (
    <Card className="group cursor-pointer rounded-[2.5rem] border-none profile-card-shadow bg-white overflow-hidden hover-lift transition-all">
      <div className="h-28 bg-gradient-to-br from-primary/10 to-accent/10 p-6 flex justify-between items-start">
         <Badge className="bg-white/90 text-primary border-none text-[9px] font-bold h-6 backdrop-blur-md">
           Safety: {profile.safetyScore}%
         </Badge>
         {isMock && <Badge variant="secondary" className="text-[8px] h-5 bg-black/5">MOCK</Badge>}
      </div>
      <CardContent className="px-8 pb-8 -mt-12">
        <Avatar className="h-20 w-20 border-4 border-white shadow-xl rounded-2xl mb-4 group-hover:scale-105 transition-transform bg-muted">
          <AvatarImage src={(profile as any).logo || (profile as any).avatar} className="object-cover" />
          <AvatarFallback className="font-bold text-2xl">{profile.name[0]}</AvatarFallback>
        </Avatar>
        <div className="space-y-4">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-extrabold tracking-tight group-hover:text-primary transition-colors">{profile.name}</h3>
              <CheckCircle2 className="w-4 h-4 text-primary" />
            </div>
            <p className="text-[10px] uppercase font-extrabold text-muted-foreground tracking-widest">{profile.type}</p>
          </div>
          <p className="text-xs text-muted-foreground font-medium line-clamp-2 leading-relaxed">{profile.description}</p>
          <Button className="w-full rounded-xl font-bold h-11 bg-muted text-foreground hover:bg-primary hover:text-white border-none shadow-none mt-4 transition-all">
             Safe Connect
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function ProfileSection({ profile, isOwner, onJoin, user }: { profile: UserProfile, isOwner: boolean, onJoin: () => void, user: any }) {
  return (
    <div className="space-y-8 animate-fade-up">
       <div className="bg-white border-none profile-card-shadow rounded-[2.5rem] overflow-hidden">
          <div className="h-56 md:h-72 relative group">
             <img 
              src={profile.bannerUrl || "https://picsum.photos/seed/default/1200/400"} 
              alt="Profile Cover" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
             {isOwner && (
               <Button variant="secondary" size="sm" className="absolute bottom-6 right-6 bg-white/90 backdrop-blur-md rounded-xl font-bold shadow-lg">
                 <Camera className="w-4 h-4 mr-2" /> Edit Cover
               </Button>
             )}
          </div>

          <div className="px-8 md:px-12 pb-10">
             <div className="flex flex-col lg:flex-row gap-8 items-start">
                <div className="-mt-16 md:-mt-24 flex-shrink-0 z-10">
                   <div className="inline-block p-2 bg-white rounded-[2.5rem] shadow-2xl">
                      <Avatar className="h-32 w-32 md:h-48 md:w-48 rounded-[2rem] border-4 border-white bg-muted">
                        <AvatarImage className="object-cover" src={(profile as any).logo || (profile as any).avatar} />
                        <AvatarFallback className="text-4xl font-extrabold bg-muted text-muted-foreground">{profile.name[0]}</AvatarFallback>
                      </Avatar>
                   </div>
                </div>

                <div className="flex-1 pt-4 lg:pt-8 flex flex-col gap-6 w-full">
                   <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                      <div className="space-y-2">
                         <div className="flex items-center gap-3">
                            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter text-foreground">{profile.name}</h2>
                            <CheckCircle2 className="w-6 h-6 text-primary" />
                         </div>
                         <div className="flex items-center gap-3">
                            <Badge className="bg-primary/10 text-primary border-none text-[10px] font-bold uppercase tracking-widest px-3 py-1">
                              {profile.type}
                            </Badge>
                            <span className="text-muted-foreground text-xs font-semibold flex items-center gap-1.5">
                              <ShieldCheck className="w-3.5 h-3.5 text-green-500" /> Beta Safety Score: {profile.safetyScore}%
                            </span>
                         </div>
                      </div>

                      <div className="flex items-center gap-3">
                         <Button onClick={onJoin} className="h-12 px-10 rounded-xl font-extrabold shadow-xl shadow-primary/20 bg-primary hover:bg-primary/90 transition-all transform hover:scale-105">
                            {user ? 'Vetted' : 'Connect (Safe Beta)'}
                         </Button>
                         <Button variant="outline" className="h-12 px-5 rounded-xl border-2 font-bold">
                            <Mail className="w-5 h-5" />
                         </Button>
                      </div>
                   </div>

                   <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-6 border-y border-border/40">
                      <div className="space-y-1">
                         <p className="text-2xl font-extrabold tracking-tight">{profile.followers || "0"}</p>
                         <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Global Reach</p>
                      </div>
                      <div className="space-y-1">
                         <p className="text-2xl font-extrabold tracking-tight">{profile.engagementRate || "0%"}</p>
                         <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Engagement</p>
                      </div>
                      <div className="space-y-1">
                         <p className="text-2xl font-extrabold tracking-tight text-green-600">Secure</p>
                         <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Beta Escrow</p>
                      </div>
                      <div className="space-y-1">
                         <p className="text-2xl font-extrabold tracking-tight text-primary">Beta</p>
                         <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Membership Tier</p>
                      </div>
                   </div>
                </div>
             </div>
          </div>
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="space-y-8">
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
                         <span className="text-[10px] font-extrabold text-muted-foreground uppercase tracking-widest">Vetting Score</span>
                         <span className="text-xs font-bold text-primary">{profile.safetyScore}%</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                         <div className="h-full bg-primary" style={{ width: `${profile.safetyScore}%` }}></div>
                      </div>
                   </div>
                </div>
             </Card>
          </div>

          <div className="lg:col-span-2 space-y-8">
             <Card className="border-none profile-card-shadow rounded-[2rem] overflow-hidden bg-white min-h-[400px]">
                <div className="p-10 space-y-6">
                   <h3 className="text-2xl font-extrabold tracking-tight">Biography</h3>
                   <p className="text-muted-foreground leading-relaxed text-lg font-medium">
                      {profile.description}
                   </p>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-6">
                      <div className="space-y-4">
                         <h4 className="text-sm font-extrabold uppercase tracking-widest text-primary flex items-center gap-2">
                            <Target className="w-4 h-4" /> Goal & Mission
                         </h4>
                         <p className="text-sm text-muted-foreground font-medium leading-relaxed">
                            {profile.type === 'brand' ? 'Driving ethical market growth.' : 'Creating authentic, conscious content.'}
                         </p>
                      </div>
                      <div className="space-y-4">
                         <h4 className="text-sm font-extrabold uppercase tracking-widest text-primary flex items-center gap-2">
                            <BarChart3 className="w-4 h-4" /> Audience Insight
                         </h4>
                         <p className="text-sm text-muted-foreground font-medium leading-relaxed">
                            {profile.type === 'brand' ? (profile as BrandProfile).targetAudience : (profile as InfluencerProfile).audienceDemographics}
                         </p>
                      </div>
                   </div>
                </div>
             </Card>
          </div>
       </div>
    </div>
  );
}
