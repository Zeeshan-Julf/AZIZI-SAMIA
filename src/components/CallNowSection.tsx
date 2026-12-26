import {getCallUrl} from '../config/property';

interface CallNowSectionProps {
  visible: boolean;
}

export function CallNowSection({visible}: CallNowSectionProps) {
  if (!visible) {
    return null;
  }

  return (
    <section
      aria-labelledby="call-now-heading"
      className="animate-fade-in-up w-full bg-white px-5 py-12 text-center sm:px-8 sm:py-16"
    >
      <div className="mx-auto flex max-w-lg flex-col items-center text-center">
        <h2
          id="call-now-heading"
          className="text-balance text-center text-[22px] font-bold leading-snug tracking-tight text-[#071e3d] sm:text-[26px]"
        >
          Interested in This Retail Shop?
        </h2>
        <p className="mt-3 text-center text-[15px] leading-relaxed text-slate-600 sm:text-base">
          Speak with our team about the investment potential or to arrange a viewing.
        </p>
        <div className="mt-7 flex w-full justify-center">
          <a
            href={getCallUrl()}
            className="mx-auto inline-flex min-h-[50px] w-full max-w-xs cursor-pointer items-center justify-center rounded-lg bg-[#5b2c83] px-8 py-3 text-base font-semibold tracking-[0.01em] text-white transition-colors duration-150 hover:bg-[#49216b] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5b2c83] whitespace-nowrap"
          >
            Call Now
          </a>
        </div>
      </div>
    </section>
  );
}
