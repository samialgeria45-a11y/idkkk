import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Switch } from '../components/ui/Switch';
import { MOCK_USER_CREATOR } from '../services/mockData';
import { Pencil, MapPin, ExternalLink } from 'lucide-react';

export const Profile: React.FC = () => {
  const [formData, setFormData] = useState({
    username: 'storedz',
    email: '213storedz@gmail.com',
    phone: '',
  });

  const [privacySettings, setPrivacySettings] = useState({
    showJoined: true,
    showOwned: true,
    showLocation: true,
    showEarnings: true,
  });

  return (
    <div className="max-w-3xl mx-auto pb-24">
      <h1 className="text-3xl font-display font-bold text-white mb-8">Account settings</h1>

      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Main Form Area */}
        <div className="flex-1 space-y-8">
          
          {/* Avatar Section */}
          <div className="flex items-center gap-4">
             <div className="w-20 h-20 rounded-full bg-orange-500 border-4 border-surfaceHighlight overflow-hidden shadow-xl">
               <img 
                 src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
                 alt="Avatar" 
                 className="w-full h-full object-cover" 
               />
             </div>
             <div>
               <h2 className="text-xl font-bold text-white">213 Store</h2>
               <p className="text-text-muted">@{formData.username}</p>
             </div>
          </div>

          {/* Input Fields */}
          <div className="space-y-6">
            
            {/* Username */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-text-muted">Nom d'utilisateur</label>
              <div className="relative group">
                <input
                  type="text"
                  value={formData.username}
                  onChange={(e) => setFormData({...formData, username: e.target.value})}
                  className="w-full bg-background border border-border rounded-xl px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all pr-10"
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-text-muted">E-mail</label>
              <div className="relative group">
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-surfaceHighlight/30 border border-border rounded-xl px-4 py-3 text-white/70 focus:border-primary outline-none transition-all pr-10"
                  readOnly
                />
                <Pencil size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted cursor-pointer hover:text-white" />
              </div>
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-text-muted">Numéro de téléphone</label>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2 border-r border-gray-700 pr-3">
                   <img src="https://flagcdn.com/w20/dz.png" alt="DZ" className="w-5 rounded-sm" />
                </div>
                <input
                  type="tel"
                  placeholder="Aucun numéro de téléphone configuré"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full bg-surfaceHighlight/30 border border-border rounded-xl pl-20 pr-10 py-3 text-white focus:border-primary outline-none transition-all placeholder:text-gray-600"
                />
                <Pencil size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted cursor-pointer hover:text-white" />
              </div>
            </div>

          </div>

          <div className="w-full h-px bg-border my-8" />

          {/* Privacy Settings */}
          <div className="space-y-6">
            <div className="mb-4">
              <h3 className="text-lg font-bold text-white">Que peuvent voir les gens dans votre profil ?</h3>
              <p className="text-sm text-text-muted mt-1">Tout ce que vous masquez ici ne sera pas visible pour les autres.</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-white font-medium">Campagnes rejointes</span>
                <Switch 
                  checked={privacySettings.showJoined} 
                  onCheckedChange={(c) => setPrivacySettings({...privacySettings, showJoined: c})} 
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white font-medium">Campagnes créées</span>
                <Switch 
                  checked={privacySettings.showOwned} 
                  onCheckedChange={(c) => setPrivacySettings({...privacySettings, showOwned: c})} 
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white font-medium">Localisation approximative</span>
                <Switch 
                  checked={privacySettings.showLocation} 
                  onCheckedChange={(c) => setPrivacySettings({...privacySettings, showLocation: c})} 
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white font-medium">Gains</span>
                <Switch 
                  checked={privacySettings.showEarnings} 
                  onCheckedChange={(c) => setPrivacySettings({...privacySettings, showEarnings: c})} 
                />
              </div>
            </div>
          </div>

        </div>

        {/* Right Sidebar (Settings Nav) - Optional Visual Match */}
        <div className="hidden lg:block w-64 space-y-2">
           <div className="p-4 bg-surface rounded-xl border border-border">
              <h4 className="font-bold text-sm text-text-muted uppercase tracking-wider mb-3">Settings</h4>
              <ul className="space-y-1">
                 <li className="px-3 py-2 bg-primary/10 text-primary rounded-lg font-medium text-sm cursor-pointer">General</li>
                 <li className="px-3 py-2 text-text-muted hover:text-white hover:bg-surfaceHighlight rounded-lg text-sm cursor-pointer transition-colors flex items-center justify-between">
                    Connected accounts <ExternalLink size={12} />
                 </li>
                 <li className="px-3 py-2 text-text-muted hover:text-white hover:bg-surfaceHighlight rounded-lg text-sm cursor-pointer transition-colors">Security & Privacy</li>
                 <li className="px-3 py-2 text-text-muted hover:text-white hover:bg-surfaceHighlight rounded-lg text-sm cursor-pointer transition-colors flex items-center justify-between">
                    Payment methods <ExternalLink size={12} />
                 </li>
                 <li className="px-3 py-2 text-text-muted hover:text-white hover:bg-surfaceHighlight rounded-lg text-sm cursor-pointer transition-colors">Balance</li>
                 <li className="px-3 py-2 text-text-muted hover:text-white hover:bg-surfaceHighlight rounded-lg text-sm cursor-pointer transition-colors">Resolution center</li>
              </ul>
              
              <div className="mt-8 pt-4 border-t border-border">
                  <div className="px-3 py-2 text-red-400 hover:bg-red-400/10 rounded-lg text-sm cursor-pointer transition-colors flex items-center gap-2">
                      <ExternalLink size={14} className="rotate-180" /> Se déconnecter
                  </div>
              </div>
           </div>
        </div>
      </div>

      {/* Floating Save Bar */}
      <div className="fixed bottom-0 left-0 right-0 md:left-72 bg-[#0E0E10]/80 backdrop-blur-xl border-t border-border p-4 z-40">
        <div className="max-w-3xl mx-auto flex justify-end">
          <Button className="w-full md:w-auto px-8 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl h-12 shadow-lg shadow-blue-600/20">
            Enregistrer
          </Button>
        </div>
      </div>
    </div>
  );
};