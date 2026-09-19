import React, { useState, useRef } from 'react';
import { UploadCloud, Image as ImageIcon, X, Link, Check, RefreshCw } from 'lucide-react';
import { mediaStore } from '../../services/mediaStore';
import { MediaFolder } from '../../types';

interface ImageUploaderProps {
  value: string;
  onChange: (url: string) => void;
  label?: string;
  folder?: MediaFolder;
  altText?: string;
  onAltTextChange?: (alt: string) => void;
  helperText?: string;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  value,
  onChange,
  label = 'Featured Image',
  folder = 'Products',
  altText,
  onAltTextChange,
  helperText = 'Supported formats: JPG, PNG, WEBP. Max recommended 2MB.'
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isUrlInputOpen, setIsUrlInputOpen] = useState(false);
  const [customUrl, setCustomUrl] = useState('');
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file (JPG, PNG, WEBP).');
      return;
    }

    setUploading(true);
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      
      // Calculate realistic file size representation
      const sizeKb = Math.round(file.size / 1024);
      const sizeDisplay = sizeKb > 1024 ? `${(sizeKb / 1024).toFixed(1)} MB` : `${sizeKb} KB`;

      // Save to media store
      const targetFolder: MediaFolder = (!folder || folder === 'All') ? ('Products' as MediaFolder) : (folder as MediaFolder);
      const newMedia = mediaStore.add({
        title: file.name.replace(/\.[^/.]+$/, ''),
        url: dataUrl,
        folder: targetFolder,
        fileType: file.type,
        fileSize: sizeDisplay,
        dimensions: '1920 × 1080',
        altText: altText || file.name.replace(/\.[^/.]+$/, '')
      });

      onChange(newMedia.url);
      setUploading(false);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleApplyUrl = () => {
    if (!customUrl.trim()) return;
    onChange(customUrl.trim());
    setIsUrlInputOpen(false);
    setCustomUrl('');
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="block text-xs font-semibold text-slate-700">
          {label}
        </label>
        <button
          type="button"
          onClick={() => setIsUrlInputOpen(!isUrlInputOpen)}
          className="text-[11px] text-sky-600 hover:text-sky-700 font-medium inline-flex items-center space-x-1"
        >
          <Link className="w-3 h-3" />
          <span>{isUrlInputOpen ? 'Upload File' : 'Paste Direct URL'}</span>
        </button>
      </div>

      {isUrlInputOpen ? (
        <div className="flex space-x-2">
          <input
            type="url"
            value={customUrl}
            onChange={(e) => setCustomUrl(e.target.value)}
            placeholder="https://example.com/image.jpg"
            className="flex-1 px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
          />
          <button
            type="button"
            onClick={handleApplyUrl}
            className="px-3 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-lg text-xs font-semibold inline-flex items-center space-x-1"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Apply</span>
          </button>
        </div>
      ) : value ? (
        <div className="relative group rounded-xl overflow-hidden border border-slate-200 bg-slate-50 p-2">
          <div className="relative h-44 w-full rounded-lg overflow-hidden bg-slate-100 flex items-center justify-center">
            <img
              src={value}
              alt={altText || 'Uploaded asset'}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-slate-900/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-3 py-1.5 bg-white text-slate-800 rounded-lg text-xs font-semibold hover:bg-slate-100 shadow-sm flex items-center space-x-1"
              >
                <RefreshCw className="w-3.5 h-3.5 text-slate-600" />
                <span>Replace</span>
              </button>
              <button
                type="button"
                onClick={() => onChange('')}
                className="px-3 py-1.5 bg-rose-600 text-white rounded-lg text-xs font-semibold hover:bg-rose-700 shadow-sm flex items-center space-x-1"
              >
                <X className="w-3.5 h-3.5" />
                <span>Remove</span>
              </button>
            </div>
          </div>
          <div className="mt-2 text-[11px] text-slate-500 truncate flex items-center justify-between">
            <span className="truncate max-w-[80%]">{value}</span>
            <span className="text-emerald-600 font-semibold flex items-center">
              <Check className="w-3 h-3 mr-0.5" /> Loaded
            </span>
          </div>
        </div>
      ) : (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${
            isDragging
              ? 'border-sky-500 bg-sky-50/50'
              : 'border-slate-300 hover:border-slate-400 bg-slate-50/50 hover:bg-slate-50'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png, image/jpeg, image/webp"
            className="hidden"
            onChange={(e) => {
              if (e.target.files && e.target.files[0]) {
                handleFile(e.target.files[0]);
              }
            }}
          />

          <div className="w-10 h-10 mx-auto rounded-full bg-sky-100 flex items-center justify-center text-sky-600 mb-2">
            <UploadCloud className="w-5 h-5" />
          </div>

          <div className="text-xs font-semibold text-slate-800">
            {uploading ? 'Processing Image...' : 'Click to upload or drag & drop'}
          </div>
          <p className="text-[11px] text-slate-500 mt-1">{helperText}</p>
        </div>
      )}

      {onAltTextChange && (
        <div className="pt-1">
          <label className="block text-[11px] font-medium text-slate-500 mb-1">
            Image Alt Text (for SEO & Accessibility)
          </label>
          <input
            type="text"
            value={altText || ''}
            onChange={(e) => onAltTextChange(e.target.value)}
            placeholder="e.g. Dynamic carbon fiber prosthetic foot with multi-axial split-toe"
            className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
          />
        </div>
      )}
    </div>
  );
};
