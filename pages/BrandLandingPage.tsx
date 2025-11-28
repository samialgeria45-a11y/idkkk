import React from 'react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { BarChart3, Users, ShieldCheck, ArrowRight, Target, Globe } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { UserRole } from '../types';

interface BrandLandingPageProps {
  onGetStarted: (role: UserRole) => void;
}

export const BrandLandingPage: React.FC<BrandLandingPageProps> = ({ onGetStarted }) => {
  const { dir } = useLanguage();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#050507] text-white font-sans" dir={dir}>
       {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#050507]/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
             <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
              <span className="text-white font-black">S</span>
            </div>
            <span className="font-bold text-lg">Sami Startup <span className="text-xs font-normal text-gray-400 ml-2 border border-white/10 px-2 py-0.5 rounded-full">Business</span></span>
          </div>
          <div className="flex gap-4">
             <button onClick={() => navigate('/')} className="text-sm font-medium text-gray-400 hover:text-white">For Creators</button>
             <Button onClick={() => onGetStarted('BRAND')} variant="secondary" className="border-white/20">
                Login
             </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
         <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-8">
               Scale your brand with <br />
               <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500">
                  User Generated Content.
               </span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-10">
               Sami Startup is the first platform in Algeria that replaces expensive ad agencies with thousands of creative editors. 
               Get authentic, viral content at scale.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
               <Button onClick={() => onGetStarted('BRAND')} size="lg" className="h-14 px-8 text-lg rounded-full bg-blue-600 hover:bg-blue-700 text-white border-none shadow-[0_0_30px_rgba(37,99,235,0.3)]">
                  Start Hiring Creators
               </Button>
               <Button variant="outline" size="lg" className="h-14 px-8 text-lg rounded-full border-white/10 hover:bg-white/5">
                  View Case Studies
               </Button>
            </div>
         </div>
      </section>

      {/* Stats Dashboard Preview */}
      <section className="px-4 pb-24">
         <div className="max-w-6xl mx-auto relative">
            <div className="absolute inset-0 bg-blue-600/20 blur-[100px] -z-10 rounded-full" />
            <div className="bg-[#121215] border border-white/10 rounded-3xl p-2 md:p-4 shadow-2xl">
               {/* Mock Dashboard UI */}
               <div className="bg-[#0E0E10] rounded-2xl border border-white/5 overflow-hidden">
                  <div className="flex items-center justify-between p-6 border-b border-white/5">
                     <div className="flex gap-8">
                        <div>
                           <p className="text-gray-500 text-xs uppercase font-bold tracking-wider mb-1">Total Views</p>
                           <p className="text-2xl font-bold text-white">2.4M</p>
                        </div>
                        <div>
                           <p className="text-gray-500 text-xs uppercase font-bold tracking-wider mb-1">Cost Per View</p>
                           <p className="text-2xl font-bold text-green-500">0.4 DZD</p>
                        </div>
                         <div>
                           <p className="text-gray-500 text-xs uppercase font-bold tracking-wider mb-1">Active Creators</p>
                           <p className="text-2xl font-bold text-white">842</p>
                        </div>
                     </div>
                     <div className="px-4 py-2 bg-blue-600/10 text-blue-500 rounded-lg text-sm font-bold">
                        Live Campaign
                     </div>
                  </div>
                  <div className="h-64 bg-gradient-to-b from-[#18181B] to-[#0E0E10] flex items-end justify-around px-6 pb-0 pt-12 gap-2">
                     {[40, 65, 50, 80, 55, 90, 70, 85, 95, 60, 75, 50].map((h, i) => (
                        <div key={i} className="w-full bg-blue-600/20 rounded-t-lg relative group hover:bg-blue-600/40 transition-colors" style={{ height: `${h}%` }}>
                           <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-white text-black text-xs font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                              {h * 1000} Views
                           </div>
                        </div>
                     ))}
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Value Props */}
      <section className="py-24 bg-[#0A0A0C] border-y border-white/5">
         <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
               <div className="space-y-4">
                  <div className="w-12 h-12 bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-500">
                     <Users size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-white">Unlimted Creativity</h3>
                  <p className="text-gray-400">Why hire 1 video editor when you can have 500? Get diverse content styles (memes, cinematic, reviews) for one budget.</p>
               </div>
               <div className="space-y-4">
                  <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-500">
                     <Target size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-white">Performance Based</h3>
                  <p className="text-gray-400">Stop paying for "reach" that doesn't convert. With our CPM model, you only pay for verified views on content that works.</p>
               </div>
               <div className="space-y-4">
                  <div className="w-12 h-12 bg-teal-500/10 rounded-xl flex items-center justify-center text-teal-500">
                     <ShieldCheck size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-white">Brand Safety AI</h3>
                  <p className="text-gray-400">Our system automatically filters duplicate uploads, checks for brand safety, and verifies ownership before you pay a dinar.</p>
               </div>
            </div>
         </div>
      </section>

      {/* CTA */}
      <section className="py-32 text-center px-6">
         <h2 className="text-3xl md:text-5xl font-bold mb-6">Join Yassir, Condor, and 50+ Brands.</h2>
         <p className="text-gray-400 mb-10 max-w-xl mx-auto">Create your company profile today and launch your first campaign in under 10 minutes.</p>
         <Button onClick={() => onGetStarted('BRAND')} size="lg" className="h-16 px-12 text-xl rounded-full bg-white text-black hover:bg-gray-200 border-none">
            Create Company Account
         </Button>
      </section>
    </div>
  );
};