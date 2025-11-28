import React from 'react';
import { MOCK_CAMPAIGNS } from '../services/mockData';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Search, Zap, Sparkles, Monitor, ShoppingBag, Gamepad2, Pizza, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Marketplace: React.FC = () => {
  const navigate = useNavigate();

  const categories = [
    { name: 'Tech & Gaming', icon: Gamepad2, image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800' },
    { name: 'Food & Dining', icon: Pizza, image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800' },
    { name: 'Fashion', icon: ShoppingBag, image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=800' },
    { name: 'Electronics', icon: Monitor, image: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&q=80&w=800' },
    { name: 'Software', icon: Zap, image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=800' },
    { name: 'Lifestyle', icon: Sparkles, image: 'https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&q=80&w=800' },
  ];

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header Section */}
      <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-8 pt-4">
        
        {/* Top Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2">
           <Button variant="secondary" size="sm" className="rounded-full px-4 border border-white/10 bg-white/5 hover:bg-white/10 h-8 text-xs font-medium">
              <Sparkles size={12} className="mr-1.5 text-yellow-400" /> Trending
           </Button>
           <Button variant="secondary" size="sm" className="rounded-full px-4 border border-white/10 bg-white/5 hover:bg-white/10 h-8 text-xs font-medium">
              <Zap size={12} className="mr-1.5 text-primary" /> Fast Payouts
           </Button>
           <Button variant="secondary" size="sm" className="rounded-full px-4 border border-white/10 bg-white/5 hover:bg-white/10 h-8 text-xs font-medium">
              <Monitor size={12} className="mr-1.5 text-purple-400" /> Tech Only
           </Button>
        </div>

        {/* Hero Text */}
        <div className="space-y-3">
           <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-white">
             Marketplace
           </h1>
           <p className="text-lg text-text-muted">Find the perfect campaign and start earning today.</p>
        </div>

        {/* Search Bar */}
        <div className="w-full max-w-xl relative group z-10">
           <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-2xl opacity-0 group-focus-within:opacity-50 transition-opacity duration-500" />
           <div className="relative flex items-center bg-[#18181B] border border-[#27272A] rounded-2xl px-5 py-3.5 shadow-xl transition-all group-focus-within:border-primary/50 group-focus-within:ring-1 group-focus-within:ring-primary/50">
              <Search className="text-gray-500 mr-3" size={20} />
              <input 
                 type="text" 
                 placeholder="Search brands, categories, or keywords..." 
                 className="bg-transparent border-none outline-none text-base text-white w-full placeholder:text-gray-600 font-medium"
              />
              <div className="hidden md:flex items-center gap-1 text-xs text-gray-600 border border-gray-800 rounded px-2 py-1">
                 <span className="font-mono">⌘</span> K
              </div>
           </div>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="space-y-4">
         <div className="flex items-center justify-between px-1">
            <h2 className="text-lg font-bold text-white">Browse Categories</h2>
         </div>
         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat, idx) => (
               <div 
                  key={idx} 
                  className="group relative h-36 rounded-2xl overflow-hidden cursor-pointer border border-white/5 hover:border-primary/50 transition-all duration-300 hover:scale-[1.02] shadow-lg"
               >
                  <img src={cat.image} alt={cat.name} className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-60 transition-opacity duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                  <div className="absolute bottom-4 left-4 z-10">
                     <div className="mb-1 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                        <cat.icon size={16} className="text-primary" />
                     </div>
                     <p className="font-bold text-white text-sm md:text-base leading-tight group-hover:text-primary transition-colors">{cat.name}</p>
                  </div>
               </div>
            ))}
         </div>
      </div>

      {/* Featured Campaigns */}
      <div className="space-y-4 pb-12">
         <div className="flex items-center justify-between px-1">
            <h2 className="text-lg font-bold text-white">Featured Campaigns</h2>
            <Button variant="ghost" className="text-sm h-8 text-text-muted hover:text-white">View all <ArrowRight size={14} className="ml-1" /></Button>
         </div>
         
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {MOCK_CAMPAIGNS.map((camp) => (
               <div 
                  key={camp.id} 
                  onClick={() => navigate(`/campaign/${camp.id}`)} 
                  className="flex flex-col h-full bg-[#18181B] rounded-2xl overflow-hidden border border-[#27272A] hover:border-primary/50 transition-all cursor-pointer group hover:-translate-y-1 hover:shadow-glow"
               >
                  {/* Image Header */}
                  <div className="h-44 bg-surfaceHighlight relative overflow-hidden shrink-0">
                     <img src={camp.mediaAssets[0]} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt={camp.title} />
                     <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                     <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-md text-[10px] font-bold px-2.5 py-1 rounded-md text-white border border-white/10 shadow-sm flex items-center gap-1">
                        <Zap size={10} className="text-primary" fill="currentColor" /> {camp.cpm} DZD CPM
                     </div>
                  </div>
                  
                  {/* Content Body - Grows to fill space */}
                  <div className="p-5 flex flex-col flex-1">
                     <div className="flex items-center gap-2 mb-3">
                        <div className="w-6 h-6 rounded bg-primary flex items-center justify-center text-[10px] font-black text-black shadow-sm">{camp.brandName[0]}</div>
                        <span className="text-xs font-medium text-text-muted">{camp.brandName}</span>
                     </div>
                     
                     <h3 className="font-bold text-white leading-snug mb-2 line-clamp-2 text-lg group-hover:text-primary transition-colors">
                        {camp.title}
                     </h3>
                     
                     <p className="text-xs text-gray-500 line-clamp-2 mb-4 flex-1">
                        {camp.description}
                     </p>
                     
                     {/* Footer aligned to bottom */}
                     <div className="flex items-center justify-between pt-3 border-t border-white/5 mt-auto">
                        <span className="text-xs font-medium text-gray-400 px-2 py-1 rounded bg-white/5 border border-white/5">{camp.platform}</span>
                        <div className="flex items-center gap-1.5 text-xs font-bold text-green-400">
                           <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                           Active
                        </div>
                     </div>
                  </div>
               </div>
            ))}
         </div>
      </div>
    </div>
  );
};