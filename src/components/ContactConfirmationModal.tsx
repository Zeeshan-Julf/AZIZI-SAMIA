import {Phone, X} from 'lucide-react';
import {useEffect, useRef} from 'react';
import {getCallUrl, PROPERTY_CONFIG} from '../config/property';

export type ContactChannel = 'whatsapp';

interface ContactConfirmationModalProps {
  channel: ContactChannel | null;
  onClose: () => void;
  onConfirm: (channel: ContactChannel) => void;
  onReject: () => void;
}

export function ContactConfirmationModal({
  channel,
  onClose,
  onConfirm,
  onReject,
}: ContactConfirmationModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!channel) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    closeBtnRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [channel, onClose]);

  if (!channel) {
    return null;
  }

  const {propertyType} = PROPERTY_CONFIG;

  return (
    <div
      className="animate-backdrop-in fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-confirmation-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="animate-modal-in relative w-full max-w-[440px] rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3.5 top-3.5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-slate-500 transition-colors duration-150 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#071e3d]"
        >
          <X className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
        </button>

        <div className="px-8 text-center">
          <h2
            id="contact-confirmation-title"
            className="text-balance text-center text-[22px] font-bold leading-snug tracking-tight text-[#071e3d] sm:text-2xl"
          >
            Before You Contact Us
          </h2>
        </div>

        <p className="mt-4 text-center text-[15px] leading-relaxed text-slate-700 sm:text-base">
          This retail shop presents an attractive investment opportunity in Al Furjan, Dubai. Please
          ensure your enquiry is{' '}
          <mark className="rounded bg-[#f7ebc6] px-1.5 py-0.5 font-semibold text-[#071e3d]">
            specifically for this property
          </mark>
          .
        </p>

        <a
          href={getCallUrl()}
          className="mt-5 flex w-full items-center gap-3.5 rounded-xl border border-[#ebd79f] bg-[#fcf7ea] px-4 py-3.5 text-left transition-colors duration-150 hover:bg-[#f7eed4] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4aa3d]"
        >
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#d4aa3d] via-[#e9c86a] to-[#d4aa3d] text-[#071e3d]"
            aria-hidden="true"
          >
            <Phone className="h-[18px] w-[18px]" strokeWidth={2.2} />
          </span>
          <span className="min-w-0">
            <span className="block text-[15px] font-bold leading-snug text-[#071e3d]">
              Have an urgent enquiry?
            </span>
            <span className="mt-0.5 block text-[13.5px] leading-snug text-slate-600">
              For immediate assistance, feel free to call us directly.
            </span>
          </span>
        </a>

        <div className="mt-6 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => onConfirm(channel)}
            className="flex min-h-[50px] w-full cursor-pointer items-center justify-center rounded-xl bg-[#15803d] px-4 py-3 text-center text-[15px] font-semibold leading-snug text-white transition-colors duration-150 hover:bg-[#166534] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803d] sm:text-base"
          >
            I&apos;m Interested in This {propertyType}
          </button>

          <button
            type="button"
            onClick={onReject}
            className="flex min-h-[50px] w-full cursor-pointer items-center justify-center rounded-xl bg-[#b91c1c] px-4 py-3 text-center text-[15px] font-semibold leading-snug text-white transition-colors duration-150 hover:bg-[#991b1b] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b91c1c] sm:text-base"
          >
            No, I&apos;m Looking for Something Else
          </button>
        </div>
      </div>
    </div>
  );
}
