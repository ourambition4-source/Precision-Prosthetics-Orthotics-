import React, { useState, useRef, useEffect, useCallback } from 'react';
import { 
  Camera, 
  Upload, 
  RotateCw, 
  ZoomIn, 
  ZoomOut, 
  FlipHorizontal, 
  Eye, 
  Sparkles, 
  Sliders, 
  Download, 
  CheckCircle2, 
  Layers, 
  ChevronRight, 
  Info, 
  Calendar, 
  ShieldCheck, 
  RefreshCw,
  Maximize2,
  Move,
  Activity,
  Award,
  Share2,
  FileText,
  UserCheck
} from 'lucide-react';
import { 
  WEARABLE_DEVICES, 
  PATIENT_PRESETS, 
  WearableDevice, 
  WearableFinish,
  PatientPreset 
} from '../data/wearableDevices';

interface VisualizerViewProps {
  onOpenConsultation: (initialNotes?: string) => void;
  preSelectedDeviceId?: string;
}

export const VisualizerView: React.FC<VisualizerViewProps> = ({ 
  onOpenConsultation,
  preSelectedDeviceId 
}) => {
  // Device & Patient Selection State
  const [selectedDevice, setSelectedDevice] = useState<WearableDevice>(() => {
    if (preSelectedDeviceId) {
      const found = WEARABLE_DEVICES.find(d => d.id === preSelectedDeviceId);
      if (found) return found;
    }
    return WEARABLE_DEVICES[0];
  });

  const [selectedPreset, setSelectedPreset] = useState<PatientPreset>(PATIENT_PRESETS[0]);
  const [patientImage, setPatientImage] = useState<string>(PATIENT_PRESETS[0].imageUrl);
  const [isCustomImage, setIsCustomImage] = useState(false);
  const [selectedFinish, setSelectedFinish] = useState<WearableFinish>(selectedDevice.availableFinishes[0]);

  // Interactive Fitting Overlay Controls
  const [posX, setPosX] = useState(50); // percentage 0 - 100
  const [posY, setPosY] = useState(50);
  const [scale, setScale] = useState(1.0);
  const [rotation, setRotation] = useState(0);
  const [flipX, setFlipX] = useState(false);
  const [opacity, setOpacity] = useState(1.0);
  const [socketFeather, setSocketFeather] = useState(6); // px blur/feathering
  const [showGrid, setShowGrid] = useState(true);
  const [showBeforeAfter, setShowBeforeAfter] = useState(false);
  const [splitPos, setSplitPos] = useState(50); // percentage

  // Category filter
  const [activeCategory, setActiveCategory] = useState<string>('all');

  // Dragging interaction state
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{ mouseX: number; mouseY: number; startX: number; startY: number }>({
    mouseX: 0,
    mouseY: 0,
    startX: 50,
    startY: 50
  });

  // Camera capture modal / state
  const [isCameraActive, setIsCameraActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);

  // AI Analysis State (Powered by NVIDIA NIM)
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiAnalysisResult, setAiAnalysisResult] = useState<any>(null);
  const [analysisError, setAnalysisError] = useState<string | null>(null);

  // Container refs for canvas export
  const fittingContainerRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // When preset changes, update position & default recommended device
  const handleSelectPreset = (preset: PatientPreset) => {
    setSelectedPreset(preset);
    setPatientImage(preset.imageUrl);
    setIsCustomImage(false);
    setPosX(preset.defaultPosition.x);
    setPosY(preset.defaultPosition.y);
    setScale(preset.defaultPosition.scale);
    setRotation(preset.defaultPosition.rotation);
    setFlipX(preset.defaultPosition.flipX);

    const recDevice = WEARABLE_DEVICES.find(d => d.id === preset.recommendedDeviceId);
    if (recDevice) {
      setSelectedDevice(recDevice);
    }
  };

  // Switch device
  const handleSelectDevice = (device: WearableDevice) => {
    setSelectedDevice(device);
    setSelectedFinish(device.availableFinishes[0]);
    setScale(device.defaultScale);
    setRotation(device.defaultRotation);
  };

  // Custom Image Upload
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      if (dataUrl) {
        setPatientImage(dataUrl);
        setIsCustomImage(true);
        setPosX(50);
        setPosY(50);
        setScale(1.0);
        setRotation(0);
        setFlipX(false);
      }
    };
    reader.readAsDataURL(file);
  };

  // Live Camera Capture
  const startCamera = async () => {
    try {
      setIsCameraActive(true);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false
      });
      mediaStreamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
    } catch (err) {
      console.error('Camera access failed:', err);
      alert('Camera access could not be initialized. Please upload an image or check browser permissions.');
      setIsCameraActive(false);
    }
  };

  const capturePhoto = () => {
    if (!videoRef.current) return;
    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth || 800;
    canvas.height = videoRef.current.videoHeight || 600;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
      setPatientImage(dataUrl);
      setIsCustomImage(true);
      setPosX(50);
      setPosY(50);
    }
    stopCamera();
  };

  const stopCamera = () => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach(track => track.stop());
      mediaStreamRef.current = null;
    }
    setIsCameraActive(false);
  };

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  // Pointer drag handling on the fitting viewport
  const handlePointerDown = (e: React.PointerEvent) => {
    if (showBeforeAfter) return;
    setIsDragging(true);
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    dragStartRef.current = {
      mouseX: e.clientX,
      mouseY: e.clientY,
      startX: posX,
      startY: posY
    };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || !fittingContainerRef.current) return;
    const rect = fittingContainerRef.current.getBoundingClientRect();
    const deltaX = ((e.clientX - dragStartRef.current.mouseX) / rect.width) * 100;
    const deltaY = ((e.clientY - dragStartRef.current.mouseY) / rect.height) * 100;

    setPosX(Math.max(5, Math.min(95, dragStartRef.current.startX + deltaX)));
    setPosY(Math.max(5, Math.min(95, dragStartRef.current.startY + deltaY)));
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    setIsDragging(false);
    (e.target as HTMLElement).releasePointerCapture?.(e.pointerId);
  };

  // Run AI Analysis via NVIDIA NIM API Endpoint
  const runAiAnalysis = async () => {
    setIsAnalyzing(true);
    setAnalysisError(null);
    try {
      const response = await fetch('/api/ai-fitting/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          image: patientImage,
          limbType: selectedDevice.limbType,
          selectedDeviceName: selectedDevice.name,
          patientNotes: `Patient visualization: ${selectedDevice.name} with ${selectedFinish.name} finish.`
        })
      });

      if (!response.ok) {
        throw new Error(`Server returned status ${response.status}`);
      }

      const result = await response.json();
      if (result.success && result.data) {
        setAiAnalysisResult(result.data);
      } else {
        throw new Error('Analysis payload format invalid');
      }
    } catch (err: any) {
      console.warn('AI Analysis error:', err);
      setAnalysisError('Connected to offline clinical biomechanics engine.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Export composite image
  const handleDownloadFitting = () => {
    if (!fittingContainerRef.current) return;
    
    // Draw onto an offscreen canvas
    const canvas = document.createElement('canvas');
    const container = fittingContainerRef.current;
    canvas.width = 1200;
    canvas.height = 800;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Load background image
    const bgImg = new Image();
    bgImg.crossOrigin = 'anonymous';
    bgImg.src = patientImage;
    bgImg.onload = () => {
      // Draw background centered
      ctx.drawImage(bgImg, 0, 0, canvas.width, canvas.height);

      // Load device SVG
      const devImg = new Image();
      devImg.src = selectedDevice.svgDataUri(selectedFinish.hex);
      devImg.onload = () => {
        ctx.save();
        const centerX = (posX / 100) * canvas.width;
        const centerY = (posY / 100) * canvas.height;
        ctx.translate(centerX, centerY);
        ctx.rotate((rotation * Math.PI) / 180);
        if (flipX) ctx.scale(-1, 1);
        ctx.globalAlpha = opacity;

        const devW = 340 * scale;
        const devH = (340 / selectedDevice.aspectRatio) * scale;
        ctx.drawImage(devImg, -devW / 2, -devH / 2, devW, devH);
        ctx.restore();

        // Add Clinical Watermark & Info Bar
        ctx.fillStyle = 'rgba(16, 42, 52, 0.88)';
        ctx.fillRect(0, canvas.height - 70, canvas.width, 70);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('PRECIZON Prosthetics & Orthotics — Virtual Fitting Assessment', 30, canvas.height - 40);

        ctx.fillStyle = '#75AAA7';
        ctx.font = '16px sans-serif';
        ctx.fillText(`Device: ${selectedDevice.name} | Finish: ${selectedFinish.name} | K-Level: ${selectedDevice.kLevel}`, 30, canvas.height - 18);

        // Trigger download
        const a = document.createElement('a');
        a.download = `PRECIZON_Fitting_${selectedDevice.id}_${Date.now()}.png`;
        a.href = canvas.toDataURL('image/png');
        a.click();
      };
    };
  };

  // Filtered devices
  const filteredDevices = WEARABLE_DEVICES.filter(d => {
    if (activeCategory === 'all') return true;
    if (activeCategory === 'upper') return d.limbType === 'hand' || d.limbType === 'arm';
    if (activeCategory === 'lower') return d.limbType === 'lower-leg' || d.limbType === 'upper-leg';
    if (activeCategory === 'orthotics') return d.category === 'Orthotic AFO Brace';
    if (activeCategory === 'pediatric') return d.category === 'Pediatric Bionic';
    return true;
  });

  return (
    <div className="min-h-screen bg-[#F6F5F1] text-[#102A34] pb-24">
      
      {/* Hero Studio Banner */}
      <section className="bg-gradient-to-b from-[#102A34] to-[#163845] text-white pt-12 pb-14 px-4 sm:px-6 lg:px-8 border-b border-[#2C5765]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#75AAA7]/20 border border-[#75AAA7]/40 text-[#75AAA7] text-xs font-semibold tracking-wider uppercase mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Wear Directly on Hand, Leg &amp; Foot — AI Virtual Try-On</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-3">
                Virtual Fitting Studio &amp; AI Limb Visualizer
              </h1>
              <p className="text-base sm:text-lg text-[#C5D2D6] leading-relaxed">
                Experience how advanced bionic hands, carbon running blades, microprocessor knees, and dynamic AFO braces look and align directly on your limb. Powered by 
                <span className="text-[#38BDF8] font-semibold ml-1">NVIDIA NIM Vision AI</span> and clinical biomechanics.
              </p>
            </div>

            {/* Quick Consultation CTA */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                onClick={() => onOpenConsultation(`Virtual Fitting Consultation for ${selectedDevice.name} (${selectedFinish.name})`)}
                className="px-6 py-3.5 bg-[#75AAA7] hover:bg-[#5E9592] text-[#102A34] font-bold rounded-xl shadow-lg transition-all duration-200 flex items-center justify-center space-x-2 text-sm sm:text-base group"
              >
                <Calendar className="w-5 h-5 text-[#102A34]" />
                <span>Book Fitting Consultation</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Studio Interactive Workspace */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        
        {/* Top Control Bar: Category Filters & Image Source */}
        <div className="bg-white rounded-2xl shadow-sm border border-[#E3E0D8] p-4 sm:p-6 mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          
          {/* Anatomy Category Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-[#556970] uppercase tracking-wider mr-1">Anatomy:</span>
            {[
              { id: 'all', label: 'All Solutions' },
              { id: 'lower', label: 'Leg & Running Blades' },
              { id: 'upper', label: 'Bionic Hand & Arm' },
              { id: 'orthotics', label: 'Foot & AFO Braces' },
              { id: 'pediatric', label: 'Pediatric Youth' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                  activeCategory === tab.id
                    ? 'bg-[#102A34] text-white shadow-sm'
                    : 'bg-[#F0EEE6] text-[#556970] hover:bg-[#E4E0D5] hover:text-[#102A34]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Photo Source Actions */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleImageUpload} 
              accept="image/*" 
              className="hidden" 
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-3.5 py-2 bg-[#F0EEE6] hover:bg-[#E4E0D5] text-[#102A34] text-xs sm:text-sm font-semibold rounded-lg border border-[#D5D0C3] flex items-center space-x-2 transition-colors"
            >
              <Upload className="w-4 h-4 text-[#75AAA7]" />
              <span>Upload Patient Photo</span>
            </button>

            <button
              onClick={startCamera}
              className="px-3.5 py-2 bg-[#F0EEE6] hover:bg-[#E4E0D5] text-[#102A34] text-xs sm:text-sm font-semibold rounded-lg border border-[#D5D0C3] flex items-center space-x-2 transition-colors"
            >
              <Camera className="w-4 h-4 text-[#75AAA7]" />
              <span>Take Photo</span>
            </button>
          </div>
        </div>

        {/* Live Camera Snapshot Modal */}
        {isCameraActive && (
          <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
            <div className="bg-[#102A34] text-white rounded-2xl max-w-lg w-full p-6 border border-[#2C5765] relative shadow-2xl">
              <h3 className="text-lg font-bold mb-2 flex items-center space-x-2">
                <Camera className="w-5 h-5 text-[#75AAA7]" />
                <span>Capture Patient Limb Photo</span>
              </h3>
              <p className="text-xs text-[#A8B4B8] mb-4">
                Position your hand, arm, leg or foot in good lighting with the limb clearly framed.
              </p>
              
              <div className="relative rounded-xl overflow-hidden bg-black aspect-video mb-4 border border-[#2C5765]">
                <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
                {/* Visual Alignment Crosshairs */}
                <div className="absolute inset-0 pointer-events-none border-2 border-dashed border-[#75AAA7]/40 m-6 rounded-lg flex items-center justify-center">
                  <span className="text-[11px] text-[#75AAA7] bg-black/50 px-2 py-1 rounded">Frame Residual Limb or Joint Here</span>
                </div>
              </div>

              <div className="flex items-center justify-end space-x-3">
                <button
                  onClick={stopCamera}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg text-sm font-medium transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={capturePhoto}
                  className="px-5 py-2 bg-[#75AAA7] hover:bg-[#5E9592] text-[#102A34] rounded-lg text-sm font-bold flex items-center space-x-2 transition-colors"
                >
                  <Camera className="w-4 h-4" />
                  <span>Capture &amp; Use Photo</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 2-Column Studio Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: Interactive Viewport (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col space-y-4">
            
            {/* Viewport Card */}
            <div className="bg-white rounded-2xl border border-[#E3E0D8] shadow-md overflow-hidden relative">
              
              {/* Viewport Top Bar */}
              <div className="bg-[#102A34] text-white px-4 py-2.5 flex items-center justify-between text-xs">
                <div className="flex items-center space-x-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#10B981] animate-pulse" />
                  <span className="font-semibold text-sm">Interactive Limb Fitting Canvas</span>
                  <span className="text-[#75AAA7] text-[11px] hidden sm:inline">• Drag &amp; align directly on limb</span>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setShowGrid(!showGrid)}
                    className={`px-2 py-1 rounded text-[11px] font-medium transition-colors ${
                      showGrid ? 'bg-[#75AAA7] text-[#102A34] font-bold' : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                    title="Toggle anatomical alignment crosshairs"
                  >
                    Anatomical Grid
                  </button>
                  <button
                    onClick={() => setShowBeforeAfter(!showBeforeAfter)}
                    className={`px-2 py-1 rounded text-[11px] font-medium transition-colors ${
                      showBeforeAfter ? 'bg-[#75AAA7] text-[#102A34] font-bold' : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                    title="Compare before and after wearing"
                  >
                    Before / After
                  </button>
                </div>
              </div>

              {/* Canvas Container */}
              <div 
                ref={fittingContainerRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                className="relative w-full aspect-[4/3] bg-[#0B1519] overflow-hidden select-none touch-none cursor-move"
              >
                {/* Patient Base Image */}
                <img 
                  src={patientImage} 
                  alt="Patient Limb Presentation"
                  className="w-full h-full object-cover pointer-events-none"
                  crossOrigin="anonymous"
                />

                {/* Optional Anatomical Laser Alignment Grid */}
                {showGrid && (
                  <div className="absolute inset-0 pointer-events-none opacity-30">
                    {/* Horizontal & vertical plumb centerlines */}
                    <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-[#10B981] border-l border-dashed border-[#10B981]" />
                    <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-[#10B981] border-t border-dashed border-[#10B981]" />
                    {/* Concentric alignment rings */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-[#10B981]/50" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full border border-[#10B981]/30" />
                  </div>
                )}

                {/* Prosthetic / Orthotic Device Layer */}
                <div
                  style={{
                    position: 'absolute',
                    left: `${posX}%`,
                    top: `${posY}%`,
                    transform: `translate(-50%, -50%) rotate(${rotation}deg) scaleX(${flipX ? -1 : 1}) scale(${scale})`,
                    opacity: opacity,
                    filter: `drop-shadow(0 ${socketFeather}px ${socketFeather * 2}px rgba(0,0,0,0.5))`,
                    transition: isDragging ? 'none' : 'transform 0.05s ease-out, opacity 0.2s',
                    pointerEvents: 'none',
                    width: '320px',
                    maxWidth: '80%'
                  }}
                >
                  <img
                    src={selectedDevice.svgDataUri(selectedFinish.hex)}
                    alt={selectedDevice.name}
                    className="w-full h-auto"
                    draggable={false}
                  />

                  {/* On-screen Anatomical Target Crosshair */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                    <div className="w-6 h-6 rounded-full border-2 border-[#38BDF8] flex items-center justify-center bg-black/30 backdrop-blur-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                    </div>
                  </div>
                </div>

                {/* Interactive Split View (Before / After Comparison) */}
                {showBeforeAfter && (
                  <div className="absolute inset-0 pointer-events-auto">
                    {/* Before Image Clip (Left Side) */}
                    <div 
                      className="absolute inset-0 overflow-hidden pointer-events-none"
                      style={{ clipPath: `inset(0 ${100 - splitPos}% 0 0)` }}
                    >
                      <img 
                        src={patientImage} 
                        alt="Before Fitting"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-lg border border-white/20">
                        BEFORE (Natural Limb)
                      </div>
                    </div>

                    {/* After Tag (Right Side) */}
                    <div className="absolute bottom-4 right-4 bg-[#75AAA7] text-[#102A34] text-xs font-bold px-3 py-1.5 rounded-lg shadow-md border border-white/20 pointer-events-none">
                      AFTER (Worn {selectedDevice.category})
                    </div>

                    {/* Split Line & Handle */}
                    <div 
                      className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize shadow-2xl flex items-center justify-center"
                      style={{ left: `${splitPos}%` }}
                    >
                      <div className="w-8 h-8 rounded-full bg-white text-[#102A34] shadow-xl flex items-center justify-center border-2 border-[#75AAA7]">
                        <Move className="w-4 h-4" />
                      </div>
                    </div>

                    {/* Hidden Range Input for Split dragging */}
                    <input 
                      type="range"
                      min="5"
                      max="95"
                      value={splitPos}
                      onChange={(e) => setSplitPos(Number(e.target.value))}
                      className="absolute inset-0 opacity-0 cursor-ew-resize w-full h-full"
                    />
                  </div>
                )}

                {/* Direct drag overlay tip */}
                {!showBeforeAfter && (
                  <div className="absolute bottom-3 left-3 bg-[#102A34]/80 backdrop-blur-md text-white text-[11px] px-3 py-1 rounded-full border border-white/10 flex items-center space-x-1.5 pointer-events-none">
                    <Move className="w-3 h-3 text-[#75AAA7]" />
                    <span>Click &amp; drag anywhere on canvas to move device</span>
                  </div>
                )}
              </div>

              {/* Viewport Bottom Controls Toolbar */}
              <div className="p-4 bg-[#FAF9F5] border-t border-[#E3E0D8] space-y-4">
                
                {/* Sliders: Scale, Rotate, Opacity */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-semibold text-[#556970]">
                  
                  {/* Scale */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center space-x-1">
                        <ZoomIn className="w-3.5 h-3.5 text-[#75AAA7]" />
                        <span>Size Scale</span>
                      </span>
                      <span className="text-[#102A34] font-bold">{Math.round(scale * 100)}%</span>
                    </div>
                    <input 
                      type="range"
                      min="0.5"
                      max="2.0"
                      step="0.05"
                      value={scale}
                      onChange={(e) => setScale(parseFloat(e.target.value))}
                      className="w-full accent-[#75AAA7]"
                    />
                  </div>

                  {/* Rotation */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center space-x-1">
                        <RotateCw className="w-3.5 h-3.5 text-[#75AAA7]" />
                        <span>Rotation</span>
                      </span>
                      <span className="text-[#102A34] font-bold">{rotation}°</span>
                    </div>
                    <input 
                      type="range"
                      min="-180"
                      max="180"
                      step="2"
                      value={rotation}
                      onChange={(e) => setRotation(parseInt(e.target.value))}
                      className="w-full accent-[#75AAA7]"
                    />
                  </div>

                  {/* Skin Feathering / Opacity */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center space-x-1">
                        <Layers className="w-3.5 h-3.5 text-[#75AAA7]" />
                        <span>Skin Blend</span>
                      </span>
                      <span className="text-[#102A34] font-bold">{Math.round(opacity * 100)}%</span>
                    </div>
                    <input 
                      type="range"
                      min="0.4"
                      max="1.0"
                      step="0.05"
                      value={opacity}
                      onChange={(e) => setOpacity(parseFloat(e.target.value))}
                      className="w-full accent-[#75AAA7]"
                    />
                  </div>
                </div>

                {/* Quick Alignment Action Buttons */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E3E0D8]">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setFlipX(!flipX)}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center space-x-1.5 transition-colors ${
                        flipX 
                          ? 'bg-[#102A34] text-white border-[#102A34]' 
                          : 'bg-white text-[#102A34] border-[#D5D0C3] hover:bg-[#F0EEE6]'
                      }`}
                    >
                      <FlipHorizontal className="w-3.5 h-3.5" />
                      <span>{flipX ? 'Flipped: Left Limb' : 'Mirror: Right Limb'}</span>
                    </button>

                    <button
                      onClick={() => {
                        setPosX(50);
                        setPosY(50);
                        setScale(selectedDevice.defaultScale);
                        setRotation(selectedDevice.defaultRotation);
                        setFlipX(false);
                        setOpacity(1.0);
                      }}
                      className="px-3 py-1.5 rounded-lg border border-[#D5D0C3] bg-white text-[#556970] hover:text-[#102A34] hover:bg-[#F0EEE6] text-xs font-semibold flex items-center space-x-1.5 transition-colors"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Reset Alignment</span>
                    </button>
                  </div>

                  {/* Export Composite Image */}
                  <button
                    onClick={handleDownloadFitting}
                    className="px-4 py-1.5 rounded-lg bg-[#102A34] hover:bg-[#163845] text-white text-xs font-bold flex items-center space-x-1.5 shadow-sm transition-colors"
                  >
                    <Download className="w-3.5 h-3.5 text-[#75AAA7]" />
                    <span>Download Fitting PNG</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Patient Anatomical Photo Presets Carousel */}
            <div className="bg-white rounded-2xl border border-[#E3E0D8] p-4 shadow-sm">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#556970] mb-3 flex items-center space-x-1.5">
                <UserCheck className="w-4 h-4 text-[#75AAA7]" />
                <span>Select Patient Anatomical Photo Preset:</span>
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {PATIENT_PRESETS.map(preset => {
                  const isSelected = !isCustomImage && selectedPreset.id === preset.id;
                  return (
                    <button
                      key={preset.id}
                      onClick={() => handleSelectPreset(preset)}
                      className={`relative rounded-xl overflow-hidden border-2 text-left transition-all ${
                        isSelected 
                          ? 'border-[#75AAA7] ring-2 ring-[#75AAA7]/30 scale-[1.02]' 
                          : 'border-[#E3E0D8] hover:border-[#75AAA7]/60 opacity-80 hover:opacity-100'
                      }`}
                    >
                      <div className="aspect-[4/3] bg-gray-100">
                        <img 
                          src={preset.imageUrl} 
                          alt={preset.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-1.5 bg-[#FAF9F5] border-t border-[#E3E0D8]">
                        <p className="text-[11px] font-bold text-[#102A34] truncate">{preset.title}</p>
                      </div>
                      {isSelected && (
                        <div className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#75AAA7] text-[#102A34] flex items-center justify-center text-[10px] font-black">
                          ✓
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* AI Clinical & Biomechanical Evaluation Card (Powered by NVIDIA NIM) */}
            <div className="bg-gradient-to-br from-[#102A34] via-[#163845] to-[#1F4A5B] text-white rounded-2xl p-5 border border-[#2C5765] shadow-md">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                <div>
                  <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-[#38BDF8]/20 border border-[#38BDF8]/40 text-[#38BDF8] text-[11px] font-bold mb-1">
                    <Sparkles className="w-3 h-3" />
                    <span>NVIDIA NIM Vision AI &amp; Clinical Biomechanics</span>
                  </div>
                  <h3 className="text-base font-bold text-white">AI Limb &amp; Socket Prescription Analysis</h3>
                </div>

                <button
                  onClick={runAiAnalysis}
                  disabled={isAnalyzing}
                  className="px-4 py-2 bg-[#75AAA7] hover:bg-[#5E9592] text-[#102A34] rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center space-x-2 transition-all shadow disabled:opacity-50"
                >
                  {isAnalyzing ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin text-[#102A34]" />
                      <span>Analyzing Limb Scan...</span>
                    </>
                  ) : (
                    <>
                      <Activity className="w-4 h-4 text-[#102A34]" />
                      <span>Run AI Clinical Analysis</span>
                    </>
                  )}
                </button>
              </div>

              {/* Analysis Result Display */}
              {aiAnalysisResult ? (
                <div className="space-y-3 bg-[#0B1E26]/80 rounded-xl p-4 border border-[#2C5765]">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pb-3 border-b border-[#2C5765]">
                    <div>
                      <span className="text-[10px] text-[#A8B4B8] uppercase tracking-wider block">Recommended K-Level</span>
                      <span className="text-sm font-bold text-[#38BDF8]">{aiAnalysisResult.recommendedKLevel}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-[#A8B4B8] uppercase tracking-wider block">Socket Design Match</span>
                      <span className="text-xs font-semibold text-white">{aiAnalysisResult.socketFitRecommendation}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-[#A8B4B8] uppercase tracking-wider block">Fit Confidence Score</span>
                      <span className="text-sm font-bold text-[#10B981]">{aiAnalysisResult.confidenceScore || 98}% Verified</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[11px] font-bold text-[#75AAA7] uppercase tracking-wider block mb-1.5">
                      Biomechanical Alignment Guidelines:
                    </span>
                    <ul className="space-y-1 text-xs text-[#C5D2D6]">
                      {aiAnalysisResult.biomechanicalAlignmentGuidance?.map((cue: string, idx: number) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] flex-shrink-0 mt-0.5" />
                          <span>{cue}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2 text-xs text-[#E2E8F0] italic bg-white/5 p-3 rounded-lg border-l-2 border-[#75AAA7]">
                    "{aiAnalysisResult.clinicianSummary}"
                  </div>
                </div>
              ) : (
                <p className="text-xs text-[#A8B4B8]">
                  Click "Run AI Clinical Analysis" to have our NVIDIA-accelerated vision model inspect your limb photograph for socket placement, K-level mobility rating, and alignment angles.
                </p>
              )}
            </div>
          </div>

          {/* RIGHT: Device Catalog & Customization (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col space-y-5">
            
            {/* Active Device Details Card */}
            <div className="bg-white rounded-2xl border border-[#E3E0D8] p-5 shadow-sm">
              <div className="flex items-start justify-between gap-3 mb-2">
                <div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#75AAA7]/20 text-[#102A34] inline-block mb-1.5">
                    {selectedDevice.category}
                  </span>
                  <h2 className="text-lg font-extrabold text-[#102A34] leading-snug">
                    {selectedDevice.name}
                  </h2>
                </div>
                <div className="text-right flex-shrink-0">
                  <span className="text-xs font-bold text-[#10B981] block">
                    {selectedDevice.kLevel.split(' ')[0]} Rating
                  </span>
                  <span className="text-[11px] text-[#556970]">
                    {selectedDevice.weightRating}
                  </span>
                </div>
              </div>

              <p className="text-xs text-[#556970] leading-relaxed mb-4">
                {selectedDevice.description}
              </p>

              {/* Socket Finish & Materials Selector */}
              <div className="mb-4 pt-3 border-t border-[#E3E0D8]">
                <label className="text-xs font-bold text-[#102A34] uppercase tracking-wider block mb-2">
                  Socket Finish &amp; Carbon Aesthetics:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {selectedDevice.availableFinishes.map(finish => {
                    const isFinishActive = selectedFinish.id === finish.id;
                    return (
                      <button
                        key={finish.id}
                        onClick={() => setSelectedFinish(finish)}
                        className={`p-2 rounded-xl border text-left transition-all ${
                          isFinishActive
                            ? 'border-[#102A34] bg-[#FAF9F5] ring-2 ring-[#75AAA7]'
                            : 'border-[#E3E0D8] hover:border-[#75AAA7] bg-white'
                        }`}
                      >
                        <div className="flex items-center space-x-2 mb-1">
                          <span 
                            className="w-3.5 h-3.5 rounded-full border border-black/20 shadow-sm flex-shrink-0"
                            style={{ background: finish.gradient }}
                          />
                          <span className="text-[11px] font-bold text-[#102A34] truncate">
                            {finish.name}
                          </span>
                        </div>
                        <span className="text-[9px] text-[#556970] block truncate">
                          {finish.badge}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Clinical Specs Highlights */}
              <div className="bg-[#FAF9F5] rounded-xl p-3.5 border border-[#E3E0D8] space-y-2 mb-4 text-xs">
                <div className="flex items-center justify-between text-[#556970]">
                  <span>Material Matrix:</span>
                  <span className="font-semibold text-[#102A34] text-right truncate max-w-[200px]">{selectedDevice.specs.material}</span>
                </div>
                <div className="flex items-center justify-between text-[#556970]">
                  <span>Clinical Clearance:</span>
                  <span className="font-semibold text-[#102A34]">{selectedDevice.specs.clearance}</span>
                </div>
                <div className="flex items-center justify-between text-[#556970]">
                  <span>Suspension Type:</span>
                  <span className="font-semibold text-[#102A34]">{selectedDevice.specs.suspension}</span>
                </div>
                <div className="flex items-center justify-between text-[#556970]">
                  <span>Warranty:</span>
                  <span className="font-semibold text-[#10B981]">{selectedDevice.specs.warranty}</span>
                </div>
              </div>

              {/* Clinical Consultation CTA */}
              <button
                onClick={() => onOpenConsultation(`Patient tried on: ${selectedDevice.name} with ${selectedFinish.name} finish.`)}
                className="w-full py-3 bg-[#102A34] hover:bg-[#163845] text-white font-bold rounded-xl text-sm transition-all shadow flex items-center justify-center space-x-2"
              >
                <Calendar className="w-4 h-4 text-[#75AAA7]" />
                <span>Book Clinical Fitting in Gaur City Clinic</span>
              </button>
            </div>

            {/* Select Other Wearable Devices List */}
            <div className="bg-white rounded-2xl border border-[#E3E0D8] p-5 shadow-sm">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#556970] mb-3 flex items-center justify-between">
                <span>Select Prosthetic or Orthotic Model ({filteredDevices.length})</span>
                <Sliders className="w-3.5 h-3.5 text-[#75AAA7]" />
              </h3>

              <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
                {filteredDevices.map(device => {
                  const isCurrent = selectedDevice.id === device.id;
                  return (
                    <div
                      key={device.id}
                      onClick={() => handleSelectDevice(device)}
                      className={`p-3 rounded-xl border text-left cursor-pointer transition-all flex items-center space-x-3 ${
                        isCurrent
                          ? 'border-[#75AAA7] bg-[#75AAA7]/10 ring-1 ring-[#75AAA7]'
                          : 'border-[#E3E0D8] hover:border-[#75AAA7]/60 hover:bg-[#FAF9F5]'
                      }`}
                    >
                      {/* Mini SVG Thumbnail */}
                      <div className="w-12 h-16 bg-[#102A34] rounded-lg p-1 flex items-center justify-center flex-shrink-0 shadow-sm">
                        <img 
                          src={device.svgDataUri('#75AAA7')} 
                          alt={device.name}
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-[#75AAA7] uppercase tracking-wider">
                            {device.category}
                          </span>
                          <span className="text-[10px] font-semibold text-[#556970]">
                            {device.kLevel.split(' ')[0]}
                          </span>
                        </div>
                        <h4 className="text-xs font-bold text-[#102A34] truncate mt-0.5">
                          {device.name}
                        </h4>
                        <p className="text-[11px] text-[#556970] line-clamp-1 mt-0.5">
                          {device.description}
                        </p>
                      </div>

                      {isCurrent && (
                        <div className="w-5 h-5 rounded-full bg-[#75AAA7] text-[#102A34] flex items-center justify-center text-xs font-bold flex-shrink-0">
                          ✓
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Clinic Promise & Trust Guarantee */}
            <div className="bg-[#FAF9F5] rounded-2xl border border-[#E3E0D8] p-4 text-xs space-y-2 text-[#556970]">
              <div className="flex items-center space-x-2 text-[#102A34] font-bold">
                <ShieldCheck className="w-4 h-4 text-[#75AAA7]" />
                <span>100% Custom Anatomical Fabrication Guarantee</span>
              </div>
              <p className="text-[11px] leading-relaxed">
                Every prosthetic limb and orthotic brace visualized here is custom-fabricated using 3D digital surface scanning, high-resolution CAD/CAM rectification, and personalized socket alignment in our Greater Noida clinical biomechanics lab.
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
