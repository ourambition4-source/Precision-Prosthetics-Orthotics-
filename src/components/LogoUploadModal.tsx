import React, { useState, useRef, useEffect } from 'react';
import { 
  X, 
  Upload, 
  Image as ImageIcon, 
  Check, 
  RefreshCw, 
  Sliders, 
  Eye, 
  Sparkles, 
  Trash2,
  Download
} from 'lucide-react';
import { logoStore } from '../services/logoStore';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { announceToScreenReader } from './ScreenReaderAnnouncer';

interface LogoUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LogoUploadModal: React.FC<LogoUploadModalProps> = ({
  isOpen,
  onClose
}) => {
  const [currentLogo, setCurrentLogo] = useState<string | null>(null);
  const [previewLogo, setPreviewLogo] = useState<string | null>(null);
  const [scale, setScale] = useState<number>(100);
  const [dragActive, setDragActive] = useState<boolean>(false);
  const [fileDetails, setFileDetails] = useState<{ name: string; size: string } | null>(null);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const { containerRef } = useFocusTrap<HTMLDivElement>({
    isOpen,
    onClose,
    initialFocusRef: closeButtonRef,
    closeOnEscape: true,
    preventScroll: true,
    returnFocus: true
  });

  useEffect(() => {
    if (isOpen) {
      const config = logoStore.getLogoConfig();
      setCurrentLogo(config.customLogoUrl);
      setPreviewLogo(config.customLogoUrl);
      setScale(config.scalePercent || 100);
      setIsSuccess(false);
    }
  }, [isOpen]);

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please upload a valid image file (PNG, JPG, SVG, WebP).');
      return;
    }

    const sizeInKb = (file.size / 1024).toFixed(1);
    setFileDetails({
      name: file.name,
      size: `${sizeInKb} KB`
    });

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setPreviewLogo(result);
      announceToScreenReader(`Loaded logo preview for ${file.name}`);
    };
    reader.readAsDataURL(file);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleSave = () => {
    if (previewLogo) {
      logoStore.setCustomLogo(previewLogo, scale);
      setCurrentLogo(previewLogo);
      setIsSuccess(true);
      announceToScreenReader('Brand logo updated successfully across the entire website.', 'assertive');

      setTimeout(() => {
        setIsSuccess(false);
        onClose();
      }, 1200);
    }
  };

  const handleReset = () => {
    logoStore.resetToDefault();
    setCurrentLogo(null);
    setPreviewLogo(null);
    setScale(100);
    setFileDetails(null);
    announceToScreenReader('Reset to default PRECIZON brand logo.');
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-[1250] overflow-y-auto bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="logo-upload-title"
      aria-describedby="logo-upload-desc"
    >
      <div 
        ref={containerRef}
        className="w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-[#D5D0C3] overflow-hidden flex flex-col animate-in zoom-in-95 duration-200"
      >
        {/* Header */}
        <div className="bg-[#102A34] text-white p-5 flex items-center justify-between border-b border-[#2C5765]">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-[#75AAA7]/20 border border-[#75AAA7]/50 flex items-center justify-center text-[#75AAA7]">
              <ImageIcon className="w-5 h-5" />
            </div>
            <div>
              <h3 id="logo-upload-title" className="text-base font-extrabold tracking-tight">
                Brand Logo Uploader &amp; Customizer
              </h3>
              <p id="logo-upload-desc" className="text-xs text-[#A8B4B8]">
                Upload your official logo file to apply it directly across the entire website.
              </p>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            aria-label="Close logo upload dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          
          {/* Success Banner */}
          {isSuccess && (
            <div className="p-3.5 bg-emerald-50 border border-emerald-300 rounded-2xl flex items-center space-x-2 text-emerald-800 text-xs font-bold animate-in fade-in">
              <Check className="w-4 h-4 text-emerald-600" />
              <span>Logo successfully applied! Updating all headers, footers &amp; tabs...</span>
            </div>
          )}

          {/* Drag & Drop File Upload Area */}
          <div 
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all ${
              dragActive 
                ? 'border-[#287A78] bg-[#75AAA7]/15 scale-[1.01]' 
                : 'border-[#D5D0C3] bg-[#FAF9F5] hover:bg-[#F2EFE8] hover:border-[#287A78]'
            }`}
          >
            <input 
              ref={fileInputRef}
              type="file" 
              accept="image/png, image/jpeg, image/jpg, image/svg+xml, image/webp" 
              onChange={handleFileChange}
              className="hidden" 
              aria-label="Upload logo image file"
            />

            <div className="w-12 h-12 rounded-2xl bg-white border border-[#D5D0C3] flex items-center justify-center mx-auto text-[#287A78] shadow-xs mb-3">
              <Upload className="w-6 h-6" />
            </div>

            <p className="text-sm font-extrabold text-[#102A34]">
              Click to select or drag &amp; drop your logo here
            </p>
            <p className="text-xs text-[#556970] mt-1">
              Supports transparent PNG, JPEG, SVG, or WebP (max 5MB)
            </p>

            {fileDetails && (
              <div className="mt-3 inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white border border-[#287A78]/30 text-xs font-semibold text-[#102A34]">
                <span>{fileDetails.name}</span>
                <span className="text-[#556970]">({fileDetails.size})</span>
              </div>
            )}
          </div>

          {/* Live Previews Container */}
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#556970] block">
              Live Preview in Context
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Header / Light Background Preview */}
              <div className="p-4 rounded-2xl border border-[#D5D0C3] bg-white space-y-2">
                <span className="text-[10px] font-bold uppercase text-[#556970] block">
                  Navbar / Light Background
                </span>
                <div className="h-20 flex items-center justify-center p-2 rounded-xl bg-[#FAF9F5] border border-[#E3E0D8] overflow-hidden">
                  {previewLogo ? (
                    <img 
                      src={previewLogo} 
                      alt="Logo preview on light background" 
                      className="max-h-full object-contain transition-transform"
                      style={{ transform: `scale(${scale / 100})` }}
                    />
                  ) : (
                    <div className="text-xs text-[#556970] italic">Default SVG Logo Active</div>
                  )}
                </div>
              </div>

              {/* Footer / Dark Background Preview */}
              <div className="p-4 rounded-2xl border border-[#D5D0C3] bg-[#102A34] text-white space-y-2">
                <span className="text-[10px] font-bold uppercase text-[#A8B4B8] block">
                  Footer / Dark Background
                </span>
                <div className="h-20 flex items-center justify-center p-2 rounded-xl bg-[#081B2A] border border-white/10 overflow-hidden">
                  {previewLogo ? (
                    <div className="p-1 rounded-lg bg-white/10 backdrop-blur-xs flex items-center justify-center">
                      <img 
                        src={previewLogo} 
                        alt="Logo preview on dark background" 
                        className="max-h-16 object-contain transition-transform"
                        style={{ transform: `scale(${scale / 100})` }}
                      />
                    </div>
                  ) : (
                    <div className="text-xs text-[#A8B4B8] italic">Default White Mode Logo</div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Size / Scale Slider */}
          {previewLogo && (
            <div className="p-4 bg-[#FAF9F5] rounded-2xl border border-[#D5D0C3] space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-[#102A34]">
                <div className="flex items-center space-x-1.5">
                  <Sliders className="w-3.5 h-3.5 text-[#287A78]" />
                  <span>Logo Display Size</span>
                </div>
                <span>{scale}%</span>
              </div>
              <input 
                type="range" 
                min="70" 
                max="150" 
                step="5"
                value={scale} 
                onChange={(e) => setScale(parseInt(e.target.value, 10))}
                className="w-full accent-[#287A78] cursor-pointer"
                aria-label="Adjust logo display scale"
              />
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-[#E3E0D8]">
            {currentLogo ? (
              <button
                type="button"
                onClick={handleReset}
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-1.5 px-3.5 py-2 rounded-xl border border-rose-300 text-rose-700 bg-rose-50 hover:bg-rose-100 text-xs font-bold transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Reset to Default Logo</span>
              </button>
            ) : (
              <span className="text-[11px] text-[#556970]">
                Currently using official default emblem
              </span>
            )}

            <div className="w-full sm:w-auto flex items-center space-x-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl border border-[#D5D0C3] text-[#556970] hover:bg-[#FAF9F5] text-xs font-bold transition-colors cursor-pointer"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleSave}
                disabled={!previewLogo}
                className={`flex-1 sm:flex-none inline-flex items-center justify-center space-x-1.5 px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-xs ${
                  previewLogo 
                    ? 'bg-[#287A78] hover:bg-[#206361] text-white' 
                    : 'bg-[#D5D0C3] text-white cursor-not-allowed'
                }`}
              >
                <Check className="w-4 h-4" />
                <span>Apply to Website</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
