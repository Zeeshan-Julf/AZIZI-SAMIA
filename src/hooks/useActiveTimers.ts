import {useEffect, useRef, useState} from 'react';
import {PROPERTY_CONFIG} from '../config/property';

export interface RevealState {
  showViewCharges: boolean;
  showWhatsApp: boolean;
  showCallNow: boolean;
}

const INITIAL_STATE: RevealState = {
  showViewCharges: false,
  showWhatsApp: false,
  showCallNow: false,
};

/**
 * Counts only active, visible website time from initial arrival.
 * Pauses automatically when the user switches tabs, minimizes the browser,
 * or navigates away to another application, and resumes upon return.
 */
export function useActiveTimers(enabled: boolean): RevealState {
  const [reveal, setReveal] = useState<RevealState>(INITIAL_STATE);
  const elapsedRef = useRef<number>(0);
  const lastTickRef = useRef<number | null>(null);

  useEffect(() => {
    if (!enabled) {
      lastTickRef.current = null;
      return;
    }

    const {viewChargesMs, whatsAppMs, callNowMs} = PROPERTY_CONFIG.timings;
    let intervalId: number | null = null;
    let pageHidden = false;

    const isPageActive = (): boolean =>
      !pageHidden && document.visibilityState === 'visible';

    const updateThresholds = () => {
      const elapsed = elapsedRef.current;
      const nextCharges = elapsed >= viewChargesMs;
      const nextWhatsApp = elapsed >= whatsAppMs;
      const nextCallNow = elapsed >= callNowMs;

      setReveal((prev) => {
        if (
          prev.showViewCharges === nextCharges &&
          prev.showWhatsApp === nextWhatsApp &&
          prev.showCallNow === nextCallNow
        ) {
          return prev;
        }
        return {
          showViewCharges: nextCharges,
          showWhatsApp: nextWhatsApp,
          showCallNow: nextCallNow,
        };
      });

      if (nextCallNow && intervalId !== null) {
        window.clearInterval(intervalId);
        intervalId = null;
        lastTickRef.current = null;
      }
    };

    const tick = () => {
      if (!isPageActive() || lastTickRef.current === null) {
        return;
      }
      const now = performance.now();
      elapsedRef.current += Math.max(0, now - lastTickRef.current);
      lastTickRef.current = now;
      updateThresholds();
    };

    const startClock = () => {
      if (elapsedRef.current >= callNowMs) {
        return;
      }
      if (lastTickRef.current === null) {
        lastTickRef.current = performance.now();
      }
      if (intervalId === null) {
        intervalId = window.setInterval(tick, 100);
      }
    };

    const pauseClock = () => {
      if (lastTickRef.current !== null) {
        const now = performance.now();
        elapsedRef.current += Math.max(0, now - lastTickRef.current);
        lastTickRef.current = null;
        updateThresholds();
      }
      if (intervalId !== null) {
        window.clearInterval(intervalId);
        intervalId = null;
      }
    };

    const handleVisibilityChange = () => {
      if (isPageActive()) {
        startClock();
      } else {
        pauseClock();
      }
    };

    const handlePageHide = () => {
      pageHidden = true;
      pauseClock();
    };

    const handlePageShow = () => {
      pageHidden = false;
      if (isPageActive()) {
        startClock();
      }
    };

    if (isPageActive()) {
      startClock();
    }

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pagehide', handlePageHide);
    window.addEventListener('pageshow', handlePageShow);

    return () => {
      pauseClock();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pagehide', handlePageHide);
      window.removeEventListener('pageshow', handlePageShow);
    };
  }, [enabled]);

  return reveal;
}
