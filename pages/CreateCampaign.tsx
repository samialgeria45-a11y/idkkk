import React, { useState, useEffect } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Upload, DollarSign, Target, Calendar, Image as ImageIcon, Video, X, Eye, Smartphone, Instagram, Youtube } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

export const CreateCampaign: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  
  // Check if user is coming from Brand Dashboard (usually "/") or Creator Dashboard
  // This is a simple heuristic since we don't have global user state here directly
  // In a real app, use the auth context
  
  // Live Preview State
  const [previewData, setPreviewData] = useState({
    title: '',
    description: '',
    platform: 'TikTok',
    cpm: '',
    budget: '',
    brandName: 'Your Brand'
  });

  const handleInputChange = (field: string, value: string) => {
    setPreviewData(prev => ({ ...prev, [field]: value }));
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setUploadedFiles([...uploadedFiles, "brand_asset_v1.mp4"]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      // Logic: If I'm a creator, I want to go to /my-campaigns
      // If I'm a brand, I usually go to /
      // For now, let's redirect to /my-campaigns if it exists in history or just generic back
      navigate('/my-campaigns'); 
    }, 2000);
  };

  return (
    <div className="max-w-6xl mx-auto pb-12 animate-slide-up">
      <div className="mb-8 flex justify-between items-end">
        <div>
           <h1 className="text-4xl font-display font-bold text-white mb-2">Create New Campaign</h1>
           <p className="text-text-muted">Launch your campaign to thousands of creators instantly.</p>
        </div>
        <div className="hidden md:flex items-center gap-2 text-sm text-text-muted bg-surfaceHighlight px-4 py-2 rounded-full border border-border">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          Live Preview Mode
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Column: Form */}
        <form onSubmit={handleSubmit} className="space-y-6 animate-slide-up animate-stagger-1">
          <Card className="hover:border-primary/30 transition-colors">
            <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm">1</span>
              Campaign Details
            </h3>
            
            <div className="space-y-5">
              <div className="space-y-2 group">
                <label className="text-sm font-medium text-text-muted group-focus-within:text-primary transition-colors">Campaign Title</label>
                <input
                  type="text"
                  placeholder="e.g. Ramadan Special Offer 2025"
                  className="w-full bg-background border border-border rounded-xl px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all shadow-sm focus:shadow-glow"
                  required
                  value={previewData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                />
              </div>

              <div className="space-y-2 group">
                <label className="text-sm font-medium text-text-muted group-focus-within:text-primary transition-colors">Description & Instructions</label>
                <textarea
                  rows={4}
                  placeholder="Describe the vibe, music, and key message..."
                  className="w-full bg-background border border-border rounded-xl px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none shadow-sm focus:shadow-glow"
                  required
                  value={previewData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-text-muted">Category</label>
                  <select className="w-full bg-background border border-border rounded-xl px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none appearance-none cursor-pointer">
                    <option>Tech & Gaming</option>
                    <option>Food & Beverage</option>
                    <option>Fashion & Beauty</option>
                    <option>Education</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-text-muted">Platform</label>
                  <select 
                    className="w-full bg-background border border-border rounded-xl px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none appearance-none cursor-pointer"
                    value={previewData.platform}
                    onChange={(e) => handleInputChange('platform', e.target.value)}
                  >
                    <option value="TikTok">TikTok</option>
                    <option value="Instagram">Instagram Reels</option>
                    <option value="YouTube">YouTube Shorts</option>
                  </select>
                </div>
              </div>
            </div>
          </Card>

          <Card className="hover:border-primary/30 transition-colors">
            <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
               <span className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm">2</span>
               Assets & Budget
            </h3>

             <div className="space-y-5">
                 <div 
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                  className="border-2 border-dashed border-border rounded-2xl p-6 text-center hover:border-primary/50 hover:bg-surfaceHighlight/20 transition-all cursor-pointer group relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-primary/5 scale-0 group-hover:scale-100 transition-transform rounded-2xl origin-center duration-500" />
                  <div className="relative z-10">
                    <div className="w-12 h-12 rounded-full bg-surfaceHighlight flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform shadow-lg">
                      <Upload className="text-text-muted group-hover:text-primary transition-colors" size={20} />
                    </div>
                    <p className="text-white font-medium text-sm">Upload Media Assets</p>
                    <p className="text-text-muted text-xs mt-1">MP4, PNG, JPG (Max 500MB)</p>
                  </div>
                </div>
                 {uploadedFiles.length > 0 && (
                  <div className="space-y-2 animate-slide-up">
                    {uploadedFiles.map((file, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 bg-surfaceHighlight rounded-lg border border-border">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded bg-background flex items-center justify-center">
                            <Video size={14} className="text-primary" />
                          </div>
                          <span className="text-sm text-white">{file}</span>
                        </div>
                        <button type="button" onClick={() => setUploadedFiles(uploadedFiles.filter((_, i) => i !== idx))} className="text-text-muted hover:text-red-400">
                          <X size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4 pt-2">
                   <div className="space-y-2">
                    <label className="text-sm font-medium text-text-muted">Total Budget (DZD)</label>
                    <input
                      type="number"
                      placeholder="50,000"
                      className="w-full bg-background border border-border rounded-xl px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all font-mono"
                      value={previewData.budget}
                      onChange={(e) => handleInputChange('budget', e.target.value)}
                    />
                  </div>
                   <div className="space-y-2">
                    <label className="text-sm font-medium text-text-muted">CPM (DZD)</label>
                    <input
                      type="number"
                      placeholder="400"
                      className="w-full bg-background border border-border rounded-xl px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all font-mono"
                      value={previewData.cpm}
                      onChange={(e) => handleInputChange('cpm', e.target.value)}
                    />
                  </div>
                </div>
             </div>
          </Card>
          
          <div className="pt-4 flex gap-4">
             <Button type="button" variant="ghost" onClick={() => navigate('/')} className="flex-1">Cancel</Button>
             <Button type="submit" className="flex-[2] py-4 text-lg shadow-glow hover:shadow-glow-lg transition-all" isLoading={isSubmitting}>
               Launch Campaign
             </Button>
          </div>
        </form>

        {/* Right Column: Live Preview */}
        <div className="relative hidden lg:block animate-slide-up animate-stagger-2">
           <div className="sticky top-8">
              <h3 className="text-sm font-bold text-text-muted uppercase tracking-wider mb-4 flex items-center gap-2">
                <Eye size={16} /> Creator View Preview
              </h3>

              {/* The Preview Card */}
              <div className="bg-surface border border-border rounded-3xl overflow-hidden shadow-2xl transform transition-all duration-500 hover:scale-[1.02]">
                 {/* Preview Image Area */}
                 <div className="h-64 bg-surfaceHighlight relative flex items-center justify-center overflow-hidden">
                    {uploadedFiles.length > 0 ? (
                       <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                          <Video size={48} className="text-gray-600" />
                          <div className="absolute inset-0 bg-black/20" />
                       </div>
                    ) : (
                       <div className="text-center p-8 opacity-50">
                          <ImageIcon size={48} className="mx-auto mb-2 text-text-muted" />
                          <p className="text-sm text-text-muted">Cover Image</p>
                       </div>
                    )}
                    
                    {/* Platform Badge */}
                    <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1 border border-white/10 shadow-lg">
                       {previewData.platform === 'Instagram' ? <Instagram size={12} className="text-pink-500"/> : 
                        previewData.platform === 'YouTube' ? <Youtube size={12} className="text-red-500"/> : 
                        <Video size={12} className="text-cyan-400"/>}
                       {previewData.platform}
                    </div>

                    {/* Brand Info */}
                    <div className="absolute bottom-4 left-4 flex items-center gap-3">
                       <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center font-black text-black shadow-lg">
                         {previewData.brandName.charAt(0)}
                       </div>
                       <div className="text-white drop-shadow-md">
                          <p className="font-bold leading-tight">{previewData.brandName}</p>
                          <p className="text-xs opacity-80">Tech & Gaming</p>
                       </div>
                    </div>
                 </div>

                 {/* Content Body */}
                 <div className="p-6">
                    <h2 className="text-2xl font-bold text-white mb-2 line-clamp-2">
                       {previewData.title || "Campaign Title"}
                    </h2>
                    <p className="text-text-muted text-sm mb-6 line-clamp-3 min-h-[3rem]">
                       {previewData.description || "Campaign description will appear here..."}
                    </p>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                       <div className="bg-surfaceHighlight/50 border border-border p-3 rounded-xl">
                          <p className="text-[10px] uppercase text-text-muted font-bold tracking-wider mb-1">CPM Rate</p>
                          <p className="text-xl font-bold text-white font-mono">{previewData.cpm || "0"} <span className="text-xs text-text-muted">DZD</span></p>
                       </div>
                       <div className="bg-surfaceHighlight/50 border border-border p-3 rounded-xl">
                          <p className="text-[10px] uppercase text-text-muted font-bold tracking-wider mb-1">Total Budget</p>
                          <p className="text-xl font-bold text-white font-mono">{previewData.budget ? parseInt(previewData.budget).toLocaleString() : "0"} <span className="text-xs text-text-muted">DZD</span></p>
                       </div>
                    </div>

                    <Button className="w-full pointer-events-none opacity-50">View Campaign Details</Button>
                 </div>
              </div>

              {/* Mobile Mockup Hint */}
              <div className="mt-8 flex justify-center opacity-30">
                 <Smartphone size={200} className="text-text-muted" />
              </div>
           </div>
        </div>

      </div>
    </div>
  );
};