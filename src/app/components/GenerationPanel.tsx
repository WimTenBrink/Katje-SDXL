import React, { useState, useEffect } from 'react';
import { Sparkles, Image as ImageIcon, Send, Copy, Check, Terminal } from 'lucide-react';
import { PromptGenerator, PromptSettings } from '../logic/promptGenerator';
import { JobPriority, JobStatus, Job } from '../../types';
import { cn } from './Controls';
import { JobManager } from '../logic/jobManager';
import { PoseSelectorDialog } from './PoseSelectorDialog';
import { LocationSelectorDialog } from './LocationSelectorDialog';
import { LightingSelectorDialog } from './LightingSelectorDialog';
import { OriginSelectorDialog } from './OriginSelectorDialog';
import { ViewSelectorDialog } from './ViewSelectorDialog';
import { SkinSelectorDialog } from './SkinSelectorDialog';
import { ChestSelectorDialog } from './ChestSelectorDialog';
import { BodyPaintSelectorDialog } from './BodyPaintSelectorDialog';
import { ClothingSelectorDialog } from './ClothingSelectorDialog';
import { BodyHairSelectorDialog } from './BodyHairSelectorDialog';
import { AgeSelectorDialog } from './AgeSelectorDialog';
import { ItemsSelectorDialog } from './ItemsSelectorDialog';
import { ScenarioDialog } from './ScenarioDialog';
import { HairSelectorDialog } from './HairSelectorDialog';
import { EyeSelectorDialog } from './EyeSelectorDialog';
import { Maximize2, MapPin, Sun, Scissors, Eye, Users, Video, User, Activity, Palette, Shirt, Zap, Image as ImageIconLucide, Clock, Package, ScrollText } from 'lucide-react';
import { ImageViewer } from './ImageViewer';
import { Dialog } from './Controls';
import { Logger } from '../logic/logger';
import { LogLevel as LogLevelType } from '../../types';

const STORAGE_KEY = 'KATJE_PROMPT_SETTINGS';

