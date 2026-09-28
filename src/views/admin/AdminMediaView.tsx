import React, { useState, useMemo } from 'react';
import { 
  UploadCloud, 
  Search, 
  Folder, 
  Copy, 
  Trash2, 
  Check, 
  Image as ImageIcon, 
  ExternalLink,
  Layers
} from 'lucide-react';
import { MediaFolder, MediaItem } from '../../types';
import { useAdminToast } from '../../components/admin/AdminToast';

interface AdminMediaViewProps {
  media: MediaItem[];
  onUploadMedia: () => void;
  onEditMedia: (item: MediaItem) => void;
  onDeleteMedia: (item: MediaItem) => void;
}

const FOLDERS: MediaFolder[] = [
  'All',
  'Products',
  'Prosthetics',
  'Orthotics',
  'Rehabilitation',
  'Testimonials',
  'Resources',
  'Website'
];

export const AdminMediaView: React.FC<AdminMediaViewProps> = ({
  media,
  onUploadMedia,
  onEditMedia,
  onDeleteMedia
}) => {
  const [selectedFolder, setSelectedFolder] = useState<MediaFolder>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const { showToast } = useAdminToast();

  const filteredMedia = useMemo(() => {
    return media.filter((item) => {
      const matchesFolder = selectedFolder === 'All' || item.folder === selectedFolder;
      const matchesSearch = 
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.altText && item.altText.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesFolder && matchesSearch;
    });
  }, [media, selectedFolder, searchQuery]);

  const handleCopyUrl = (item: MediaItem) => {
    navigator.clipboard.writeText(item.url);
    setCopiedId(item.id);
    showToast('Image URL Copied', 'Direct URL copied to your clipboard.', 'success');
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Top Controls */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        {/* Search */}
        <div className="relative flex-1 sm:max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search media assets..."
            className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:outline-hidden shadow-xs"
          />
        </div>

        <button
          onClick={onUploadMedia}
          className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold shadow-sm transition-colors inline-flex items-center justify-center space-x-1.5 whitespace-nowrap"
        >
          <UploadCloud className="w-4 h-4" />
          <span>Upload Image Asset</span>
        </button>
      </div>

      {/* Folders Tabs */}
      <div className="flex items-center space-x-1 p-1 bg-slate-200/60 rounded-xl text-xs font-semibold overflow-x-auto">
        {FOLDERS.map((folder) => {
          const count = folder === 'All' ? media.length : media.filter((m) => m.folder === folder).length;
          return (
            <button
              key={folder}
              onClick={() => setSelectedFolder(folder)}
              className={`px-3 py-1.5 rounded-lg transition-all inline-flex items-center space-x-1.5 whitespace-nowrap ${
                selectedFolder === folder
                  ? 'bg-white text-slate-900 shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Folder className="w-3.5 h-3.5" />
              <span>{folder}</span>
              <span className="text-[10px] text-slate-400 font-mono">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Media Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {filteredMedia.length === 0 ? (
          <div className="col-span-full text-center py-12 bg-white rounded-2xl border border-slate-200 text-slate-400">
            <ImageIcon className="w-8 h-8 mx-auto mb-2 text-slate-300" />
            <p className="text-xs font-semibold">No media assets in this folder.</p>
          </div>
        ) : (
          filteredMedia.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden group hover:shadow-md transition-all flex flex-col justify-between"
            >
              {/* Image Preview Container */}
              <div className="aspect-square w-full bg-slate-100 relative overflow-hidden">
                <img
                  src={item.url}
                  alt={item.altText || item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />

                <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2 p-2">
                  <button
                    type="button"
                    onClick={() => handleCopyUrl(item)}
                    className="p-2 bg-white text-slate-900 rounded-lg hover:bg-slate-100 text-xs font-bold shadow-md inline-flex items-center"
                    title="Copy URL"
                  >
                    {copiedId === item.id ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => onDeleteMedia(item)}
                    className="p-2 bg-rose-600 text-white rounded-lg hover:bg-rose-700 text-xs font-bold shadow-md inline-flex items-center"
                    title="Delete Asset"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onEditMedia(item)}
                    className="p-2 bg-white text-slate-900 rounded-lg hover:bg-slate-100 text-xs font-bold shadow-md inline-flex items-center"
                    title="Edit Asset"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Metadata */}
              <div className="p-3 space-y-1">
                <h4 className="text-xs font-bold text-slate-900 truncate" title={item.title}>
                  {item.title}
                </h4>
                <div className="flex items-center justify-between text-[10px] text-slate-400">
                  <span>{item.dimensions || '1920 × 1080'}</span>
                  <span>{item.fileSize || '1.2 MB'}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
