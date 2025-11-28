import React from 'react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Play, DollarSign, Upload, Zap, CheckCircle, ArrowRight, Wallet, Video, TrendingUp, Trophy, Globe, ArrowLeft, Activity } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { UserRole } from '../types';
import { useNavigate } from 'react-router-dom';

interface LandingPageProps {
  onGetStarted: (role?: UserRole) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
  const { t, language, setLanguage, dir } = useLanguage();
  const navigate = useNavigate();
  
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ar' : 'en');
  };

  return (
    <div className="min-h-screen bg-[#0E0E10] text-white overflow-x-hidden selection:bg-primary selection:text-black font-sans" dir={dir}>
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0E0E10]/80 backdrop-blur-xl border-b border-white/5 transition-all duration-300 animate-in fade-in slide-in-from-top-4 duration-700">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20 backdrop-blur-md">
              <span className="text-black font-black text-xl">S</span>
            </div>
            <span className="text-xl font-bold tracking-tight">Sami Startup</span>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={toggleLanguage} className="hidden md:flex text-sm font-medium text-gray-300 hover:text-white transition-colors items-center gap-1">
              <Globe size={16} /> {language === 'en' ? 'العربية' : 'English'}
            </button>
            <button onClick={() => navigate('/auth')} className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
              {t.common.login}
            </button>
            <Button onClick={() => navigate('/creators')} className="rounded-full px-6 font-bold shadow-[0_0_20px_rgba(0,209,255,0.3)] hover:shadow-[0_0_30px_rgba(0,209,255,0.5)] transition-all bg-primary text-black border-none">
              {t.common.startEarning}
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section with 3D Video Intro */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* 3D Video Background */}
        <div className="absolute inset-0 z-0">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="w-full h-full object-cover opacity-60 scale-105"
          >
            {/* Reliable abstract tech background video source */}
            <source src="https://videos.pexels.com/video-files/3129671/3129671-uhd_2560_1440_30fps.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          {/* Gradients to blend video into dark theme */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E10] via-[#0E0E10]/50 to-[#0E0E10]/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0E0E10]/80 via-transparent to-[#0E0E10]/80" />
          <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#0E0E10] to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
          <div className="flex flex-col items-center text-center">
            
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-md animate-slide-up hover:bg-white/10 transition-colors cursor-default opacity-0">
              <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-sm font-medium text-gray-200">{t.landing.liveInAlgeria}</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight leading-[1.1] mb-8 drop-shadow-2xl animate-slide-up-delay opacity-0">
              {language === 'ar' ? 'حول مونتاجك' : 'Turn Your Edits'} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-primary to-blue-500 animate-pulse-slow">
                 {language === 'ar' ? 'إلى دخل حقيقي.' : 'Into Income.'}
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto mb-12 leading-relaxed drop-shadow-md animate-slide-up-delay-2 opacity-0">
              {t.landing.heroSubtitle}
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20 w-full md:w-auto animate-slide-up-delay-2 opacity-0" style={{ animationDelay: '0.4s' }}>
              {/* Go to Creator Landing Page */}
              <Button onClick={() => navigate('/creators')} size="lg" className="w-full sm:w-auto h-14 px-10 text-lg rounded-full bg-primary text-black hover:bg-cyan-300 transition-all shadow-[0_0_40px_rgba(0,209,255,0.4)] hover:scale-105 border-none font-bold">
                {t.landing.joinIndividual} <ArrowIcon className="mx-2" size={20} />
              </Button>
              {/* Go to Brand Landing Page */}
              <Button onClick={() => navigate('/brands')} variant="secondary" size="lg" className="w-full sm:w-auto h-14 px-10 text-lg rounded-full bg-white/10 backdrop-blur-md border-white/20 hover:bg-white/20 text-white transition-all hover:scale-105 font-bold">
                {t.landing.imCompany}
              </Button>
            </div>

            {/* Stats / Trust - Glassmorphism */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 border-t border-white/10 pt-12 max-w-5xl mx-auto w-full backdrop-blur-sm bg-black/20 rounded-3xl p-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500 fill-mode-forwards opacity-0">
              <div className="p-4 rounded-2xl hover:bg-white/5 transition-colors">
                <p className="text-4xl font-bold font-display text-white">450+</p>
                <p className="text-xs text-gray-400 uppercase tracking-widest mt-2 font-bold">{t.landing.activeBrands}</p>
              </div>
              <div className="p-4 rounded-2xl hover:bg-white/5 transition-colors">
                <p className="text-4xl font-bold font-display text-white">12K+</p>
                <p className="text-xs text-gray-400 uppercase tracking-widest mt-2 font-bold">{t.landing.creators}</p>
              </div>
              <div className="p-4 rounded-2xl hover:bg-white/5 transition-colors">
                <p className="text-4xl font-bold font-display text-white">85M</p>
                <p className="text-xs text-gray-400 uppercase tracking-widest mt-2 font-bold">{t.landing.totalViews}</p>
              </div>
              <div className="p-4 rounded-2xl hover:bg-white/5 transition-colors">
                <p className="text-4xl font-bold font-display text-white">24h</p>
                <p className="text-xs text-gray-400 uppercase tracking-widest mt-2 font-bold">{t.landing.payoutTime}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Explainer Video Section */}
      <section className="py-24 bg-[#0E0E10] relative z-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">See Sami in Action</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">Watch how creators across Algeria are using Sami to connect with brands and monetize their content instantly.</p>
          </div>
          
          <div className="relative rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl group cursor-pointer aspect-video bg-[#18181B]">
            {/* Play Button Overlay */}
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10 flex items-center justify-center">
              <div className="w-24 h-24 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 group-hover:scale-110 transition-transform shadow-[0_0_50px_rgba(255,255,255,0.15)] group-hover:bg-white/20">
                <Play size={40} className="ml-2 text-white fill-white" />
              </div>
            </div>
            
            <video 
              className="w-full h-full object-cover"
              poster="https://images.pexels.com/photos/5077047/pexels-photo-5077047.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
              loop
              muted
              autoPlay
              playsInline
            >
              <source src="https://videos.pexels.com/video-files/6963744/6963744-uhd_2560_1440_25fps.mp4" type="video/mp4" />
            </video>
            
            {/* Mock App UI Overlay */}
            <div className="absolute top-8 right-8 z-20 hidden md:block">
               <div className="bg-black/60 backdrop-blur-xl border border-white/10 p-4 rounded-2xl flex items-center gap-4 animate-float">
                  <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center font-bold">Y</div>
                  <div>
                    <p className="text-white font-bold text-sm">New Campaign</p>
                    <p className="text-gray-400 text-xs">Yassir just posted a job</p>
                  </div>
                  <Button size="sm" className="h-8 text-xs bg-white text-black hover:bg-gray-200">View</Button>
               </div>
            </div>

            <div className="absolute bottom-8 left-8 z-20">
               <div className="bg-black/60 backdrop-blur-xl border border-white/10 p-5 rounded-2xl flex items-center gap-4 animate-in slide-in-from-bottom-4 fade-in duration-1000 delay-300">
                  <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center border border-green-500/30">
                     <DollarSign className="text-green-500" />
                  </div>
                  <div>
                     <p className="text-[10px] text-green-400 font-bold uppercase tracking-wider mb-1 flex items-center gap-1">
                        <Activity size={10} /> Earnings Updated
                     </p>
                     <p className="text-white font-mono font-bold text-2xl">+ 12,500 DZD</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-28 bg-[#0E0E10] relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">{t.landing.howItWorks}</h2>
            <p className="text-gray-400 text-xl max-w-2xl mx-auto">{t.landing.howItWorksSub}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 - Dashed Border */}
            <div className="relative rounded-[2rem] border-2 border-dashed border-[#3B82F6] bg-[#0E0E10] overflow-hidden flex flex-col group hover:bg-[#121215] transition-colors shadow-2xl shadow-blue-900/10">
              <div className="absolute top-0 left-8 w-14 h-16 bg-[#3B82F6] rounded-b-2xl flex items-center justify-center pt-2 shadow-[0_8px_30px_rgba(59,130,246,0.4)] z-10">
                <span className="text-white font-black text-2xl">1</span>
              </div>
              
              <div className="px-8 pb-8 pt-24 flex flex-col h-full">
                <h3 className="text-2xl font-bold text-white mb-4">{t.landing.step1Title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-8 flex-1">
                  {t.landing.step1Desc}
                </p>
                
                {/* Inner Card Visual */}
                <div className="w-full bg-[#18181B] rounded-2xl border border-white/10 h-40 relative overflow-hidden flex flex-col justify-end p-5 shadow-inner">
                  <div className="absolute top-0 right-8 w-12 h-8 bg-[#2563EB] rounded-b-xl shadow-lg"></div>
                  <div className="flex items-center gap-4 relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-white/10 shrink-0 border border-white/5"></div>
                    <div className="w-full space-y-3">
                      <div className="h-2.5 w-3/4 bg-white/10 rounded-full"></div>
                      <div className="h-2.5 w-1/2 bg-white/5 rounded-full"></div>
                    </div>
                  </div>
                  <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-blue-500/10 blur-3xl rounded-full pointer-events-none"></div>
                </div>
              </div>
            </div>

            {/* Step 2 - Solid Border */}
            <div className="relative rounded-[2rem] border border-white/10 bg-[#18181B] overflow-hidden flex flex-col group hover:border-primary/50 transition-colors">
              <div className="absolute top-0 left-8 w-14 h-16 bg-primary rounded-b-2xl flex items-center justify-center pt-2 shadow-[0_8px_30px_rgba(0,209,255,0.2)] z-10">
                <span className="text-black font-black text-2xl">2</span>
              </div>
              
              <div className="px-8 pb-8 pt-24 flex flex-col h-full">
                <h3 className="text-2xl font-bold text-white mb-4">{t.landing.step2Title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-8 flex-1">
                  {t.landing.step2Desc}
                </p>
                
                {/* Inner Card Visual */}
                <div className="w-full bg-[#0E0E10] rounded-2xl border border-white/10 h-40 relative overflow-hidden flex items-center justify-center shadow-inner">
                   <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center relative z-10 backdrop-blur-sm">
                      <Video size={28} className="text-primary" />
                   </div>
                   <div className="absolute inset-0 flex items-center justify-center gap-1.5 opacity-20 pointer-events-none">
                      <div className="w-1.5 h-6 bg-primary animate-pulse"></div>
                      <div className="w-1.5 h-12 bg-primary animate-pulse delay-75"></div>
                      <div className="w-1.5 h-8 bg-primary animate-pulse delay-150"></div>
                      <div className="w-1.5 h-14 bg-primary animate-pulse delay-100"></div>
                      <div className="w-1.5 h-8 bg-primary animate-pulse delay-200"></div>
                   </div>
                </div>
              </div>
            </div>

            {/* Step 3 - Solid Border */}
            <div className="relative rounded-[2rem] border border-white/10 bg-[#18181B] overflow-hidden flex flex-col group hover:border-green-500/50 transition-colors">
              <div className="absolute top-0 left-8 w-14 h-16 bg-green-500 rounded-b-2xl flex items-center justify-center pt-2 shadow-[0_8px_30px_rgba(34,197,94,0.3)] z-10">
                <span className="text-black font-black text-2xl">3</span>
              </div>
              
              <div className="px-8 pb-8 pt-24 flex flex-col h-full">
                <h3 className="text-2xl font-bold text-white mb-4">{t.landing.step3Title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-8 flex-1">
                  {t.landing.step3Desc}
                </p>
                
                {/* Inner Card Visual */}
                <div className="w-full bg-[#0E0E10] rounded-2xl border border-white/10 h-40 relative overflow-hidden flex flex-col justify-center p-8 shadow-inner">
                   <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                          <DollarSign size={16} className="text-green-500" />
                        </div>
                        <div className="h-2 w-16 bg-white/10 rounded-full"></div>
                      </div>
                   </div>
                   <div className="text-3xl font-black text-white tracking-tight font-mono">+ 15,000</div>
                   <div className="text-xs text-gray-500 mt-2 font-medium">DZD • Received Just now</div>
                   <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/5 blur-2xl rounded-full pointer-events-none"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlight */}
      <section className="py-24 border-y border-white/5 bg-[#0E0E10] relative overflow-hidden z-10">
         <div className="absolute end-0 top-0 w-1/2 h-full bg-gradient-to-l rtl:bg-gradient-to-r from-primary/5 to-transparent pointer-events-none" />
         
         <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 leading-tight">{t.landing.featuresTitle}</h2>
              <div className="space-y-8">
                <div className="flex items-start gap-5 group">
                  <div className="p-4 bg-blue-600/10 rounded-2xl text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                    <Zap size={28} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-white">{t.landing.fastestPayouts}</h3>
                    <p className="text-gray-400 leading-relaxed">{t.landing.fastestPayoutsDesc}</p>
                  </div>
                </div>
                <div className="flex items-start gap-5 group">
                  <div className="p-4 bg-purple-600/10 rounded-2xl text-purple-500 group-hover:bg-purple-600 group-hover:text-white transition-all duration-300">
                    <CheckCircle size={28} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-white">{t.landing.aiVerification}</h3>
                    <p className="text-gray-400 leading-relaxed">{t.landing.aiVerificationDesc}</p>
                  </div>
                </div>
                <div className="flex items-start gap-5 group">
                  <div className="p-4 bg-primary/10 rounded-2xl text-primary group-hover:bg-primary group-hover:text-black transition-all duration-300">
                    <TrendingUp size={28} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-white">{t.landing.highCpm}</h3>
                    <p className="text-gray-400 leading-relaxed">{t.landing.highCpmDesc}</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative group perspective-1000">
              
              <div className="absolute -inset-4 bg-gradient-to-r from-yellow-500 via-primary to-blue-600 rounded-[2.5rem] blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-700" />
              
              <Card className="relative bg-[#18181B] border-yellow-500/30 p-10 rounded-[2.5rem] rotate-1 hover:rotate-0 transition-all duration-700 shadow-2xl hover:shadow-[0_0_60px_rgba(234,179,8,0.15)]">
                 <div className="flex justify-between items-center mb-10">
                    <div className="flex items-center gap-5">
                       <div className="w-20 h-20 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 p-[3px]">
                          <div className="w-full h-full rounded-full bg-gray-900 border-2 border-transparent overflow-hidden">
                             <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Amine" alt="Winner" className="w-full h-full object-cover" />
                          </div>
                       </div>
                       <div>
                          <p className="font-bold text-white text-2xl">Amine Tech</p>
                          <p className="text-sm text-yellow-500 font-bold tracking-wide">@aminetech_dz</p>
                       </div>
                    </div>
                    <span className="text-black font-black bg-yellow-400 px-5 py-2 rounded-full text-base flex items-center gap-2 shadow-lg transform hover:scale-110 transition-transform">
                       <Trophy size={18} fill="black" /> #1
                    </span>
                 </div>
                 
                 <div className="space-y-4 mb-10">
                    <div className="flex justify-between text-base p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/20 transition-colors">
                       <span className="text-gray-400 font-medium">{t.landing.topCampaign}</span>
                       <span className="font-bold text-white">Yassir Ramadan</span>
                    </div>
                    <div className="flex justify-between text-base p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/20 transition-colors">
                       <span className="text-gray-400 font-medium">{t.landing.monthlyViews}</span>
                       <span className="font-bold text-white">1,245,000</span>
                    </div>
                    <div className="flex justify-between text-base p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/20 transition-colors">
                       <span className="text-gray-400 font-medium">{t.landing.avgCpm}</span>
                       <span className="font-bold text-white">650 DZD</span>
                    </div>
                 </div>
                 
                 <div className="pt-8 border-t border-white/10 flex justify-between items-end">
                    <div>
                       <p className="text-xs text-gray-500 mb-3 font-bold uppercase tracking-widest">{t.landing.totalEarnings}</p>
                       <div className="inline-block bg-yellow-400 text-black px-6 py-2 rounded-xl shadow-[0_0_30px_rgba(250,204,21,0.2)] transform -skew-x-6 hover:skew-x-0 transition-transform">
                           <p className="text-4xl font-display font-black transform skew-x-6 hover:skew-x-0 transition-transform">49,800 DZD</p>
                       </div>
                    </div>
                 </div>
              </Card>
            </div>
         </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6 text-center relative z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0E0E10] to-black -z-10" />
        <h2 className="text-4xl md:text-6xl font-display font-bold mb-10 tracking-tight">{t.landing.ctaTitle}</h2>
        <Button onClick={() => navigate('/auth')} size="lg" className="h-16 px-14 text-xl rounded-full shadow-[0_0_50px_rgba(0,209,255,0.3)] bg-primary text-black hover:bg-cyan-300 hover:scale-105 transition-all font-bold">
          {t.landing.ctaBtn}
        </Button>
        <p className="mt-8 text-gray-500 text-lg font-medium">{t.landing.ctaSub}</p>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-16 bg-black relative z-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
           <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
              <span className="text-white font-black text-lg">S</span>
            </div>
            <span className="font-bold text-xl">Sami Startup</span>
          </div>
          <div className="flex gap-8 text-sm text-gray-400 font-medium">
             <a href="#" className="hover:text-white transition-colors">Privacy</a>
             <a href="#" className="hover:text-white transition-colors">Terms</a>
             <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
          <div className="text-sm text-gray-600 font-medium">
            © 2025 Sami Startup Test. Designed for Algeria 🇩🇿
          </div>
        </div>
      </footer>
    </div>
  );
};