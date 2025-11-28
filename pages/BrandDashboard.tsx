import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { MOCK_USER_BRAND, MOCK_CAMPAIGNS } from '../services/mockData';
import { PlusCircle, Users, Eye, Settings, PauseCircle, Edit, TrendingUp, DollarSign, Activity, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const statsData = [
  { name: 'Mon', views: 12000, spend: 4500 },
  { name: 'Tue', views: 19000, spend: 7200 },
  { name: 'Wed', views: 15000, spend: 5800 },
  { name: 'Thu', views: 24000, spend: 9100 },
  { name: 'Fri', views: 32000, spend: 12400 },
  { name: 'Sat', views: 38000, spend: 14800 },
  { name: 'Sun', views: 45000, spend: 18000 },
];

export const BrandDashboard: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
       <div className="flex flex-col md:flex-row justify-between items-end gap-4 mb-8 pb-4 border-b border-white/5">
        <div>
          <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-2">Company Dashboard</h1>
          <p className="text-text-muted">Welcome, <span className="text-white font-medium">{MOCK_USER_BRAND.name}</span>. Track your growth.</p>
        </div>
        <Button onClick={() => navigate('/create-campaign')} className="flex items-center gap-2 px-6 py-3 shadow-glow hover:scale-105 transition-transform">
          <PlusCircle size={18} /> New Campaign
        </Button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
           { icon: DollarSign, label: "Total Spent", value: "450k", unit: "DZD", color: "text-primary", bg: "bg-primary/10", border: "border-primary" },
           { icon: Eye, label: "Total Views", value: "1.2M", unit: "", color: "text-secondary", bg: "bg-secondary/10", border: "border-secondary" },
           { icon: Users, label: "Creators", value: "84", unit: "Active", color: "text-green-500", bg: "bg-green-500/10", border: "border-green-500" },
           { icon: TrendingUp, label: "Avg CPM", value: "420", unit: "DZD", color: "text-purple-500", bg: "bg-purple-500/10", border: "border-purple-500" }
        ].map((stat, i) => (
           <Card key={i} className={`relative overflow-hidden group hover:bg-surfaceHighlight/30 transition-colors h-32 flex flex-col justify-center border-l-4 ${stat.border}`} hoverScale>
             <div className="flex items-center gap-3 mb-2">
                <div className={`p-1.5 rounded-lg ${stat.bg} ${stat.color}`}><stat.icon size={16} /></div>
                <p className="text-text-muted text-xs uppercase tracking-wider font-bold">{stat.label}</p>
             </div>
             <h2 className="text-3xl font-bold font-display text-white">
                {stat.value} <span className="text-sm text-text-muted font-normal">{stat.unit}</span>
             </h2>
           </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Analytics Chart */}
        <Card className="lg:col-span-2 min-h-[400px] border-white/5">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Activity className="text-primary" size={20} /> Impact Analysis
              </h3>
              <p className="text-sm text-text-muted mt-1">Views vs Spend over last 7 days</p>
            </div>
            <select className="bg-surfaceHighlight border border-border text-xs rounded-lg px-3 py-1.5 outline-none text-text-muted hover:text-white transition-colors cursor-pointer">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={statsData}>
                <defs>
                  <linearGradient id="colorSpend" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00D1FF" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#00D1FF" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22C55E" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#22C55E" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272A" vertical={false} />
                <XAxis dataKey="name" stroke="#52525B" tick={{fill: '#71717A', fontSize: 12}} axisLine={false} tickLine={false} dy={10} />
                <YAxis stroke="#52525B" tick={{fill: '#71717A', fontSize: 12}} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#18181B', border: '1px solid #27272A', borderRadius: '12px' }}
                  itemStyle={{ color: '#fff' }}
                  cursor={{ stroke: '#fff', strokeWidth: 1, strokeOpacity: 0.1 }}
                />
                <Area type="monotone" dataKey="views" stroke="#22C55E" strokeWidth={3} fillOpacity={1} fill="url(#colorViews)" />
                <Area type="monotone" dataKey="spend" stroke="#00D1FF" strokeWidth={3} fillOpacity={1} fill="url(#colorSpend)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Live Submissions Feed */}
        <Card className="flex flex-col border-white/5 h-full">
           <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white">Live Feed</h3>
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
           </div>
           
           <div className="flex-1 space-y-3 overflow-y-auto pr-1 custom-scrollbar max-h-[320px]">
             {[1, 2, 3, 4, 5, 6].map((_, i) => (
               <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-surfaceHighlight/30 border border-transparent hover:border-primary/30 transition-all cursor-pointer group">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 p-[1px] flex-shrink-0">
                     <div className="w-full h-full rounded-full bg-surface overflow-hidden">
                       <img src={`https://picsum.photos/seed/${i + 10}/100`} alt="Avatar" className="w-full h-full object-cover" />
                     </div>
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-white font-medium group-hover:text-primary transition-colors truncate">
                      Amine Tech
                    </p>
                    <p className="text-xs text-text-muted mt-0.5 truncate">Yassir Ramadan • Just now</p>
                  </div>
               </div>
             ))}
           </div>
           <Button variant="ghost" className="w-full mt-auto text-xs uppercase tracking-wide h-10">View All Activity</Button>
        </Card>
      </div>

      {/* Active Campaigns Management */}
      <div>
        <div className="flex justify-between items-center mb-6">
           <h2 className="text-2xl font-bold font-display text-white">Active Campaigns</h2>
           <Button variant="ghost" size="sm" className="hover:text-primary">View Archived <ChevronRight size={16} /></Button>
        </div>
        
        <div className="grid grid-cols-1 gap-4">
          {MOCK_CAMPAIGNS.map((camp, index) => (
            <Card key={camp.id} className="group hover:border-primary/30 transition-all duration-300" noPadding>
              <div className="flex flex-col md:flex-row items-center p-2">
                {/* Visual */}
                <div className="w-full md:w-56 h-36 rounded-xl bg-surfaceHighlight overflow-hidden relative flex-shrink-0 m-2">
                  <img src={camp.mediaAssets[0]} alt={camp.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm">
                    <Button variant="glass" size="sm" className="flex items-center gap-2 rounded-full px-5"><Edit size={14} /> Edit</Button>
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0 p-4">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <h3 className="font-bold text-xl truncate text-white group-hover:text-primary transition-colors">{camp.title}</h3>
                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide flex items-center gap-1.5 ${camp.status === 'ACTIVE' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-gray-700/50 text-gray-400 border border-gray-600'}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${camp.status === 'ACTIVE' ? 'bg-green-500 animate-pulse' : 'bg-gray-500'}`} />
                      {camp.status}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div>
                      <p className="text-[10px] text-text-muted uppercase font-bold tracking-wider mb-1">Creators</p>
                      <p className="text-lg font-bold text-white flex items-center gap-2">
                        <Users size={16} className="text-primary" /> 24
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-text-muted uppercase font-bold tracking-wider mb-1">Views</p>
                      <p className="text-lg font-bold text-white flex items-center gap-2">
                        <Eye size={16} className="text-secondary" /> 154k
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-text-muted uppercase font-bold tracking-wider mb-1">Budget Left</p>
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-1.5 bg-surfaceHighlight rounded-full overflow-hidden">
                          <div className="h-full bg-accent" style={{ width: `${(camp.remainingBudget / camp.budget) * 100}%` }} />
                        </div>
                        <span className="text-xs font-bold text-white">{(camp.remainingBudget / camp.budget * 100).toFixed(0)}%</span>
                      </div>
                    </div>
                    <div>
                       <p className="text-[10px] text-text-muted uppercase font-bold tracking-wider mb-1">Platform</p>
                       <p className="text-sm font-bold text-white bg-surfaceHighlight inline-block px-2.5 py-1 rounded-lg border border-white/5">{camp.platform}</p>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-row md:flex-col gap-2 p-4 border-t md:border-t-0 md:border-l border-white/5 justify-center bg-black/20 md:bg-transparent w-full md:w-auto">
                   <Button variant="secondary" size="icon" title="Pause Campaign" className="rounded-full w-10 h-10 hover:bg-white/10">
                      <PauseCircle size={18} />
                   </Button>
                   <Button variant="secondary" size="icon" title="Settings" className="rounded-full w-10 h-10 hover:bg-white/10">
                      <Settings size={18} />
                   </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};