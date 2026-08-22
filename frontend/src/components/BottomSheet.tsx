import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export const BottomSheet: React.FC<BottomSheetProps> = ({ isOpen, onClose, title, children }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex flex-col justify-end bg-[#071114]/80 backdrop-blur-md transition-opacity">
      {/* Backdrop Click Dismiss */}
      <div className="flex-1" onClick={onClose} />

      {/* Bottom Sheet Container */}
      <div className="w-full max-h-[85vh] bg-[#101E23] rounded-t-3xl border-t border-[#22363D] shadow-2xl overflow-hidden flex flex-col animate-sheet-slide-up">
        {/* Drag Handle Pill */}
        <div className="w-full flex justify-center py-2.5 bg-[#101E23] border-b border-[#22363D]/60 cursor-grab active:cursor-grabbing">
          <div className="w-10 h-1.5 rounded-full bg-[#22363D]" />
        </div>

        {/* Title Bar */}
        {title && (
          <div className="px-6 py-3 border-b border-[#22363D] flex items-center justify-between bg-[#101E23]">
            <h3 className="text-sm font-bold text-[#F4F7F8] tracking-tight">{title}</h3>
            <button
              onClick={onClose}
              className="p-1 rounded-full text-[#9AADB4] hover:text-[#F4F7F8] hover:bg-[#14262C] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Sheet Content */}
        <div className="p-6 overflow-y-auto bg-[#101E23] text-[#F4F7F8] space-y-4">
          {children}
        </div>
      </div>
    </div>
  );
};
