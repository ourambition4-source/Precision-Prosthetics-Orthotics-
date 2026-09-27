import React, { createContext, useContext, useState, useCallback } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'info';

export interface ToastMessage {
  id: string;
  type: ToastType;
  title: string;
  description?: string;
}

interface ToastContextValue {
  showToast: (title: string, description?: string, type?: ToastType) => void;
  addToast: (title: string, descriptionOrType?: string | ToastType, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = useCallback((title: string, description?: string, type: ToastType = 'success') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
    const newToast: ToastMessage = { id, title, description, type };
    
    setToasts((prev) => [...prev, newToast]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const addToast = useCallback((title: string, descriptionOrType?: string | ToastType, maybeType?: ToastType) => {
    if (descriptionOrType === 'success' || descriptionOrType === 'error' || descriptionOrType === 'info') {
      showToast(title, undefined, descriptionOrType);
    } else {
      showToast(title, descriptionOrType, maybeType || 'success');
    }
  }, [showToast]);

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ showToast, addToast }}>
      {children}
      
      {/* Toast Render Container */}
      <div className="fixed bottom-5 right-5 z-[9999] flex flex-col gap-2 max-w-sm w-full pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto p-3.5 sm:p-4 rounded-xl shadow-xl border flex items-start space-x-3 transition-all transform translate-y-0 duration-300 animate-in fade-in slide-in-from-bottom-3 ${
              toast.type === 'success'
                ? 'bg-[#102A34] text-[#F6F5F1] border-[#287A78]/60 shadow-[#102A34]/30'
                : toast.type === 'error'
                ? 'bg-[#2a0e14] text-[#F6F5F1] border-rose-500/50 shadow-rose-950/20'
                : 'bg-[#102A34] text-[#F6F5F1] border-[#75AAA7]/50 shadow-[#102A34]/30'
            }`}
          >
            <div className="flex-shrink-0 mt-0.5">
              {toast.type === 'success' && <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#287A78]" />}
              {toast.type === 'error' && <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-rose-400" />}
              {toast.type === 'info' && <Info className="w-4 h-4 sm:w-5 sm:h-5 text-[#75AAA7]" />}
            </div>
            
            <div className="flex-1 text-xs">
              <div className="font-semibold text-[#F6F5F1]">{toast.title}</div>
              {toast.description && (
                <div className="text-[#A8B2B5] mt-0.5 leading-relaxed">{toast.description}</div>
              )}
            </div>

            <button
              onClick={() => removeToast(toast.id)}
              className="text-[#A8B2B5] hover:text-white transition-colors p-1"
              aria-label="Dismiss notification"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const AdminToastProvider = ToastProvider;

export const useAdminToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    return {
      showToast: (title: string, description?: string, type?: ToastType) => {
        console.log(`[Toast ${type || 'info'}]: ${title} - ${description || ''}`);
      },
      addToast: (title: string, descriptionOrType?: string | ToastType, type?: ToastType) => {
        console.log(`[Toast ${type || descriptionOrType || 'info'}]: ${title}`);
      }
    };
  }
  return context;
};

export const useToast = useAdminToast;
