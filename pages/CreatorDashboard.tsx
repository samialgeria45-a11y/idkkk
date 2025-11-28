import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { MOCK_CAMPAIGNS, MOCK_SUBMISSIONS, MOCK_USER_CREATOR } from '../services/mockData';
import { TrendingUp, Wallet, ArrowRight, Crown, PlusCircle, Activity } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, AreaChart, Area } from 'recharts';
import { useNavigate } from 'react-router-dom';

const data = [
  { name: 'Mon', views: 4000 },
  { name: 'Tue', views: 3000 },
  { name: 'Wed', views: 2000 },
  { name: 'Thu', views: 2780 },
  { name: 'Fri', views: 1890 },
  { name: 'Sat', views: 2390 },
  { name: 'Sun', views: 3490 },
];

export const CreatorDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [submissions] = useState(MOCK_SUBMISSIONS);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-4 pb-4 border-b border-white/5">
        <div>
          <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-2">Dashboard</h1>
          <p className="text-text-muted">Welcome back, <span className="text-white font-medium">{MOCK_USER_CREATOR.name}</span>. Ready to create?</p>
        </div>
        <Button onClick={() => navigate('/marketplace')} className="bg-primary text-background font-bold px-6 shadow-glow hover:scale-105 transition-transform">
          Find Campaigns <ArrowRight size={18} className="ml-2" />
        </Button>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        {/* Main Balance Card - Large */}
        <Card className="md:col-span-2 relative overflow-hidden bg-gradient-to-br from-[#18181B] to-[#0E0E10] border-0 ring-1 ring-white/10" hoverScale>
          <div className="absolute right-0 top-0 w-64 h-64 bg-primary/10 blur-[80px] rounded-full pointer-events-none" />
          <div className="relative z-10 flex flex-col justify-between h-full min-h-[160px]">
            <div className="flex items-center gap-2 text-text-muted mb-2">
              <div className="p-1.5 bg-white/5 rounded-md"><Wallet size={16} /></div>
              <span className="font-medium text-sm tracking-wide uppercase">Available Balance</span>
            </div>
            <div>
              <h2 className="text-5xl font-display font-bold text-white tracking-tight">
                {MOCK_USER_CREATOR.walletBalance.toLocaleString()} <span className="text-2xl text-text-muted font-normal">DZD</span>
              </h2>
              <div className="mt-4 inline-flex items-center px-3 py-1 rounded-full bg-green-500/10 text-green-500 text-xs font-bold border border-green-500/20">
                <TrendingUp size={12} className="mr-1.5" />
                +12.5% this week
              </div>
            </div>
          </div>
        </Card>

        {/* Quick Stats - Vertical Stack */}
        <Card className="flex flex-col justify-center border-white/5" hoverScale>
          <div className="flex items-center gap-3 mb-3">
             <div className="p-2 bg-blue-500/10 text-blue-500 rounded-lg border border-blue-500/20">
                <EyeIcon />
             </div>
             <span className="text-text-muted font-medium text-sm">Total Views</span>
          </div>
          <h3 className="text-3xl font-bold font-display text-white">45.2K</h3>
          <div className="mt-4 h-1.5 w-full bg-surfaceHighlight rounded-full overflow-hidden">
             <div className="h-full bg-blue-500 w-[70%]" />
          </div>
        </Card>

        {/* Best Clipper Spotlight */}
        <Card className="relative overflow-hidden group hover:border-yellow-500/30 transition-colors cursor-pointer border-white/5" hoverScale>
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 to-transparent pointer-events-none" />
          <div className="relative z-10 h-full flex flex-col justify-between">
             <div className="flex justify-between items-start">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-yellow-500/20 text-yellow-500 rounded-lg">
                      <Crown size={16} />
                  </div>
                  <span className="text-xs font-bold text-yellow-500 uppercase tracking-wide">Top Clipper</span>
                </div>
                <div className="text-[10px] bg-yellow-500/10 px-2 py-0.5 rounded text-yellow-500 font-bold">#1</div>
             </div>
             
             <div className="flex items-center gap-3 mt-4">
                <div className="w-10 h-10 rounded-full bg-yellow-500/20 p-0.5 border border-yellow-500/30">
                   <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Amine" className="w-full h-full rounded-full" />
                </div>
                <div>
                   <p className="text-sm font-bold text-white leading-none">Amine Tech</p>
                   <p className="text-[10px] text-text-muted mt-1">185k DZD Earned</p>
                </div>
             </div>
          </div>
        </Card>

        {/* Graph Area - Wide */}
        <Card className="md:col-span-3 min-h-[350px] border-white/5">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold flex items-center gap-2">
               <Activity size={18} className="text-primary" /> Performance
            </h3>
            <select className="bg-surfaceHighlight border border-border text-xs rounded-lg px-3 py-1.5 outline-none text-text-muted font-medium hover:text-white cursor-pointer transition-colors">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00D1FF" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#00D1FF" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272A" vertical={false} />
                <XAxis dataKey="name" stroke="#52525B" tick={{fill: '#71717A', fontSize: 12}} axisLine={false} tickLine={false} dy={10} />
                <YAxis stroke="#52525B" tick={{fill: '#71717A', fontSize: 12}} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#18181B', border: '1px solid #27272A', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.5)' }}
                  itemStyle={{ color: '#fff' }}
                  cursor={{ stroke: '#00D1FF', strokeWidth: 1, strokeDasharray: '4 4' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="views" 
                  stroke="#00D1FF" 
                  strokeWidth={3} 
                  fillOpacity={1} 
                  fill="url(#colorViews)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Recent Activity List - Tall */}
        <Card className="md:col-span-1 md:row-span-1 flex flex-col border-white/5 h-full">
          <div className="flex items-center justify-between mb-4">
             <h3 className="text-lg font-bold">Recent</h3>
             <Button variant="ghost" size="sm" className="h-6 text-xs text-text-muted hover:text-white px-2">View All</Button>
          </div>
          
          <div className="space-y-2 flex-1 overflow-y-auto pr-1 custom-scrollbar">
            {submissions.map((sub) => {
               const campaign = MOCK_CAMPAIGNS.find(c => c.id === sub.campaignId);
               return (
                <div key={sub.id} className="p-3 bg-surfaceHighlight/30 rounded-xl hover:bg-surfaceHighlight/60 transition-all border border-transparent cursor-pointer group">
                  <div className="flex justify-between items-start mb-1">
                    <span className="font-bold text-sm text-white group-hover:text-primary transition-colors line-clamp-1">{campaign?.brandName}</span>
                    <span className={`w-1.5 h-1.5 rounded-full ${sub.status === 'VERIFIED' ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]' : 'bg-yellow-500'}`} />
                  </div>
                  <p className="text-[11px] text-text-muted mb-2 line-clamp-1 font-medium">{campaign?.title}</p>
                  <div className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-wider text-gray-500">
                    <span className="text-green-400">{sub.earnings.toLocaleString()} DZD</span>
                  </div>
                </div>
               );
            })}
          </div>
          
          {/* New Promo for Influencer Campaigns */}
          <div className="mt-4 pt-4 border-t border-white/5">
             <div className="p-4 bg-gradient-to-r from-primary/5 to-blue-500/5 rounded-xl border border-primary/20 text-center hover:border-primary/40 transition-colors">
                <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center mx-auto mb-2 text-primary">
                  <PlusCircle size={16} />
                </div>
                <h4 className="font-bold text-xs text-white mb-1">Own a Brand?</h4>
                <Button size="sm" variant="ghost" className="w-full text-xs h-7 text-primary hover:text-white" onClick={() => navigate('/create-campaign')}>
                   Launch Campaign
                </Button>
             </div>
          </div>
        </Card>

      </div>
    </div>
  );
};

const EyeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
);