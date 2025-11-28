import React from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { MOCK_CAMPAIGNS } from '../services/mockData';
import { PlusCircle, Edit, Users, Eye, Trash2, PauseCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const ManageCampaigns: React.FC = () => {
  const navigate = useNavigate();
  // Filter mock campaigns to simulate "My Campaigns"
  // In a real app, this would fetch campaigns created by the current user ID
  // For demo, we'll just show the first one as "Mine"
  const myCampaigns = [MOCK_CAMPAIGNS[0]];

  return (
    <div className="space-y-8 animate-slide-up">
       <div className="flex flex-col md:flex-row justify-between items-end gap-4 mb-8">
        <div>
          <h1 className="text-4xl font-display font-bold text-white mb-2">My Campaigns</h1>
          <p className="text-text-muted">Manage the campaigns you've created for your own brand or merch.</p>
        </div>
        <Button onClick={() => navigate('/create-campaign')} className="flex items-center gap-2 px-6 py-4 shadow-glow hover:shadow-glow-lg transition-shadow">
          <PlusCircle size={20} /> Launch New Campaign
        </Button>
      </div>

      {myCampaigns.length === 0 ? (
        <Card className="text-center py-16 flex flex-col items-center">
            <div className="w-20 h-20 bg-surfaceHighlight rounded-full flex items-center justify-center mb-6">
                <PlusCircle size={32} className="text-text-muted" />
            </div>
            <h2 className="text-xl font-bold text-white mb-2">No Active Campaigns</h2>
            <p className="text-text-muted max-w-md mb-8">You haven't launched any campaigns yet. Start promoting your personal brand or products today.</p>
            <Button onClick={() => navigate('/create-campaign')}>Create First Campaign</Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {myCampaigns.map((camp) => (
             <Card key={camp.id} className="group hover:border-primary/30 transition-all duration-300" noPadding>
              <div className="flex flex-col md:flex-row items-center p-2">
                {/* Visual */}
                <div className="w-full md:w-48 h-32 rounded-2xl bg-surfaceHighlight overflow-hidden relative flex-shrink-0 m-2">
                  <img src={camp.mediaAssets[0]} alt={camp.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm">
                    <Button variant="glass" size="sm" className="flex items-center gap-2 rounded-full px-4"><Edit size={14} /> Edit</Button>
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0 p-4">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h3 className="font-bold text-xl truncate text-white group-hover:text-primary transition-colors">{camp.title}</h3>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide flex items-center gap-1 ${camp.status === 'ACTIVE' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-gray-700/50 text-gray-400 border border-gray-600'}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${camp.status === 'ACTIVE' ? 'bg-green-500 animate-pulse' : 'bg-gray-500'}`} />
                      {camp.status}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-4">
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
                        <div className="w-16 h-1.5 bg-surfaceHighlight rounded-full overflow-hidden">
                          <div className="h-full bg-accent" style={{ width: `${(camp.remainingBudget / camp.budget) * 100}%` }} />
                        </div>
                        <span className="text-xs font-bold text-white">{(camp.remainingBudget / camp.budget * 100).toFixed(0)}%</span>
                      </div>
                    </div>
                    <div>
                       <p className="text-[10px] text-text-muted uppercase font-bold tracking-wider mb-1">Platform</p>
                       <p className="text-sm font-bold text-white bg-surfaceHighlight inline-block px-2 py-1 rounded-lg">{camp.platform}</p>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-row md:flex-col gap-2 p-4 border-t md:border-t-0 md:border-l border-border justify-center">
                   <Button variant="secondary" size="icon" title="Pause Campaign" className="rounded-full">
                      <PauseCircle size={18} />
                   </Button>
                   <Button variant="outline" size="icon" title="Delete" className="rounded-full hover:border-red-500 hover:text-red-500">
                      <Trash2 size={18} />
                   </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};