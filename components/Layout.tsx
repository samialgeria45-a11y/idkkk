import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Compass, MessageSquare, Bell, Wallet, User as UserIcon, PlusCircle, LogOut, Globe, Search, Menu, Zap } from 'lucide-react';
import { UserRole } from '../types';
import { Button } from './ui/Button';
import { useLanguage } from '../contexts/LanguageContext';

interface LayoutProps {
  children: React.ReactNode;
  userRole?: UserRole;
  onLogout: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, userRole, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t, language, setLanguage } = useLanguage();

  const isBrand = userRole === 'BRAND';

  const NavItem = ({ icon: Icon, label, path, isActiveOverride }: { icon: any, label: string, path: string, isActiveOverride?: boolean }) => {
    const isActive = isActiveOverride || location.pathname === path;
    return (
      <button
        onClick={() => navigate(path)}
        className={`flex items-center gap-3 px-4 py-3 w-full rounded-xl transition-all duration-200 group relative overflow-hidden ${
          isActive 
            ? 'bg-surfaceHighlight text-white font-medium shadow-inner' 
            : 'text-text-muted hover:text-white hover:bg-surfaceHighlight/50'
        }`}
      >
        <Icon size={20} strokeWidth={isActive ? 2.5 : 2} className={isActive ? "text-primary" : "group-hover:text-white transition-colors"} />
        <span className="text-sm font-medium tracking-wide">{label}</span>
        {isActive && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-primary rounded-r-full" />}
      </button>
    );
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ar' : 'en');
  };

  return (
    <div className="min-h-screen bg-[#0E0E10] flex flex-col md:flex-row text-text-main font-sans selection:bg-primary/30">
      {/* Desktop Sidebar - Whop Style */}
      <aside className="hidden md:flex w-[280px] flex-col fixed inset-y-0 start-0 bg-black border-e border-[#27272A] z-50">
        
        {/* Header */}
        <div className="h-20 flex items-center px-6 cursor-pointer hover:opacity-80 transition-opacity" onClick={() => navigate('/')}>
           <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-[0_0_15px_rgba(0,209,255,0.3)]">
              <span className="text-black font-black text-xl">S</span>
            </div>
          <span className="font-bold text-xl tracking-tight text-white ms-3">Sami Startup</span>
        </div>

        <div className="flex-1 px-4 py-2 overflow-y-auto custom-scrollbar space-y-6">
          
          {/* Main Nav */}
          <div className="space-y-1">
            <NavItem icon={LayoutDashboard} label={isBrand ? "Dashboard" : "Overview"} path="/" />
            {!isBrand && <NavItem icon={Compass} label="Marketplace" path="/marketplace" />}
            <NavItem icon={Wallet} label={isBrand ? "Campaigns" : "Monetize"} path={isBrand ? "/create-campaign" : "/my-campaigns"} />
            <NavItem icon={MessageSquare} label="Messages" path="/messages" />
            <NavItem icon={Bell} label="Notifications" path="/notifications" />
            <NavItem icon={UserIcon} label="Profile" path="/profile" />
          </div>

          {/* Your Campaigns Section */}
          <div className="pt-4 border-t border-[#27272A]">
             <div className="flex items-center justify-between px-4 mb-3">
                <span className="text-xs font-bold text-text-muted uppercase tracking-wider">
                  {isBrand ? "Active Campaigns" : "My Activities"}
                </span>
                <button className="text-text-muted hover:text-white transition-colors p-1 rounded-md hover:bg-surfaceHighlight">
                  <PlusCircle size={14} />
                </button>
             </div>
             
             <div className="space-y-1">
                <button onClick={() => navigate('/create-campaign')} className="flex items-center gap-3 px-4 py-2.5 w-full text-left text-text-muted hover:text-white hover:bg-surfaceHighlight/30 rounded-xl transition-all group">
                   <div className="w-8 h-8 rounded-lg bg-surfaceHighlight border border-[#27272A] flex items-center justify-center group-hover:border-primary/50 transition-colors">
                      <Zap size={14} className="group-hover:text-primary transition-colors" />
                   </div>
                   <span className="text-sm font-medium truncate">New Campaign</span>
                </button>
             </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-[#27272A] space-y-2 bg-black/50 backdrop-blur-sm">
          <button 
             onClick={toggleLanguage}
             className="flex items-center gap-3 px-4 py-2.5 text-text-muted hover:text-white w-full hover:bg-surfaceHighlight/50 rounded-xl transition-all"
          >
             <Globe size={18} />
             <span className="font-medium text-sm">{language === 'en' ? 'العربية' : 'English'}</span>
          </button>
          
          <button 
            onClick={onLogout}
            className="flex items-center gap-3 px-4 py-2.5 text-text-muted hover:text-red-400 w-full hover:bg-surfaceHighlight/50 rounded-xl transition-all group"
          >
            <LogOut size={18} className="group-hover:-translate-x-1 transition-transform rtl:group-hover:translate-x-1" />
            <span className="font-medium text-sm">{t.common.logout}</span>
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-black/90 backdrop-blur-xl border-b border-[#27272A] z-50 flex items-center justify-between px-4">
         <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-black font-black text-lg">S</span>
            </div>
            <span className="font-bold text-lg text-white">Sami</span>
         </div>
         <Button variant="ghost" size="icon" className="text-white"><Menu /></Button>
      </div>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-[#0E0E10]/95 backdrop-blur-lg border-t border-[#27272A] z-50 pb-safe">
        <div className="flex justify-around items-center h-16 px-2">
           <button onClick={() => navigate('/')} className={`flex flex-col items-center gap-1 p-2 rounded-lg min-w-[64px] ${location.pathname === '/' ? 'text-primary' : 'text-text-muted'}`}>
              <LayoutDashboard size={22} strokeWidth={location.pathname === '/' ? 2.5 : 2} />
              <span className="text-[10px] font-medium">Home</span>
           </button>
           <button onClick={() => navigate('/marketplace')} className={`flex flex-col items-center gap-1 p-2 rounded-lg min-w-[64px] ${location.pathname === '/marketplace' ? 'text-primary' : 'text-text-muted'}`}>
              <Compass size={22} strokeWidth={location.pathname === '/marketplace' ? 2.5 : 2} />
              <span className="text-[10px] font-medium">Explore</span>
           </button>
           <button onClick={() => navigate('/create-campaign')} className={`flex flex-col items-center gap-1 p-2 rounded-lg min-w-[64px] ${location.pathname === '/create-campaign' ? 'text-primary' : 'text-text-muted'}`}>
              <PlusCircle size={22} strokeWidth={location.pathname === '/create-campaign' ? 2.5 : 2} />
              <span className="text-[10px] font-medium">Create</span>
           </button>
           <button onClick={() => navigate('/profile')} className={`flex flex-col items-center gap-1 p-2 rounded-lg min-w-[64px] ${location.pathname === '/profile' ? 'text-primary' : 'text-text-muted'}`}>
              <UserIcon size={22} strokeWidth={location.pathname === '/profile' ? 2.5 : 2} />
              <span className="text-[10px] font-medium">Profile</span>
           </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 md:ms-[280px] w-full min-h-screen pt-20 md:pt-0 pb-20 md:pb-0 px-4 md:px-8 py-8">
        <div className="max-w-[1600px] mx-auto h-full">
           {children}
        </div>
      </main>
    </div>
  );
};