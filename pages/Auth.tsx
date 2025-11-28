import React, { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { UserRole } from '../types';
import { ArrowLeft, User, Building2, ChevronRight, Camera, AtSign, Check, Smartphone, Mail, Lock, Sparkles, ArrowRight, Globe } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface AuthProps {
  onLogin: (role: UserRole) => void;
  onBack?: () => void;
  initialRole?: UserRole;
}

type WizardStep = 'ROLE' | 'INFO' | 'USERNAME' | 'AVATAR' | 'OTP';

export const Auth: React.FC<AuthProps> = ({ onLogin, onBack, initialRole }) => {
  const { t, language, setLanguage, dir } = useLanguage();
  const [view, setView] = useState<'LOGIN' | 'REGISTER'>('REGISTER');
  
  // If initialRole is provided (e.g. from landing page), start at INFO step and set that role
  const [step, setStep] = useState<WizardStep>(initialRole ? 'INFO' : 'ROLE');
  const [role, setRole] = useState<UserRole>(initialRole || 'CREATOR');
  
  // Form Data
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    username: '',
    avatarColor: 'bg-orange-500',
    avatarEmoji: '🦊'
  });

  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Constants
  const AVATAR_COLORS = [
    'bg-red-500', 'bg-orange-500', 'bg-amber-500', 
    'bg-green-500', 'bg-emerald-500', 'bg-teal-500',
    'bg-cyan-500', 'bg-blue-500', 'bg-indigo-500', 
    'bg-violet-500', 'bg-purple-500', 'bg-fuchsia-500', 
    'bg-pink-500', 'bg-rose-500', 'bg-gray-500'
  ];

  const EMOJIS = ['🦊', '🚀', '⚡', '🔥', '💎', '🎮', '🎧', '📸', '🇩🇿', '🍟', '💻', '🎨'];

  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;
  const BackIcon = dir === 'rtl' ? ArrowRight : ArrowLeft;

  // Handlers
  const handleNext = () => {
    if (step === 'ROLE') setStep('INFO');
    else if (step === 'INFO') setStep('USERNAME');
    else if (step === 'USERNAME') setStep('AVATAR');
    else if (step === 'AVATAR') handleSendOtp();
  };

  const handleSendOtp = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep('OTP');
    }, 1500);
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLogin(role);
    }, 1500);
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ar' : 'en');
  };

  // Render Functions
  const renderLogin = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
       <div className="space-y-5">
          <div className="space-y-2">
            <label className="text-xs font-bold text-text-muted uppercase ms-1">{t.auth.email}</label>
            <div className="relative group">
               <Mail className="absolute start-4 top-4 text-gray-500 group-focus-within:text-white transition-colors" size={20} />
               <input
                 type="email"
                 placeholder="name@example.dz"
                 className="w-full bg-surfaceHighlight border border-border rounded-xl px-12 py-3.5 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-600"
               />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-text-muted uppercase ms-1">{t.auth.password}</label>
            <div className="relative group">
               <Lock className="absolute start-4 top-4 text-gray-500 group-focus-within:text-white transition-colors" size={20} />
               <input
                 type="password"
                 placeholder="••••••••"
                 className="w-full bg-surfaceHighlight border border-border rounded-xl px-12 py-3.5 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-600"
               />
            </div>
          </div>
       </div>
       <Button onClick={() => onLogin('CREATOR')} className="w-full h-14 text-base font-bold shadow-glow mt-2">
          {t.common.login}
       </Button>
       <div className="text-center pt-2">
         <button onClick={() => setView('REGISTER')} className="text-sm text-text-muted hover:text-white transition-colors">
           {t.auth.dontHaveAccount} <span className="text-primary font-bold">{t.auth.signUp}</span>
         </button>
       </div>
    </div>
  );

  const renderWizardStep = () => {
    switch (step) {
      case 'ROLE':
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-500">
            <div>
               <h2 className="text-2xl font-bold text-white text-center mb-2">{t.auth.choosePath}</h2>
               <p className="text-text-muted text-center text-sm">{t.auth.hireOrEarn}</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button
                onClick={() => { setRole('CREATOR'); handleNext(); }}
                className="group relative p-6 rounded-2xl bg-surfaceHighlight border-2 border-transparent hover:border-primary hover:bg-surfaceHighlight/80 transition-all text-start overflow-hidden h-40 flex flex-col justify-end"
              >
                <div className="absolute end-0 top-0 p-16 bg-primary/5 rounded-full -me-8 -mt-8 group-hover:bg-primary/10 transition-colors" />
                <User size={32} className="text-primary mb-3 relative z-10" />
                <h3 className="text-lg font-bold text-white relative z-10">{t.auth.individual}</h3>
                <p className="text-xs text-text-muted mt-1 relative z-10 font-medium">{t.auth.individualDesc}</p>
              </button>

              <button
                onClick={() => { setRole('BRAND'); handleNext(); }}
                className="group relative p-6 rounded-2xl bg-surfaceHighlight border-2 border-transparent hover:border-secondary hover:bg-surfaceHighlight/80 transition-all text-start overflow-hidden h-40 flex flex-col justify-end"
              >
                <div className="absolute end-0 top-0 p-16 bg-secondary/5 rounded-full -me-8 -mt-8 group-hover:bg-secondary/10 transition-colors" />
                <Building2 size={32} className="text-secondary mb-3 relative z-10" />
                <h3 className="text-lg font-bold text-white relative z-10">{t.auth.company}</h3>
                <p className="text-xs text-text-muted mt-1 relative z-10 font-medium">{t.auth.companyDesc}</p>
              </button>
            </div>
            
            <div className="text-center">
               <button onClick={() => setView('LOGIN')} className="text-sm text-text-muted hover:text-white transition-colors">
                 {t.auth.alreadyAccount}
               </button>
            </div>
          </div>
        );

      case 'INFO':
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
             <div className="text-center mb-6">
               <h2 className="text-2xl font-bold text-white mb-2">{t.auth.basicInfo}</h2>
               <p className="text-text-muted text-sm">{t.auth.knowYouBetter}</p>
             </div>

             <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-text-muted uppercase ms-1">{role === 'BRAND' ? t.auth.companyName : t.auth.fullName}</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder={role === 'BRAND' ? "e.g. Yassir Inc." : "e.g. Amine Tech"}
                    className="w-full bg-surfaceHighlight border border-border rounded-xl px-4 py-3.5 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-600"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-text-muted uppercase ms-1">{t.auth.email}</label>
                  <div className="relative group">
                    <Mail className="absolute start-4 top-4 text-gray-500 group-focus-within:text-white transition-colors" size={20} />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="name@example.dz"
                      className="w-full bg-surfaceHighlight border border-border rounded-xl px-12 py-3.5 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-600"
                    />
                  </div>
                </div>
                 <div className="space-y-2">
                  <label className="text-xs font-bold text-text-muted uppercase ms-1">{t.auth.phone}</label>
                  <div className="relative group">
                    <span className="absolute start-4 top-3.5 text-gray-400 font-bold text-sm">+213</span>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      placeholder="550 12 34 56"
                      className="w-full bg-surfaceHighlight border border-border rounded-xl px-14 py-3.5 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-600"
                      style={{ paddingInlineStart: '3.5rem' }}
                    />
                  </div>
                </div>
             </div>
             
             <div className="flex gap-4 mt-8">
                <Button variant="ghost" className="h-12 w-24" onClick={() => setStep('ROLE')}>{t.common.back}</Button>
                <Button className="flex-1 h-12 shadow-glow" onClick={handleNext}>{t.common.continue} <ArrowIcon size={18} className="ms-2" /></Button>
             </div>
          </div>
        );

      case 'USERNAME':
        return (
           <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-500">
              <div className="text-center mb-4">
                 <h2 className="text-2xl font-bold text-white mb-2">{t.auth.chooseUsername}</h2>
                 <p className="text-text-muted text-sm">{t.auth.usernameDesc}</p>
              </div>

              <div className="relative group max-w-xs mx-auto">
                 <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full opacity-0 group-focus-within:opacity-100 transition-opacity duration-500" />
                 <div className="relative bg-surfaceHighlight border-2 border-border focus-within:border-primary rounded-2xl p-2 flex items-center transition-all shadow-xl">
                    <div className="w-12 h-12 rounded-xl bg-background flex items-center justify-center text-text-muted font-bold text-xl border border-white/5">
                      <AtSign size={20} />
                    </div>
                    <input 
                       type="text" 
                       value={formData.username}
                       onChange={(e) => setFormData({...formData, username: e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, '')})}
                       placeholder="username"
                       className="bg-transparent border-none outline-none text-2xl font-bold text-white w-full px-4 placeholder:text-gray-700"
                       autoFocus
                    />
                    {formData.username.length > 2 && (
                       <div className="px-4 text-green-500 animate-in zoom-in spin-in">
                          <Check size={24} />
                       </div>
                    )}
                 </div>
              </div>
              <p className="text-center text-xs text-text-muted font-medium">Only letters, numbers, and underscores allowed.</p>

               <div className="flex gap-4 mt-8">
                <Button variant="ghost" className="h-12 w-24" onClick={() => setStep('INFO')}>{t.common.back}</Button>
                <Button className="flex-1 h-12 shadow-glow" onClick={handleNext} disabled={formData.username.length < 3}>
                  {t.auth.looksGood} <ArrowIcon size={18} className="ms-2" />
                </Button>
             </div>
           </div>
        );

      case 'AVATAR':
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
             <div className="text-center mb-6">
                 <h2 className="text-2xl font-bold text-white mb-2">{t.auth.createLook}</h2>
                 <p className="text-text-muted text-sm">{t.auth.avatarDesc}</p>
              </div>

              {/* Avatar Preview */}
              <div className="flex justify-center mb-8">
                 <div className={`w-36 h-36 rounded-full ${formData.avatarColor} border-4 border-surfaceHighlight shadow-2xl flex items-center justify-center text-7xl relative transition-colors duration-300 ring-4 ring-black/50`}>
                    {formData.avatarEmoji}
                    <div className="absolute bottom-1 end-1 p-2.5 bg-surfaceHighlight rounded-full border-2 border-border text-primary shadow-lg">
                       <Sparkles size={18} />
                    </div>
                 </div>
              </div>

              {/* Color Picker */}
              <div className="space-y-2">
                 <label className="text-xs font-bold text-text-muted uppercase tracking-wider">{t.auth.bgColor}</label>
                 <div className="flex flex-wrap justify-center gap-2 p-4 bg-surfaceHighlight/30 rounded-2xl border border-border">
                    {AVATAR_COLORS.map(color => (
                       <button
                          key={color}
                          onClick={() => setFormData({...formData, avatarColor: color})}
                          className={`w-8 h-8 rounded-full ${color} transition-all hover:scale-110 ${formData.avatarColor === color ? 'ring-2 ring-white scale-110 shadow-lg' : 'opacity-80 hover:opacity-100'}`}
                       />
                    ))}
                 </div>
              </div>

              {/* Emoji Picker */}
              <div className="space-y-2">
                 <label className="text-xs font-bold text-text-muted uppercase tracking-wider">{t.auth.icon}</label>
                 <div className="flex flex-wrap justify-center gap-2 p-4 bg-surfaceHighlight/30 rounded-2xl border border-border">
                    {EMOJIS.map(emoji => (
                       <button
                          key={emoji}
                          onClick={() => setFormData({...formData, avatarEmoji: emoji})}
                          className={`w-10 h-10 flex items-center justify-center text-xl rounded-xl bg-background hover:bg-white/10 transition-all ${formData.avatarEmoji === emoji ? 'border-2 border-primary bg-primary/10 shadow-lg scale-110' : 'border border-transparent opacity-80'}`}
                       >
                          {emoji}
                       </button>
                    ))}
                 </div>
              </div>

              <div className="flex gap-4 mt-8">
                <Button variant="ghost" className="h-12 w-24" onClick={() => setStep('USERNAME')}>{t.common.back}</Button>
                <Button className="flex-1 h-12 shadow-glow" onClick={handleNext} isLoading={isLoading}>
                  {t.common.finishSetup} <ArrowIcon size={18} className="ms-2" />
                </Button>
             </div>
          </div>
        );

      case 'OTP':
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-500">
             <div className="text-center mb-8">
                 <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-primary shadow-[0_0_30px_rgba(0,209,255,0.1)]">
                    <Smartphone size={40} />
                 </div>
                 <h2 className="text-2xl font-bold text-white mb-2">{t.auth.verifyPhone}</h2>
                 <p className="text-text-muted text-sm">
                   {t.auth.codeSentTo} <span className="text-white font-mono font-bold bg-surfaceHighlight px-2 py-0.5 rounded ml-1">{formData.phone}</span>
                 </p>
              </div>

              <input
                type="text"
                placeholder={t.auth.codePlaceholder}
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                maxLength={6}
                className="w-full bg-background border border-border rounded-2xl px-4 py-6 text-center text-5xl tracking-[0.4em] font-mono focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-white shadow-inner font-bold"
                autoFocus
              />

              <Button onClick={handleFinalSubmit} className="w-full h-14 text-lg font-bold shadow-glow mt-4" isLoading={isLoading}>
                {t.common.verify}
              </Button>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden" dir={dir}>
      {/* Background Decor */}
      <div className="absolute top-[-20%] start-[-10%] w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-20%] end-[-10%] w-[800px] h-[800px] bg-blue-600/5 rounded-full blur-[150px] pointer-events-none" />
      
      {/* Back Button - Aligned to corner */}
      {onBack && view === 'REGISTER' && step === 'ROLE' && (
        <button 
          onClick={onBack} 
          className="absolute top-8 start-8 flex items-center gap-2 px-4 py-2 rounded-full bg-surfaceHighlight/50 border border-white/5 text-text-muted hover:text-white hover:bg-surfaceHighlight transition-all z-20 backdrop-blur-md"
        >
          <BackIcon size={18} />
          <span className="font-medium text-sm">{t.common.backToHome}</span>
        </button>
      )}

      {/* Language Toggle (Top Right) - Aligned */}
      <button 
        onClick={toggleLanguage} 
        className="absolute top-8 end-8 flex items-center gap-2 px-4 py-2 rounded-full bg-surfaceHighlight/50 border border-white/5 text-text-muted hover:text-white hover:bg-surfaceHighlight transition-all z-20 backdrop-blur-md"
      >
         <Globe size={18} />
         <span className="font-medium text-sm">{language === 'en' ? 'العربية' : 'English'}</span>
      </button>

      <Card className="w-full max-w-[480px] relative z-10 border-border bg-[#18181B] shadow-2xl p-10 rounded-[2rem]">
        {/* Header Logo */}
        <div className="text-center mb-10 flex items-center justify-center gap-3">
           <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
              <span className="text-background font-black text-xl">S</span>
            </div>
            <span className="text-xl font-bold tracking-tight text-white">Sami Startup</span>
        </div>

        {/* Progress Bar (Only in Wizard) */}
        {view === 'REGISTER' && step !== 'ROLE' && (
          <div className="flex gap-2 mb-10">
             {['ROLE', 'INFO', 'USERNAME', 'AVATAR', 'OTP'].map((s, i) => {
                const stepIndex = ['ROLE', 'INFO', 'USERNAME', 'AVATAR', 'OTP'].indexOf(step);
                return (
                   <div key={s} className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${i <= stepIndex ? 'bg-primary shadow-[0_0_10px_rgba(0,209,255,0.5)]' : 'bg-surfaceHighlight'}`} />
                )
             })}
          </div>
        )}

        {view === 'LOGIN' ? renderLogin() : renderWizardStep()}
        
      </Card>
      
      <div className="absolute bottom-6 text-center text-xs text-gray-700 font-medium">
        © 2025 Sami Startup Test. All rights reserved.
      </div>
    </div>
  );
};