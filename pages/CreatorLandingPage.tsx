import React, { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Play, DollarSign, TrendingUp, Zap, CheckCircle, Smartphone, ArrowRight, Video, Scissors } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { UserRole } from '../types';

interface CreatorLandingPageProps {
  onGetStarted: (role: UserRole) => void;
}

export const CreatorLandingPage: React.FC<CreatorLandingPageProps> = ({ onGetStarted }) => {
  const { dir } = useLanguage();
  const navigate = useNavigate();
  const [views, setViews] = useState(50000);

  // Simple earnings calculation logic (Mock CPM of 400 DZD)
  const earnings = (views / 1000) * 400;

  return (
    <div className="min-h-screen bg-[#0E0E10] text-white font-sans" dir={dir}>
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0E0E10]/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
             <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-black font-black">S</span>
            </div>
            <span className="font-bold text-lg">Sami Startup</span>
          </div>
          <Button onClick={() => onGetStarted('CREATOR')} className="shadow-glow rounded-full">
            Join Now
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 blur-[150px] rounded-full pointer-events-none" />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surfaceHighlight border border-primary/30 text-primary text-xs font-bold uppercase tracking-wider mb-6">
              <Zap size={14} /> For Editors & Creators
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6">
              Get Paid to <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-green-400">Edit Videos.</span>
            </h1>
            <p className="text-xl text-gray-400 mb-8 leading-relaxed">
              Stop editing for free. Browse footage from top Algerian brands, create your magic, and earn 
              <span className="text-white font-bold"> 400-800 DZD</span> for every 1k views.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button onClick={() => onGetStarted('CREATOR')} size="lg" className="h-14 px-8 text-lg rounded-full shadow-glow">
                Start Earning Now <ArrowRight className="ml-2" />
              </Button>
            </div>
            <p className="mt-4 text-sm text-gray-500 flex items-center gap-2">
              <CheckCircle size={14} className="text-green-500" /> No followers required. Just views.
            </p>
          </div>

          <div className="relative">
             {/* Abstract Phone/App Visual */}
             <div className="relative z-10 bg-surface border border-white/10 rounded-3xl p-6 shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
                <div className="flex items-center justify-between mb-6">
                   <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gray-700 rounded-full animate-pulse" />
                      <div className="space-y-2">
                         <div className="w-32 h-3 bg-gray-700 rounded-full" />
                         <div className="w-20 h-2 bg-gray-800 rounded-full" />
                      </div>
                   </div>
                   <div className="px-3 py-1 bg-green-500/20 text-green-500 rounded-full text-xs font-bold">Verified</div>
                </div>
                <div className="h-48 bg-surfaceHighlight rounded-xl mb-6 flex items-center justify-center relative overflow-hidden">
                   <Video size={48} className="text-gray-600" />
                   {/* Overlay UI */}
                   <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-md p-3 rounded-lg border border-white/10 flex justify-between items-center">
                      <span className="text-xs font-mono text-primary">Earnings</span>
                      <span className="text-lg font-bold font-mono text-white">+ 12,500 DZD</span>
                   </div>
                </div>
                <div className="flex justify-between items-center text-sm text-gray-400">
                   <span>Views tracked</span>
                   <span className="text-white font-bold">45,200</span>
                </div>
             </div>
             
             {/* Floating Elements */}
             <div className="absolute -top-10 -right-10 bg-[#18181B] p-4 rounded-2xl border border-white/10 shadow-xl animate-float">
                <div className="flex items-center gap-3">
                   <div className="p-2 bg-yellow-500/20 text-yellow-500 rounded-lg">
                      <DollarSign size={20} />
                   </div>
                   <div>
                      <p className="text-xs text-gray-400 uppercase font-bold">Withdraw via</p>
                      <p className="text-white font-bold">CCP / Baridimob</p>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="py-24 bg-surfaceHighlight/20 border-y border-white/5">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-display font-bold mb-4">How much can you earn?</h2>
          <p className="text-gray-400 mb-12">Drag the slider to estimate your monthly earnings based on views.</p>

          <Card className="p-8 md:p-12 bg-[#18181B]">
             <div className="mb-12">
                <p className="text-sm text-gray-500 uppercase font-bold tracking-wider mb-2">Monthly Views</p>
                <div className="text-5xl md:text-6xl font-display font-black text-white mb-8">
                   {views.toLocaleString()}
                </div>
                <input 
                  type="range" 
                  min="1000" 
                  max="1000000" 
                  step="1000"
                  value={views}
                  onChange={(e) => setViews(parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary hover:accent-cyan-300"
                />
             </div>

             <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-white/10">
                <div>
                   <p className="text-gray-500 text-sm mb-1">Est. Daily</p>
                   <p className="text-xl font-bold text-white">{(earnings / 30).toLocaleString(undefined, {maximumFractionDigits:0})} DZD</p>
                </div>
                <div>
                   <p className="text-gray-500 text-sm mb-1">Est. Weekly</p>
                   <p className="text-xl font-bold text-white">{(earnings / 4).toLocaleString(undefined, {maximumFractionDigits:0})} DZD</p>
                </div>
                <div className="bg-primary/10 p-4 rounded-xl border border-primary/20 -mt-4">
                   <p className="text-primary text-sm font-bold mb-1 uppercase">Est. Monthly</p>
                   <p className="text-3xl font-black text-white">{earnings.toLocaleString()} DZD</p>
                </div>
             </div>
          </Card>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-3xl bg-surface border border-white/5 hover:border-primary/30 transition-colors">
               <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-500 mb-6">
                  <Scissors size={24} />
               </div>
               <h3 className="text-xl font-bold mb-3">You Edit, We Pay</h3>
               <p className="text-gray-400 leading-relaxed">Download raw footage from brands like Yassir. Add your creative touch. Post it on your TikTok or Reel.</p>
            </div>
             <div className="p-6 rounded-3xl bg-surface border border-white/5 hover:border-primary/30 transition-colors">
               <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center text-green-500 mb-6">
                  <DollarSign size={24} />
               </div>
               <h3 className="text-xl font-bold mb-3">Guaranteed Payouts</h3>
               <p className="text-gray-400 leading-relaxed">No "collab" or "free product". We pay real money (DZD) directly to your CCP or Baridimob account.</p>
            </div>
             <div className="p-6 rounded-3xl bg-surface border border-white/5 hover:border-primary/30 transition-colors">
               <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center text-purple-500 mb-6">
                  <Smartphone size={24} />
               </div>
               <h3 className="text-xl font-bold mb-3">No Influencer Status</h3>
               <p className="text-gray-400 leading-relaxed">You don't need 100k followers. Even if you have 0 followers, if your video gets views, you get paid.</p>
            </div>
         </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 text-center">
         <h2 className="text-4xl font-bold mb-8">Ready to start?</h2>
         <Button onClick={() => onGetStarted('CREATOR')} size="lg" className="h-16 px-12 text-xl rounded-full shadow-glow">
            Create Free Account
         </Button>
      </section>
    </div>
  );
};