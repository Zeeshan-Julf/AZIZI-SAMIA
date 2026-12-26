import {useCallback, useEffect, useRef, useState} from 'react';
import {CallNowSection} from './components/CallNowSection';
import {
  ContactConfirmationModal,
  type ContactChannel,
} from './components/ContactConfirmationModal';
import {RejectionScreen} from './components/RejectionScreen';
import {StickyActionBar} from './components/StickyActionBar';
import {
  BROCHURE_SLIDES,
  getWhatsAppUrl,
  PROPERTY_CONFIG,
} from './config/property';
import {useActiveTimers} from './hooks/useActiveTimers';

function isListingRejected(): boolean {
  try {
    return window.sessionStorage.getItem(PROPERTY_CONFIG.rejectionStorageKey) === 'true';
  } catch {
    return false;
  }
}

function BrochureContent() {
  const headerRef = useRef<HTMLElement | null>(null);
  const chargesSlideRef = useRef<HTMLImageElement | null>(null);
  const [activeChannel, setActiveChannel] = useState<ContactChannel | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const {showViewCharges, showWhatsApp, showCallNow} = useActiveTimers(true);

  const handleViewCharges = useCallback(() => {
    const target = chargesSlideRef.current;
    if (!target) {
      return;
    }

    const headerHeight = headerRef.current?.getBoundingClientRect().height ?? 0;
    const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight - 5;

    window.scrollTo({
      top: Math.max(0, targetTop),
      behavior: 'smooth',
    });
  }, []);

  const handleConfirmContact = useCallback((channel: ContactChannel) => {
    setActiveChannel(null);
    if (channel === 'whatsapp') {
      window.location.href = getWhatsAppUrl();
    }
  }, []);

  const handleCloseModal = useCallback(() => {
    setActiveChannel(null);
  }, []);

  const handleRejectClick = useCallback(() => {
    setActiveChannel(null);
  }, []);

  return (
    <div className="min-h-dvh w-full overflow-x-clip bg-white">
      <StickyActionBar
        ref={headerRef}
        showViewCharges={showViewCharges}
        showWhatsApp={showWhatsApp}
        onViewCharges={handleViewCharges}
        onWhatsAppClick={() => setActiveChannel('whatsapp')}
      />

      <main className="flex w-full flex-col gap-[5px] bg-white">
        {BROCHURE_SLIDES.map((slide, index) => {
          const isFirst = index === 0;
          const hasFailed = failedImages[slide.id] === true;

          if (hasFailed) {
            return (
              <div
                key={slide.id}
                ref={
                  slide.isChargesTarget
                    ? (el) => {
                        chargesSlideRef.current = el as unknown as HTMLImageElement | null;
                      }
                    : undefined
                }
                role="img"
                aria-label={slide.alt}
                className="flex aspect-[3/2] w-full items-center justify-center bg-[#071e3d] px-6 text-center text-white"
              >
                <p className="max-w-md text-sm font-medium text-white/90 sm:text-base">
                  {slide.alt}
                </p>
              </div>
            );
          }

          return (
            <img
              key={slide.id}
              ref={slide.isChargesTarget ? chargesSlideRef : undefined}
              id={slide.isChargesTarget ? 'charges-breakdown' : undefined}
              src={slide.src}
              alt={slide.alt}
              width={slide.width}
              height={slide.height}
              loading={isFirst ? 'eager' : 'lazy'}
              fetchPriority={isFirst ? 'high' : 'auto'}
              decoding={isFirst ? 'sync' : 'async'}
              referrerPolicy="no-referrer"
              onError={() =>
                setFailedImages((prev) => ({
                  ...prev,
                  [slide.id]: true,
                }))
              }
              className="block aspect-[3/2] h-auto w-full bg-[#071e3d]/5 object-contain"
            />
          );
        })}
      </main>

      <CallNowSection visible={showCallNow} />

      <ContactConfirmationModal
        channel={activeChannel}
        onClose={handleCloseModal}
        onConfirm={handleConfirmContact}
        onReject={handleRejectClick}
      />
    </div>
  );
}

export default function App() {
  // Check rejection status synchronously BEFORE mounting brochure content or starting timers
  const [rejected, setRejected] = useState<boolean>(() => isListingRejected());

  useEffect(() => {
    const syncRejectionOnRestore = () => {
      if (isListingRejected()) {
        setRejected(true);
      }
    };

    window.addEventListener('pageshow', syncRejectionOnRestore);
    return () => {
      window.removeEventListener('pageshow', syncRejectionOnRestore);
    };
  }, []);

  useEffect(() => {
    if (!rejected) {
      return;
    }

    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    window.scrollTo(0, 0);

    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [rejected]);

  if (rejected) {
    return <RejectionScreen />;
  }

  return <BrochureContent />;
}