export const GenerationPanel: React.FC = () => {
  const [settings, setSettings] = useState<PromptSettings>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to load settings", e);
      }
    }
    return {
      origin: '<none>',
      hair: '<none>',
      eyes: '<none>',
      skin: '<none>',
      chest: '<none>',
      background: '<none>',
      pose: '<none>',
      lighting: '<none>',
      perspective: '<none>',
      expression: '<none>',
      bodyPaint: '<none>',
      clothing: 'Nude',
      bodyHair: '<none>',
      age: '<none>',
      items: '<none>',
      priority: JobPriority.NORMAL
    };
  });

  const [activeJobs, setActiveJobs] = useState<Job[]>([]);
  const [activeTab, setActiveTab] = useState<'short' | 'medium' | 'long'>('medium');
  const [lastResult, setLastResult] = useState<{
    positive_short: string, 
    positive_medium: string, 
    positive_long: string, 
    negative: string
  } | null>(null);
  const [copied, setCopied] = useState<'pos' | 'neg' | null>(null);

  const [isPoseOpen, setIsPoseOpen] = useState(false);
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [isLightingOpen, setIsLightingOpen] = useState(false);
  const [isHairOpen, setIsHairOpen] = useState(false);
  const [isEyeOpen, setIsEyeOpen] = useState(false);
  const [isOriginOpen, setIsOriginOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isSkinOpen, setIsSkinOpen] = useState(false);
  const [isChestOpen, setIsChestOpen] = useState(false);
  const [isBodyPaintOpen, setIsBodyPaintOpen] = useState(false);
  const [isClothingOpen, setIsClothingOpen] = useState(false);
  const [isBodyHairOpen, setIsBodyHairOpen] = useState(false);
  const [isAgeOpen, setIsAgeOpen] = useState(false);
  const [isItemsOpen, setIsItemsOpen] = useState(false);
  const [isScenarioOpen, setIsScenarioOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  }, [settings]);

  const [showImagePreview, setShowImagePreview] = useState(false);
  const [imagePreviewSrc, setImagePreviewSrc] = useState<string | null>(null);

  const formatDateTime = (date: Date) => {
    const pad = (n: number) => n.toString().padStart(2, '0');
    const y = date.getFullYear();
    const m = pad(date.getMonth() + 1);
    const d = pad(date.getDate());
    const h = pad(date.getHours());
    const mm = pad(date.getMinutes());
    return `${y}${m}${d}-${h}${mm}`;
  };

  const downloadImageAt = (src: string) => {
    const link = document.createElement('a');
    link.href = src;
    link.download = `katje-sdxl-${formatDateTime(new Date())}.png`;
    link.click();
  };

  useEffect(() => {
    const jobManager = JobManager.getInstance();
    const handleUpdate = (jobs: Job[]) => {
      setActiveJobs(jobs);
      
      // Auto-preview and auto-download latest image job
      const latestImage = [...jobs]
        .filter(j => j.status === JobStatus.DONE && j.resultType === 'image')
        .sort((a, b) => (b.completedAt || 0) - (a.completedAt || 0))[0];
      
      if (latestImage && latestImage.result && latestImage.result !== imagePreviewSrc) {
        setImagePreviewSrc(latestImage.result);
        setShowImagePreview(true);
        downloadImageAt(latestImage.result);
      }

      const latestTextDone = [...jobs]
        .filter(j => j.status === JobStatus.DONE && j.name.startsWith('Generate'))
        .sort((a, b) => (b.completedAt || 0) - (a.completedAt || 0))[0];
      
      if (latestTextDone && latestTextDone.result) {
        try {
          const jsonStr = latestTextDone.result.replace(/```json\n?|\n?```/g, '').trim();
          const parsed = JSON.parse(jsonStr);
          if (parsed.positive_short && parsed.negative) {
            setLastResult(parsed);
          } else if (parsed.positive && parsed.negative) {
            setLastResult({
                positive_short: parsed.positive,
                positive_medium: parsed.positive,
                positive_long: parsed.positive,
                negative: parsed.negative
            });
          } else {
            setLastResult({ 
                positive_short: latestTextDone.result, 
                positive_medium: latestTextDone.result, 
                positive_long: latestTextDone.result, 
                negative: '' 
            });
          }
        } catch (e) {
          setLastResult({ 
              positive_short: latestTextDone.result, 
              positive_medium: latestTextDone.result, 
              positive_long: latestTextDone.result, 
              negative: '' 
          });
        }
      }
    };
    
    jobManager.subscribe(handleUpdate);
  }, []);

  const isGenerating = activeJobs.some(j => j.status === JobStatus.RUNNING || j.status === JobStatus.PENDING);

  const handleGenerate = async () => {
    try {
      await PromptGenerator.generatePrompt(settings);
    } catch (e) {
      console.error(e);
    }
  };

  const handleScenarioProcess = (scenario: string) => {
    PromptGenerator.generatePrompt(settings, scenario);
  };

  const handleGenerateImage = () => {
    if (!lastResult?.positive_long) return;
    
    JobManager.getInstance().addJob({
      name: `SDXL Image Synthesis`,
      priority: JobPriority.HIGH,
      resultType: 'image',
      promptData: {
        prompt: lastResult.positive_long,
      }
    });

    Logger.getInstance().log(LogLevelType.INFO, "Image Job Queued", "Neural synthesis started using high-priority bandwidth.");
  };

  const handleCopy = (type: 'pos' | 'neg') => {
    if (!lastResult) return;
    const text = type === 'pos' 
        ? (activeTab === 'short' ? lastResult.positive_short : activeTab === 'medium' ? lastResult.positive_medium : lastResult.positive_long)
        : lastResult.negative;
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  const estimateTokens = (text: string) => {
    if (!text) return 0;
    // Heuristic: words * 1.5 for CLIP tokens
    return Math.ceil(text.trim().split(/\s+/).length * 1.35);
  };

  const perspectiveOptions = ['<none>', 'Eye Level', 'High Angle', 'Low Angle', 'Side View', 'Back View', 'Wide Perspective', 'Macro Close-up'];

  return (
    <div className="h-full flex flex-col gap-0 overflow-hidden bg-[#0A0A0A]">
      <div className="flex-1 grid grid-cols-12 gap-0 overflow-hidden">
        {/* Left Side: Controls */}
        <aside className="col-span-4 border-r border-white/10 p-5 flex flex-col gap-4 overflow-y-auto no-scrollbar bg-[#0f0f0f]">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Terminal className="w-3.5 h-3.5 text-purple-500" />
              <h2 className="text-[9px] uppercase tracking-[0.4em] text-zinc-300 font-bold">Input Matrix</h2>
            </div>
            
            {/* Row 1: Origin & View (Dialog Based) */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-[9px] uppercase tracking-widest text-purple-300 block mb-1.5 font-bold">Origin & Descent</label>
                <button 
                  onClick={() => setIsOriginOpen(true)}
                  className="w-full flex items-center justify-between border border-purple-500/30 bg-purple-500/10 py-2 px-3 text-[11px] text-white hover:border-purple-500/60 transition-all rounded-sm group"
                >
                  <span className="truncate">{settings.origin === '<none>' ? 'Select Origin...' : settings.origin}</span>
                  <Users className="w-3 h-3 text-purple-400" />
                </button>
              </div>
              <div>
                <label className="text-[9px] uppercase tracking-widest text-purple-300 block mb-1.5 font-bold">Observer Perspective</label>
                <button 
                  onClick={() => setIsViewOpen(true)}
                  className="w-full flex items-center justify-between border border-purple-500/30 bg-purple-500/10 py-2 px-3 text-[11px] text-white hover:border-purple-500/60 transition-all rounded-sm group"
                >
                  <span className="truncate">{settings.perspective === '<none>' ? 'Select View...' : settings.perspective}</span>
                  <Video className="w-3 h-3 text-purple-400" />
                </button>
              </div>
            </div>

            {/* Physical Parameters Group (Dialog Based) */}
            <div className="mb-4 space-y-3 bg-white/[0.04] p-3 rounded border border-white/10">
              <label className="text-[9px] uppercase tracking-widest text-purple-300 block font-bold">Anatomical Parameters</label>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase text-zinc-100">Chest Morphology</span>
                  <button 
                    onClick={() => setIsChestOpen(true)}
                    className="w-full flex items-center justify-between border border-purple-500/30 bg-purple-500/10 py-2 px-3 text-[11px] text-white hover:border-purple-500/60 transition-all rounded-sm group"
                  >
                    <span className="truncate">{settings.chest === '<none>' ? 'Configure...' : settings.chest}</span>
                    <Activity className="w-3 h-3 text-purple-400" />
                  </button>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase text-zinc-100">Skin & Modifiers</span>
                  <button 
                    onClick={() => setIsSkinOpen(true)}
                    className="w-full flex items-center justify-between border border-purple-500/30 bg-purple-500/10 py-2 px-3 text-[11px] text-white hover:border-purple-500/60 transition-all rounded-sm group"
                  >
                    <span className="truncate">{settings.skin === '<none>' ? 'Configure...' : settings.skin}</span>
                    <User className="w-3 h-3 text-purple-400" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-[10px] uppercase text-zinc-100">Dermal Overlay (Body Paint)</span>
                <button 
                  onClick={() => setIsBodyPaintOpen(true)}
                  className="w-full flex items-center justify-between border border-purple-500/30 bg-purple-500/10 py-2 px-3 text-[11px] text-white hover:border-purple-500/60 transition-all rounded-sm group"
                >
                  <span className="truncate">{settings.bodyPaint === '<none>' ? 'Apply Paint...' : settings.bodyPaint}</span>
                  <Palette className="w-3 h-3 text-purple-400" />
                </button>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-[10px] uppercase text-zinc-100">Apparel & Jewelry</span>
                <button 
                  onClick={() => setIsClothingOpen(true)}
                  className="w-full flex items-center justify-between border border-purple-500/30 bg-purple-500/10 py-2 px-3 text-[11px] text-white hover:border-purple-500/60 transition-all rounded-sm group"
                >
                  <span className="truncate">{settings.clothing === '<none>' ? 'Select Clothing...' : settings.clothing}</span>
                  <Shirt className="w-3 h-3 text-purple-400" />
                </button>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-[10px] uppercase text-zinc-100">Body Hair Configuration</span>
                <button 
                  onClick={() => setIsBodyHairOpen(true)}
                  className="w-full flex items-center justify-between border border-purple-500/30 bg-purple-500/10 py-2 px-3 text-[11px] text-white hover:border-purple-500/60 transition-all rounded-sm group"
                >
                  <span className="truncate">{settings.bodyHair === '<none>' ? 'Configure hair...' : settings.bodyHair}</span>
                  <Zap className="w-3 h-3 text-purple-400" />
                </button>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-[10px] uppercase text-zinc-100">Equipment & Items</span>
                <button 
                  onClick={() => setIsItemsOpen(true)}
                  className="w-full flex items-center justify-between border border-purple-500/30 bg-purple-500/10 py-2 px-3 text-[11px] text-white hover:border-purple-500/60 transition-all rounded-sm group"
                >
                  <span className="truncate">{settings.items === '<none>' ? 'Select Items...' : settings.items}</span>
                  <Package className="w-3 h-3 text-purple-400" />
                </button>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-[10px] uppercase text-zinc-100">Chronological Matrix</span>
                <button 
                  onClick={() => setIsAgeOpen(true)}
                  className="w-full flex items-center justify-between border border-purple-500/30 bg-purple-500/10 py-2 px-3 text-[11px] text-white hover:border-purple-500/60 transition-all rounded-sm group"
                >
                  <span className="truncate">{settings.age === '<none>' ? 'Select Age...' : settings.age}</span>
                  <Clock className="w-3 h-3 text-purple-400" />
                </button>
              </div>
            </div>

            {/* Aesthetics Group Replacement */}
            <div className="mb-4 space-y-3 bg-white/[0.02] p-3 rounded border border-white/5">
              <label className="text-[9px] uppercase tracking-widest text-purple-400 block font-bold">Ocular & Hair Matrix</label>
              
              {/* Hair Button */}
              <div className="flex flex-col gap-1">
                <span className="text-[10px] uppercase text-zinc-300">Hair Configuration</span>
                <button 
                  onClick={() => setIsHairOpen(true)}
                  className="w-full flex items-center justify-between border border-purple-500/20 bg-purple-500/5 py-2 px-3 text-[11px] text-white hover:border-purple-500/40 transition-all rounded-sm group"
                >
                  <span className="truncate max-w-[200px]">{settings.hair === '<none>' ? 'Select Hair...' : settings.hair}</span>
                  <Scissors className="w-3 h-3 text-purple-500" />
                </button>
              </div>

              {/* Eye Button */}
              <div className="flex flex-col gap-1">
                <span className="text-[10px] uppercase text-zinc-300">Ocular Details</span>
                <button 
                  onClick={() => setIsEyeOpen(true)}
                  className="w-full flex items-center justify-between border border-purple-500/20 bg-purple-500/5 py-2 px-3 text-[11px] text-white hover:border-purple-500/40 transition-all rounded-sm group"
                >
                  <span className="truncate max-w-[200px]">{settings.eyes === '<none>' ? 'Select Eyes...' : settings.eyes}</span>
                  <Eye className="w-3 h-3 text-purple-500" />
                </button>
              </div>
            </div>

            {/* Context Group */}
            <div className="mb-6 space-y-3 bg-white/[0.02] p-3 rounded border border-white/5">
              <label className="text-[9px] uppercase tracking-widest text-purple-400 block font-bold">Environment Matrix</label>
              
              {/* Pose Button */}
              <div className="flex flex-col gap-1">
                <span className="text-[10px] uppercase text-zinc-300">Pose & Expression</span>
                <button 
                  onClick={() => setIsPoseOpen(true)}
                  className="w-full flex items-center justify-between border border-purple-500/20 bg-purple-500/5 py-2 px-3 text-[11px] text-white hover:border-purple-500/40 transition-all rounded-sm group"
                >
                  <span className="truncate max-w-[180px]">{settings.pose === '<none>' ? 'Select Pose...' : settings.pose}</span>
                  <Maximize2 className="w-3 h-3 text-purple-500 group-hover:scale-110 transition-transform" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Location Button */}
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase text-zinc-300">Location</span>
                  <button 
                    onClick={() => setIsLocationOpen(true)}
                    className="w-full flex items-center justify-between border border-purple-500/20 bg-purple-500/5 py-2 px-3 text-[11px] text-white hover:border-purple-500/40 transition-all rounded-sm group"
                  >
                    <span className="truncate">{settings.background === '<none>' ? 'Select...' : settings.background}</span>
                    <MapPin className="w-3 h-3 text-purple-500" />
                  </button>
                </div>
                {/* Lighting Button */}
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase text-zinc-300">Lighting</span>
                  <button 
                    onClick={() => setIsLightingOpen(true)}
                    className="w-full flex items-center justify-between border border-purple-500/20 bg-purple-500/5 py-2 px-3 text-[11px] text-white hover:border-purple-500/40 transition-all rounded-sm group"
                  >
                    <span className="truncate">{settings.lighting === '<none>' ? 'Select...' : settings.lighting}</span>
                    <Sun className="w-3 h-3 text-purple-500" />
                  </button>
                </div>
              </div>
            </div>

            {/* Selector Dialogs */}
            <OriginSelectorDialog 
              isOpen={isOriginOpen}
              onClose={() => setIsOriginOpen(false)}
              initialOrigin={settings.origin}
              onSelect={(origin) => setSettings({ ...settings, origin: origin || '<none>' })}
            />

            <ViewSelectorDialog
              isOpen={isViewOpen}
              onClose={() => setIsViewOpen(false)}
              initialView={settings.perspective}
              onSelect={(perspective) => setSettings({ ...settings, perspective: perspective || '<none>' })}
            />

            <SkinSelectorDialog
              isOpen={isSkinOpen}
              onClose={() => setIsSkinOpen(false)}
              initialSkin={settings.skin}
              onSelect={(skin) => setSettings({ ...settings, skin: skin || '<none>' })}
            />

            <ChestSelectorDialog
              isOpen={isChestOpen}
              onClose={() => setIsChestOpen(false)}
              initialChest={settings.chest}
              onSelect={(chest) => setSettings({ ...settings, chest: chest || '<none>' })}
            />

            <BodyPaintSelectorDialog
              isOpen={isBodyPaintOpen}
              onClose={() => setIsBodyPaintOpen(false)}
              initialPaint={settings.bodyPaint}
              onSelect={(bodyPaint) => setSettings({ ...settings, bodyPaint: bodyPaint || '<none>' })}
            />

            <ClothingSelectorDialog
              isOpen={isClothingOpen}
              onClose={() => setIsClothingOpen(false)}
              initialClothing={settings.clothing}
              onSelect={(clothing) => setSettings({ ...settings, clothing: clothing || 'Nude' })}
            />

            <BodyHairSelectorDialog
              isOpen={isBodyHairOpen}
              onClose={() => setIsBodyHairOpen(false)}
              initialHair={settings.bodyHair}
              onSelect={(bodyHair) => setSettings({ ...settings, bodyHair: bodyHair || '<none>' })}
            />

            <AgeSelectorDialog
              isOpen={isAgeOpen}
              onClose={() => setIsAgeOpen(false)}
              initialAge={settings.age}
              onSelect={(age) => setSettings({ ...settings, age: age || '<none>' })}
            />

            <ItemsSelectorDialog
              isOpen={isItemsOpen}
              onClose={() => setIsItemsOpen(false)}
              initialItems={settings.items}
              onSelect={(items) => setSettings({ ...settings, items: items || '<none>' })}
            />

            <ScenarioDialog 
              isOpen={isScenarioOpen}
              onClose={() => setIsScenarioOpen(false)}
              onProcess={handleScenarioProcess}
            />

            <PoseSelectorDialog 
              isOpen={isPoseOpen}
              onClose={() => setIsPoseOpen(false)}
              initialPoses={settings.pose === '<none>' ? [] : settings.pose.split(', ')}
              initialExpression={settings.expression}
              onSelect={(pose, expression) => setSettings({ ...settings, pose, expression })}
            />

            <LocationSelectorDialog
              isOpen={isLocationOpen}
              onClose={() => setIsLocationOpen(false)}
              initialLocation={settings.background}
              onSelect={(background) => setSettings({ ...settings, background: background || '<none>' })}
            />

            <LightingSelectorDialog
              isOpen={isLightingOpen}
              onClose={() => setIsLightingOpen(false)}
              initialLighting={settings.lighting}
              onSelect={(lighting) => setSettings({ ...settings, lighting: lighting || '<none>' })}
            />

            <HairSelectorDialog
              isOpen={isHairOpen}
              onClose={() => setIsHairOpen(false)}
              initialHair={settings.hair}
              onSelect={(hair) => setSettings({ ...settings, hair: hair || '<none>' })}
            />

            <EyeSelectorDialog
              isOpen={isEyeOpen}
              onClose={() => setIsEyeOpen(false)}
              initialEyes={settings.eyes}
              onSelect={(eyes) => setSettings({ ...settings, eyes: eyes || '<none>' })}
            />

            <Dialog 
              isOpen={showImagePreview} 
              onClose={() => setShowImagePreview(false)} 
              title="Neural Output Reconstruction"
            >
              <div className="w-full h-full min-h-[60vh] flex flex-col items-center justify-center relative bg-black rounded-lg border border-white/5">
                {imagePreviewSrc ? (
                  <ImageViewer src={imagePreviewSrc} className="w-full h-full" />
                ) : (
                  <div className="text-zinc-500 italic">No image source data available.</div>
                )}
              </div>
            </Dialog>


            {/* Execution Controls */}
            <div className="flex gap-2">
                <button 
                    onClick={handleGenerate}
                    disabled={isGenerating}
                    className="flex-1 bg-purple-600 text-white py-3 uppercase text-[12px] font-bold tracking-[0.2em] hover:bg-purple-500 transition-all disabled:opacity-30 active:scale-[0.98] shadow-[0_0_20px_rgba(168,85,247,0.2)] rounded-sm"
                >
                    {isGenerating ? 'Synthesizing...' : 'Generate Sequence'}
                </button>
                <button 
                    onClick={() => setIsScenarioOpen(true)}
                    disabled={isGenerating}
                    className="flex items-center justify-center gap-3 bg-zinc-800 hover:bg-zinc-700 text-zinc-100 px-6 text-xs font-bold uppercase tracking-[0.2em] transition-all disabled:opacity-50 disabled:cursor-not-allowed rounded-sm border border-white/5"
                    title="Narrative Sync"
                >
                    <ScrollText className="w-4 h-4" />
                </button>
            </div>
          </div>
        </aside>

        {/* Right Side: Preview/Output Area */}
        <section className="col-span-8 p-10 flex flex-col relative overflow-hidden bg-[#0a0a0a]">
          <div className="absolute top-0 right-0 p-8 pointer-events-none opacity-10">
            <div className="w-24 h-24 border border-purple-500/30 flex items-center justify-center rotate-45">
              <div className="w-2 h-2 bg-purple-500"></div>
            </div>
          </div>

          <div className="mb-6 flex-1 flex flex-col gap-6">
            {/* Positive Prompt */}
            <div className="flex-1 flex flex-col min-h-0">
              <div className="flex items-center justify-between mb-3 border-b border-white/5 pb-2">
                <div className="flex items-center gap-6">
                  <h2 className="text-[10px] uppercase tracking-[0.4em] text-zinc-100 font-bold">Positive Matrix Sequence</h2>
                  <button 
                      onClick={handleGenerateImage}
                      disabled={!lastResult || isGenerating}
                      className="flex items-center gap-2 px-3 py-1 bg-purple-600/20 border border-purple-500/40 text-[9px] uppercase tracking-widest text-purple-300 hover:bg-purple-600 hover:text-white transition-all disabled:opacity-30 rounded-sm"
                      title="Generate Image from Matrix"
                  >
                      <ImageIconLucide className="w-3 h-3" />
                      Image
                  </button>
                  <div className="flex bg-white/5 p-0.5 rounded-sm">
                    {(['short', 'medium', 'long'] as const).map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={cn(
                                "px-3 py-1 text-[9px] uppercase tracking-widest transition-all rounded-sm",
                                activeTab === tab ? "bg-purple-600 text-white shadow-lg" : "text-zinc-500 hover:text-zinc-300"
                            )}
                        >
                            {tab}
                        </button>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-4">
                    {lastResult && (
                        <span className={cn(
                            "text-[9px] font-mono px-2 py-0.5 rounded border",
                            estimateTokens(activeTab === 'short' ? lastResult.positive_short : activeTab === 'medium' ? lastResult.positive_medium : lastResult.positive_long) > (activeTab === 'short' ? 65 : activeTab === 'medium' ? 125 : 1000) 
                                ? "border-amber-400/50 text-amber-400" 
                                : "border-purple-400/40 text-purple-300"
                        )}>
                            {estimateTokens(activeTab === 'short' ? lastResult.positive_short : activeTab === 'medium' ? lastResult.positive_medium : lastResult.positive_long)} / {activeTab === 'short' ? 60 : activeTab === 'medium' ? 120 : '∞'} TOKENS
                        </span>
                    )}
                    {lastResult && (
                    <button 
                        onClick={() => handleCopy('pos')}
                        className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-purple-400 hover:text-white transition-colors"
                    >
                        {copied === 'pos' ? <Check className="w-3 h-3 text-green-500" /> : <Copy className="w-3 h-3" />}
                        {copied === 'pos' ? 'Copied' : 'Copy'}
                    </button>
                    )}
                </div>
              </div>
              
              <div className="flex-1 p-6 border border-white/10 bg-white/[0.02] rounded-sm shadow-2xl relative flex flex-col group transition-all hover:border-purple-500/20">
                <div className="absolute -top-3 left-6 bg-[#0a0a0a] px-3 text-[9px] font-mono tracking-widest text-purple-500/60 uppercase">
                    XL-POS-{activeTab.toUpperCase()}
                </div>
                
                <div className="flex-1 text-[17px] font-serif leading-[1.6] text-zinc-100 italic transition-all overflow-y-auto no-scrollbar">
                  {isGenerating ? (
                    <div className="h-full flex flex-col items-center justify-center gap-4 text-zinc-500">
                      <div className="flex gap-1.5">
                        <div className="w-1 h-6 bg-purple-500/20 animate-pulse [animation-delay:0ms]" />
                        <div className="w-1 h-6 bg-purple-500/40 animate-pulse [animation-delay:150ms]" />
                        <div className="w-1 h-6 bg-purple-500/60 animate-pulse [animation-delay:300ms]" />
                      </div>
                      <span className="text-[9px] uppercase tracking-[0.3em] font-bold">Neural Synthesis</span>
                    </div>
                  ) : lastResult ? (
                    <div className="whitespace-pre-wrap group-hover:text-white transition-colors duration-500">
                      {activeTab === 'short' ? lastResult.positive_short : activeTab === 'medium' ? lastResult.positive_medium : lastResult.positive_long}
                    </div>
                  ) : (
                    <div className="text-zinc-800 select-none text-center mt-12 uppercase tracking-[0.5em] text-[10px]">
                      Awaiting Neural Feed
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Negative Prompt */}
            <div className="h-1/3 flex flex-col min-h-0">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <h2 className="text-[10px] uppercase tracking-[0.4em] text-zinc-100 font-bold">Negative Constraint Matrix</h2>
                  {lastResult?.negative && (
                    <span className="text-[9px] font-mono px-2 py-0.5 rounded border border-red-400/40 text-red-300">
                      {estimateTokens(lastResult.negative)} TOKENS
                    </span>
                  )}
                </div>
                {lastResult?.negative && (
                  <button 
                    onClick={() => handleCopy('neg')}
                    className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-red-400/70 hover:text-red-400 transition-colors"
                  >
                    {copied === 'neg' ? <Check className="w-3 h-3 text-green-500" /> : <Copy className="w-3 h-3" />}
                    {copied === 'neg' ? 'Copied' : 'Copy'}
                  </button>
                )}
              </div>
              
              <div className="flex-1 p-5 border border-white/5 bg-white/[0.01] rounded-sm shadow-xl relative flex flex-col group transition-all hover:border-red-500/10">
                <div className="absolute -top-3 left-6 bg-[#0a0a0a] px-3 text-[9px] font-mono tracking-widest text-red-500/40 uppercase">XL-NEG-V3</div>
                
                <div className="flex-1 text-[13px] font-mono leading-relaxed text-zinc-400 transition-all overflow-y-auto no-scrollbar">
                  {isGenerating ? (
                    <div className="h-full flex items-center justify-center">
                       <span className="text-[8px] uppercase tracking-[0.2em] font-bold text-zinc-700 animate-pulse">Filtering Entropy</span>
                    </div>
                  ) : lastResult?.negative ? (
                    <div className="whitespace-pre-wrap group-hover:text-zinc-300 transition-colors duration-500">
                      {lastResult.negative}
                    </div>
                  ) : (
                    <div className="text-zinc-900 select-none text-center mt-6 uppercase tracking-[0.5em] text-[8px]">
                      VOID
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Logic Footer */}
          <div className="grid grid-cols-4 gap-8 border-t border-white/5 pt-6">
            <div>
              <h3 className="text-[8px] uppercase tracking-widest text-zinc-600 mb-2 font-bold">Engine</h3>
              <ul className="text-[10px] space-y-1.5 text-zinc-500 font-mono">
                <li>SDXL Base 1.0</li>
                <li>Weight Bias (1.4x)</li>
              </ul>
            </div>
            <div>
              <h3 className="text-[8px] uppercase tracking-widest text-zinc-600 mb-2 font-bold">Constraints</h3>
              <ul className="text-[10px] space-y-1.5 text-zinc-500 font-mono">
                <li>Sanitize Colors</li>
                <li>Age Fix: 21</li>
              </ul>
            </div>
            <div>
              <h3 className="text-[8px] uppercase tracking-widest text-zinc-600 mb-2 font-bold">Matrix</h3>
              <ul className="text-[10px] space-y-1.5 text-zinc-500 font-mono">
                <li>Resolution: XL</li>
                <li>Steps: High</li>
              </ul>
            </div>
            <div className="flex flex-col justify-end items-end">
               <div className="flex items-end gap-2 px-2 mb-2">
                {[8, 16, 12, 24, 6, 14].map((h, i) => (
                  <div 
                    key={i}
                    style={{ height: h }}
                    className={cn(
                      "w-[1px] bg-purple-500/20",
                      isGenerating && "animate-pulse"
                    )}
                  />
                ))}
              </div>
              <div className="text-[7px] tracking-[0.4em] text-zinc-700 uppercase font-bold">Link Stable</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
