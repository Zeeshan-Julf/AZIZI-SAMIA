import {Images} from 'lucide-react';
import {forwardRef} from 'react';

interface StickyActionBarProps {
  showViewCharges: boolean;
  showWhatsApp: boolean;
  onViewCharges: () => void;
  onWhatsAppClick: () => void;
}

export const StickyActionBar = forwardRef<HTMLElement, StickyActionBarProps>(
  function StickyActionBar(
    {showViewCharges, showWhatsApp, onViewCharges, onWhatsAppClick},
    ref,
  ) {
    if (!showViewCharges) {
      return null;
    }

    return (
      <header
        ref={ref}
        className="fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200/70 px-2 pb-2 pt-[max(0.5rem,env(safe-area-inset-top))] sm:px-3 sm:pb-2.5"
      >
        <div
          className="mx-auto grid w-full items-stretch transition-[grid-template-columns,column-gap] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            gridTemplateColumns: showWhatsApp ? '1fr 1fr' : '0fr 1fr',
            columnGap: showWhatsApp ? '8px' : '0px',
          }}
        >
          {/* Left slot: WhatsApp Now — slides in from left at 14.5s, strictly no icon */}
          <div className="min-w-0 overflow-hidden">
            {showWhatsApp && (
              <button
                type="button"
                onClick={onWhatsAppClick}
                className="animate-slide-in-left flex h-[46px] w-full cursor-pointer items-center justify-center rounded-lg bg-[#071e3d] px-3 text-[15px] font-semibold tracking-[0.01em] text-white transition-colors duration-150 hover:bg-[#05162d] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#071e3d] whitespace-nowrap sm:h-[48px] sm:text-base"
              >
                WhatsApp Now
              </button>
            )}
          </div>

          {/* Right slot: View Charges — slides in from right at 7.5s, smoothly halves at 14.5s */}
          <div className="min-w-0">
            <button
              type="button"
              onClick={onViewCharges}
              className="animate-slide-in-right flex h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#d4aa3d] via-[#e9c86a] to-[#d4aa3d] px-3 text-[15px] font-semibold text-[#071e3d] transition-all duration-150 hover:brightness-95 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#071e3d] whitespace-nowrap sm:h-[48px] sm:text-base"
            >
              <Images className="h-[17px] w-[17px] shrink-0" strokeWidth={2.2} aria-hidden="true" />
              <span>View Photos</span>
            </button>
          </div>
        </div>
      </header>
    );
  },
);
