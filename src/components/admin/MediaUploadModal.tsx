import React, { useState } from 'react';
import { X, Save, UploadCloud, Image as ImageIcon } from 'lucide-react';
import { MediaFolder, MediaItem } from '../../types';
import { ImageUploader } from './ImageUploader';

interface MediaUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (item: Omit<MediaItem, 'id' | 'createdAt'>) => void;
  item?: MediaItem | null;
}

const FOLDERS: MediaFolder[] = [
  'Products',
  'Prosthetics',
  'Orthotics',
  'Rehabilitation',
  'Testimonials',
  'Resources',
  'Website'
];

export const MediaUploadModal: React.FC<MediaUploadModalProps> = ({
  isOpen,
  onClose,
  onSave,
  item = null
}) => {
  const [title, setTitle] = useState(item?.title || '');
  const [url, setUrl] = useState(item?.url || '');
  const [folder, setFolder] = useState<MediaFolder>(item?.folder || 'Products');
  const [altText, setAltText] = useState(item?.altText || '');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) {
      alert('Please upload or provide an image URL.');
      return;
    }

    onSave({
      title: title.trim() || 'Uploaded Media Asset',
      url: url.trim(),
      folder: folder === 'All' ? 'Products' : folder,
      fileType: 'image/jpeg',
      fileSize: '1.2 MB',
      dimensions: '1920 × 1080',
      altText: altText.trim() || title.trim()
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-lg my-8 overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200"
        role="dialog"
      >
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-600 flex items-center justify-center font-bold">
              <UploadCloud className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">{item ? 'Edit Media Asset' : 'Upload Media Asset'}</h2>
              <p className="text-xs text-slate-500">Manage clinical images, product photos, icons, or banner visuals.</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1">
              Asset Title / Name
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Myoelectric Bionic Hand Lateral Grip"
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1">
              Category Folder
            </label>
            <select
              value={folder}
              onChange={(e) => setFolder(e.target.value as MediaFolder)}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-hidden bg-white"
            >
              {FOLDERS.map((f) => (
                <option key={f} value={f}>{f}</option>
              ))}
            </select>
          </div>

          <div>
            <ImageUploader
              label="Select or Paste Image"
              value={url}
              onChange={setUrl}
              altText={altText}
              onAltTextChange={setAltText}
              folder={folder}
            />
          </div>

          <div className="pt-4 border-t border-slate-200 flex items-center justify-end space-x-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg shadow-sm transition-colors inline-flex items-center space-x-1.5"
            >
              <Save className="w-4 h-4" />
              <span>{item ? 'Save Changes' : 'Save to Media Library'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
