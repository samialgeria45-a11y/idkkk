import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { MOCK_CAMPAIGNS, MOCK_USER_CREATOR } from '../services/mockData';
import { verifyOwnership } from '../services/verificationService';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Download, Sparkles, Link as LinkIcon, AlertCircle, CheckCircle, XCircle, ShieldCheck, ScanFace } from 'lucide-react';
import { generateCreativeSuggestions } from '../services/geminiService';
import { CreativeBrief, VerificationResult } from '../types';

export const CampaignDetails: React.FC = () => {
  const { id } = useParams();
  const campaign = MOCK_CAMPAIGNS.find(c => c.id === id);
  const [activeTab, setActiveTab] = useState<'DETAILS' | 'SUBMIT'>('DETAILS');
  const [submissionUrl, setSubmissionUrl] = useState('');
  
  // Verification State
  const [verificationState, setVerificationState] = useState<'IDLE' | 'SCANNING' | 'ANALYZING' | 'COMPLETED'>('IDLE');
  const [verificationResult, setVerificationResult] = useState<VerificationResult | null>(null);
  
  // AI State
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [aiBrief, setAiBrief] = useState<CreativeBrief | null>(null);

  if (!campaign) return <div>Campaign not found</div>;

  const handleGenerateAI = async () => {
    setIsGeneratingAI(true);
    const brief = await generateCreativeSuggestions(campaign);
    setAiBrief(brief);
    setIsGeneratingAI(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!submissionUrl) return;

    setVerificationState('SCANNING');
    setVerificationResult(null);

    // Visual effect: Transition from Scanning -> Analyzing
    setTimeout(() => setVerificationState('ANALYZING'), 1500);

    // Call the service
    try {
        const result = await verifyOwnership(campaign.platform, submissionUrl, MOCK_USER_CREATOR);
        setVerificationResult(result);
    } catch (error) {
        console.error("Verification failed", error);
        setVerificationResult({
            status: 'REJECTED',
            fraudScore: 100,
            rejectionReason: "System error during verification. Please try again."
        });
    } finally {
        setVerificationState('COMPLETED');
    }
  };

  const renderVerificationStatus = () => {
    if (verificationState === 'SCANNING') {
        return (
            <div className="text-center py-16 animate-in fade-in flex flex-col items-center">
                <div className="relative w-24 h-24 mb-6">
                    <div className="absolute inset-0 border-4 border-primary/20 rounded-full animate-pulse"></div>
                    <div className="absolute inset-0 border-4 border-t-primary rounded-full animate-spin"></div>
                    <ScanFace className="absolute inset-0 m-auto text-primary" size={40} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Scanning Video Metadata...</h3>
                <p className="text-text-muted">Connecting to {campaign.platform} API securely</p>
            </div>
        );
    }

    if (verificationState === 'ANALYZING') {
        return (
            <div className="text-center py-16 animate-in fade-in flex flex-col items-center">
                <div className="relative w-24 h-24 mb-6">
                     <div className="absolute inset-0 bg-blue-500/10 rounded-full animate-ping duration-[2000ms]"></div>
                     <ShieldCheck className="absolute inset-0 m-auto text-blue-500" size={48} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">AI Fraud Detection</h3>
                <p className="text-text-muted">Verifying ownership and checking for duplicates...</p>
            </div>
        );
    }

    if (verificationState === 'COMPLETED' && verificationResult) {
        if (verificationResult.status === 'VERIFIED') {
            return (
                <div className="text-center py-10 animate-in zoom-in-95">
                    <div className="w-24 h-24 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8 border border-green-500/20 shadow-[0_0_30px_rgba(34,197,94,0.2)]">
                        <CheckCircle size={48} />
                    </div>
                    <h4 className="text-3xl font-display font-bold text-white mb-3">Verified Successfully!</h4>
                    <p className="text-gray-400 mb-8 max-w-md mx-auto leading-relaxed">
                        Your video passed all security checks. Views are now being tracked in real-time.
                    </p>
                    
                    <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto mb-8 text-left text-sm bg-surfaceHighlight/50 p-5 rounded-2xl border border-white/5">
                         <div>
                            <span className="text-gray-500 text-xs uppercase font-bold tracking-wider block mb-1">Author</span>
                            <span className="text-white font-medium text-lg">@{verificationResult.metadata?.author}</span>
                         </div>
                          <div>
                            <span className="text-gray-500 text-xs uppercase font-bold tracking-wider block mb-1">Fraud Score</span>
                            <span className="text-green-500 font-bold text-lg">{verificationResult.fraudScore}/100</span>
                         </div>
                    </div>

                    <Button className="w-full max-w-xs h-12 shadow-glow" onClick={() => window.history.back()}>Go to Dashboard</Button>
                </div>
            );
        } else {
             return (
                <div className="text-center py-10 animate-in shake">
                    <div className="w-24 h-24 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center mx-auto mb-8 border border-red-500/20">
                        <XCircle size={48} />
                    </div>
                    <h4 className="text-3xl font-display font-bold text-white mb-3">Verification Failed</h4>
                    <div className="bg-red-500/5 border border-red-500/20 p-6 rounded-2xl max-w-md mx-auto mb-8 text-red-200">
                        <p className="font-bold flex items-center justify-center gap-2 mb-2 text-lg">
                            <AlertCircle size={20} /> Error: {verificationResult.status}
                        </p>
                        <p className="opacity-80">{verificationResult.rejectionReason}</p>
                    </div>
                    <Button variant="secondary" className="h-12 px-8" onClick={() => setVerificationState('IDLE')}>Try Another URL</Button>
                </div>
            );
        }
    }

    return null;
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      {/* Header */}
      <div className="relative rounded-3xl overflow-hidden h-64 md:h-80 border border-[#27272A] shadow-2xl group">
        <img src={campaign.mediaAssets[0]} alt="Cover" className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-[10s]" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent flex flex-col justify-end p-8 md:p-10">
           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-xs font-bold text-white mb-4 w-fit">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> Active Campaign
           </div>
           <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-2">{campaign.title}</h1>
           <p className="text-primary font-bold text-xl flex items-center gap-2">
             <span className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-sm">{campaign.brandName[0]}</span>
             {campaign.brandName}
           </p>
        </div>
      </div>

      {/* Modern Tabs */}
      <div className="flex p-1 bg-surfaceHighlight/50 rounded-xl w-fit border border-white/5">
        <button 
          onClick={() => setActiveTab('DETAILS')}
          className={`px-6 py-2.5 text-sm font-bold rounded-lg transition-all ${activeTab === 'DETAILS' ? 'bg-surfaceHighlight text-white shadow-sm' : 'text-gray-400 hover:text-white'}`}
        >
          Campaign Details
        </button>
        <button 
           onClick={() => setActiveTab('SUBMIT')}
           className={`px-6 py-2.5 text-sm font-bold rounded-lg transition-all ${activeTab === 'SUBMIT' ? 'bg-primary text-black shadow-glow' : 'text-gray-400 hover:text-white'}`}
        >
          Submit Work
        </button>
      </div>

      {activeTab === 'DETAILS' ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-8">
            <Card className="border-white/5">
              <h3 className="text-xl font-bold text-white mb-6">Campaign Brief</h3>
              <p className="text-gray-300 leading-8 mb-8 text-lg font-light">{campaign.description}</p>
              
              <h4 className="font-bold text-white mb-4 flex items-center gap-2 text-sm uppercase tracking-wider text-text-muted">
                 Requirements
              </h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <li className="flex items-center gap-3 p-3 rounded-lg bg-surfaceHighlight/30 border border-white/5 text-gray-300 text-sm">
                   <div className="w-1.5 h-1.5 rounded-full bg-primary" /> Platform: {campaign.platform}
                </li>
                <li className="flex items-center gap-3 p-3 rounded-lg bg-surfaceHighlight/30 border border-white/5 text-gray-300 text-sm">
                   <div className="w-1.5 h-1.5 rounded-full bg-primary" /> Must include brand logo
                </li>
                <li className="flex items-center gap-3 p-3 rounded-lg bg-surfaceHighlight/30 border border-white/5 text-gray-300 text-sm">
                   <div className="w-1.5 h-1.5 rounded-full bg-primary" /> High resolution (1080p)
                </li>
                <li className="flex items-center gap-3 p-3 rounded-lg bg-surfaceHighlight/30 border border-white/5 text-gray-300 text-sm">
                   <div className="w-1.5 h-1.5 rounded-full bg-primary" /> Authentic style
                </li>
              </ul>
            </Card>

            {/* AI Assistant Section */}
            <Card className="border-primary/30 relative overflow-hidden bg-gradient-to-br from-surface to-surfaceHighlight/50">
              <div className="absolute top-0 right-0 p-32 bg-primary/5 blur-[100px] rounded-full pointer-events-none" />
              <div className="flex justify-between items-center mb-6 relative z-10">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg text-primary"><Sparkles size={20} /></div>
                  <h3 className="text-xl font-bold text-white">AI Creative Assistant</h3>
                </div>
                {!aiBrief && (
                  <Button size="sm" onClick={handleGenerateAI} isLoading={isGeneratingAI} className="shadow-glow">
                    Generate Ideas
                  </Button>
                )}
              </div>

              {isGeneratingAI && (
                 <div className="flex items-center gap-3 text-primary animate-pulse py-4">
                    <div className="w-4 h-4 rounded-full bg-primary/50" />
                    Analyzing campaign details...
                 </div>
              )}

              {aiBrief && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 relative z-10">
                  <div>
                    <span className="text-xs text-primary font-bold uppercase tracking-wider mb-3 block">Suggested Hooks</span>
                    <ul className="space-y-3">
                      {aiBrief.hooks.map((hook, i) => (
                        <li key={i} className="bg-background/50 backdrop-blur-sm p-4 rounded-xl text-sm border border-white/10 text-white font-medium">"{hook}"</li>
                      ))}
                    </ul>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div className="bg-background/50 p-4 rounded-xl border border-white/10">
                        <span className="text-xs text-primary font-bold uppercase tracking-wider block mb-2">Caption Idea</span>
                        <p className="text-sm text-gray-300 italic">"{aiBrief.captionIdea}"</p>
                     </div>
                     <div className="bg-background/50 p-4 rounded-xl border border-white/10">
                        <span className="text-xs text-primary font-bold uppercase tracking-wider block mb-2">Music Vibe</span>
                        <p className="text-sm text-gray-300">{aiBrief.musicSuggestion}</p>
                     </div>
                  </div>
                </div>
              )}
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="border-white/5">
              <h3 className="font-bold text-white mb-4 text-lg">Payout Rates</h3>
              <div className="text-center p-6 bg-surfaceHighlight/30 rounded-2xl border border-white/5 mb-4 group hover:border-primary/30 transition-colors">
                <span className="text-text-muted text-xs uppercase font-bold tracking-wider">CPM Rate</span>
                <div className="text-4xl font-display font-bold text-white mt-2 group-hover:text-primary transition-colors">{campaign.cpm} <span className="text-lg text-gray-500 font-normal">DZD</span></div>
                <span className="text-xs text-gray-500 mt-1 block">Per 1,000 verified views</span>
              </div>
            </Card>

            <Card className="border-white/5">
              <h3 className="font-bold text-white mb-4 text-lg">Assets</h3>
              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start text-sm h-12 border-white/10 hover:bg-white/5 text-gray-300">
                  <Download size={18} className="mr-3 text-primary" /> Raw Video Files
                </Button>
                <Button variant="outline" className="w-full justify-start text-sm h-12 border-white/10 hover:bg-white/5 text-gray-300">
                  <Download size={18} className="mr-3 text-primary" /> Brand Logo Pack
                </Button>
              </div>
            </Card>
          </div>
        </div>
      ) : (
        <div className="max-w-2xl mx-auto animate-in slide-in-from-bottom-8 duration-500">
          <Card className="border-white/5 p-8 md:p-10">
            {verificationState !== 'IDLE' ? (
                renderVerificationStatus()
            ) : (
                <>
                    <h3 className="text-2xl font-bold text-white mb-2">Submit Your Work</h3>
                    <p className="text-gray-400 text-sm mb-8">Paste the link to your published video. We verify ownership instantly using our AI Engine.</p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="block text-sm font-bold text-gray-300">Video URL ({campaign.platform})</label>
                            <div className="relative group">
                                <LinkIcon className="absolute left-4 top-4 text-gray-500 group-focus-within:text-primary transition-colors" size={20} />
                                <input 
                                type="url" 
                                required
                                placeholder={`https://www.${campaign.platform.toLowerCase()}.com/...`}
                                value={submissionUrl}
                                onChange={(e) => setSubmissionUrl(e.target.value)}
                                className="w-full bg-surfaceHighlight border border-white/10 rounded-xl pl-12 pr-4 py-4 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-600 font-medium"
                                />
                            </div>
                        </div>

                        <div className="bg-blue-500/5 border border-blue-500/20 p-4 rounded-xl">
                           <p className="text-xs text-blue-200 mb-3 font-bold uppercase tracking-wide">Test Scenarios (For Demo):</p>
                           <div className="flex flex-wrap gap-2">
                             <span onClick={() => setSubmissionUrl(`https://www.${campaign.platform.toLowerCase()}.com/video/123`)} className="text-xs bg-blue-500/10 border border-blue-500/20 px-3 py-1.5 rounded-lg cursor-pointer hover:bg-blue-500/20 transition-colors text-blue-200">Valid Link</span>
                             <span onClick={() => setSubmissionUrl(`https://www.${campaign.platform.toLowerCase()}.com/video/stolen`)} className="text-xs bg-red-500/10 border border-red-500/20 px-3 py-1.5 rounded-lg cursor-pointer hover:bg-red-500/20 transition-colors text-red-200">Stolen Content</span>
                             <span onClick={() => setSubmissionUrl(`https://www.${campaign.platform.toLowerCase()}.com/video/duplicate`)} className="text-xs bg-yellow-500/10 border border-yellow-500/20 px-3 py-1.5 rounded-lg cursor-pointer hover:bg-yellow-500/20 transition-colors text-yellow-200">Duplicate</span>
                           </div>
                        </div>

                        <Button type="submit" className="w-full h-14 text-lg font-bold shadow-glow mt-4">
                            Verify & Submit
                        </Button>
                    </form>
                </>
            )}
          </Card>
        </div>
      )}
    </div>
  );
};