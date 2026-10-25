"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

interface EcgLoaderProps {
  /**
   * "initial" = mounted in RootLayout to handle genuine initial document/asset load & page refresh.
   * "route"   = mounted in src/app/loading.tsx for Next.js App Router Suspense transitions.
   */
  mode?: "initial" | "route";
}

/**
 * Generates a mathematically seamless multi-cycle P-Q-R-S-T ECG path.
 * Each cycle is exactly 240 units wide and starts/ends at y = 60 with 0 slope,
 * guaranteeing a 100% seamless loop when translated by -50%.
 */
function buildSeamlessEcgPath(cycles: number): string {
  const period = 240;
  let d = "M 0 60";

  for (let i = 0; i < cycles; i++) {
    const x = i * period;
    d += [
      // Isoelectric baseline lead-in
      `L ${x + 58} 60`,
      // P-Wave (smooth atrial depolarization dome)
      `C ${x + 66} 60, ${x + 70} 44, ${x + 78} 44`,
      `C ${x + 86} 44, ${x + 90} 60, ${x + 98} 60`,
      // PR segment
      `L ${x + 112} 60`,
      // Q-Wave (sharp downward deflection)
      `L ${x + 118} 75`,
      // R-Wave (tall rapid ventricular spike)
      `L ${x + 128} 10`,
      // S-Wave (deep downward trough)
      `L ${x + 138} 98`,
      // Return to ST baseline
      `L ${x + 146} 60`,
      // ST segment
      `L ${x + 158} 60`,
      // T-Wave (smooth ventricular repolarization dome)
      `C ${x + 168} 60, ${x + 174} 42, ${x + 186} 42`,
      `C ${x + 198} 42, ${x + 204} 60, ${x + 214} 60`,
      // Isoelectric baseline to end of period
      `L ${x + period} 60`,
    ].join(" ");
  }

  return d;
}

// 16 cycles total: first 8 cycles (1920 units) + identical second 8 cycles (1920 units) = 3840 units.
// Translating by -50% (-1920px) shifts exactly 8 periods from right to left seamlessly across any screen width.
const SEAMLESS_ECG_PATH = buildSeamlessEcgPath(16);

export function EcgLoader({ mode = "initial" }: EcgLoaderProps) {
  const [progress, setProgress] = useState<number>(mode === "route" ? 35 : 18);
  const [exiting, setExiting] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (mode === "route") {
      // Indeterminate smooth progress increment while Next.js Suspense boundary is active
      const timer = window.setInterval(() => {
        setProgress((prev) => (prev < 90 ? prev + (90 - prev) * 0.18 : prev));
      }, 180);
      return () => window.clearInterval(timer);
    }

    let isMounted = true;
    let fadeTimeout: number | undefined;

    const completeLoading = () => {
      if (!isMounted) return;
      setProgress(100);
      setExiting(true);
      fadeTimeout = window.setTimeout(() => {
        if (isMounted) setVisible(false);
      }, 420);
    };

    // Track genuine browser readiness (DOM interactive -> fonts -> window load)
    const updateFromReadiness = () => {
      if (!isMounted) return;
      if (document.readyState === "loading") {
        setProgress(35);
      } else if (document.readyState === "interactive") {
        setProgress(72);
      } else if (document.readyState === "complete") {
        completeLoading();
      }
    };

    updateFromReadiness();

    if (document.readyState === "complete") {
      // Allow a brief frame so the initial paint settles cleanly without jarring flash
      const settleTimer = window.setTimeout(completeLoading, 650);
      return () => {
        isMounted = false;
        window.clearTimeout(settleTimer);
        if (fadeTimeout) window.clearTimeout(fadeTimeout);
      };
    }

    const onReadyStateChange = () => updateFromReadiness();
    const onWindowLoad = () => completeLoading();

    document.addEventListener("readystatechange", onReadyStateChange);
    window.addEventListener("load", onWindowLoad, { once: true });

    // Failsafe timeout so a slow/failed external resource never traps the visitor
    const failsafeTimer = window.setTimeout(completeLoading, 3500);

    return () => {
      isMounted = false;
      document.removeEventListener("readystatechange", onReadyStateChange);
      window.removeEventListener("load", onWindowLoad);
      window.clearTimeout(failsafeTimer);
      if (fadeTimeout) window.clearTimeout(fadeTimeout);
    };
  }, [mode]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy={!exiting}
      aria-label="Loading Arrows Care Medical Centre"
      className={`acmc-ecg-overlay ${exiting ? "acmc-ecg-overlay--exiting" : ""}`}
    >
      <style>{`
        .acmc-ecg-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
          width: 100vw;
          height: 100dvh;
          overflow: hidden;
          background:
            radial-gradient(ellipse 80% 45% at 50% 52%, rgba(0, 110, 255, 0.16) 0%, rgba(4, 18, 44, 0) 70%),
            linear-gradient(180deg, #030a18 0%, #061531 48%, #040d21 100%);
          color: #f8fafc;
          padding: clamp(2rem, 5vh, 4rem) 1.25rem;
          transition: opacity 0.4s cubic-bezier(0.22, 1, 0.36, 1), visibility 0.4s ease;
          opacity: 1;
          visibility: visible;
        }

        .acmc-ecg-overlay--exiting {
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
        }

        .acmc-ecg-brand {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          margin-top: clamp(0.5rem, 3vh, 2.5rem);
          z-index: 2;
        }

        .acmc-ecg-logo-badge {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0.75rem 1.35rem;
          border-radius: 1.125rem;
          background: rgba(255, 255, 255, 0.96);
          box-shadow:
            0 0 32px rgba(0, 168, 255, 0.25),
            0 10px 25px rgba(0, 0, 0, 0.35);
          border: 1px solid rgba(124, 232, 255, 0.35);
        }

        .acmc-ecg-hospital-name {
          margin-top: 1rem;
          font-size: clamp(0.82rem, 1.5vw, 1rem);
          font-weight: 800;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #e2f1ff;
          text-shadow: 0 2px 12px rgba(0, 162, 255, 0.35);
        }

        /* Full-width ECG stage */
        .acmc-ecg-stage {
          position: relative;
          width: 100%;
          max-width: 100vw;
          height: clamp(110px, 20vh, 165px);
          display: flex;
          align-items: center;
          overflow: hidden;
          margin: 0.5rem 0;
          mask-image: linear-gradient(
            90deg,
            transparent 0%,
            #000 5%,
            #000 95%,
            transparent 100%
          );
          -webkit-mask-image: linear-gradient(
            90deg,
            transparent 0%,
            #000 5%,
            #000 95%,
            transparent 100%
          );
        }

        /* Ambient horizontal glow band behind the baseline */
        .acmc-ecg-stage::before {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          top: 50%;
          height: 38px;
          transform: translateY(-50%);
          background: linear-gradient(
            180deg,
            rgba(0, 132, 255, 0) 0%,
            rgba(0, 148, 255, 0.15) 50%,
            rgba(0, 132, 255, 0) 100%
          );
          pointer-events: none;
        }

        /* Continuously scrolling track moving right -> left */
        .acmc-ecg-track {
          display: flex;
          width: 3840px;
          min-width: 3840px;
          height: 120px;
          will-change: transform;
          animation: acmcEcgScrollLeft 8s linear infinite;
        }

        .acmc-ecg-svg {
          width: 3840px;
          height: 120px;
          flex-shrink: 0;
          overflow: visible;
        }

        @keyframes acmcEcgScrollLeft {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            /* Shifts by exactly half of the 16-cycle path (-1920px = 8 identical cycles) */
            transform: translate3d(-50%, 0, 0);
          }
        }

        /* Bottom status, progress bar, and tagline */
        .acmc-ecg-footer {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          width: 100%;
          max-width: 22rem;
          gap: 0.85rem;
          margin-bottom: clamp(0.5rem, 2vh, 1.5rem);
          z-index: 2;
        }

        .acmc-ecg-status {
          font-size: 0.8rem;
          font-weight: 500;
          letter-spacing: 0.04em;
          color: #93c5fd;
        }

        .acmc-ecg-progress-track {
          position: relative;
          width: 100%;
          max-width: 14rem;
          height: 3px;
          border-radius: 9999px;
          background: rgba(30, 64, 124, 0.55);
          overflow: hidden;
        }

        .acmc-ecg-progress-bar {
          height: 100%;
          border-radius: 9999px;
          background: linear-gradient(90deg, #0077ff 0%, #00d4ff 60%, #7ce8ff 100%);
          box-shadow: 0 0 10px rgba(0, 212, 255, 0.8);
          transition: width 0.28s ease-out;
        }

        .acmc-ecg-tagline {
          margin-top: 0.35rem;
          font-size: clamp(0.7rem, 1.2vw, 0.8rem);
          font-weight: 700;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: rgba(226, 241, 255, 0.88);
        }

        @media (prefers-reduced-motion: reduce) {
          .acmc-ecg-track {
            animation-duration: 28s;
          }
          .acmc-ecg-overlay {
            transition: opacity 0.15s ease;
          }
        }
      `}</style>

      {/* Upper-Middle Brand Identity */}
      <div className="acmc-ecg-brand">
        <div className="acmc-ecg-logo-badge">
          <Image
            src="/brand/acmc-logo-transparent.png"
            alt="Arrows Care Medical Centre"
            width={164}
            height={131}
            priority
            className="h-14 w-auto sm:h-16"
          />
        </div>
        <p className="acmc-ecg-hospital-name">Arrows Care Medical Centre</p>
      </div>

      {/* Full-Viewport Continuously Scrolling Electric-Blue ECG Waveform */}
      <div className="acmc-ecg-stage" aria-hidden="true">
        <div className="acmc-ecg-track">
          <svg
            className="acmc-ecg-svg"
            viewBox="0 0 3840 120"
            preserveAspectRatio="xMinYMid meet"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <filter
                id="acmc-ecg-glow"
                x="-5%"
                y="-40%"
                width="110%"
                height="180%"
              >
                <feGaussianBlur in="SourceGraphic" stdDeviation="4.5" result="blurOuter" />
                <feGaussianBlur in="SourceGraphic" stdDeviation="1.8" result="blurInner" />
                <feMerge>
                  <feMergeNode in="blurOuter" />
                  <feMergeNode in="blurInner" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Layer 1: Wide electric-blue ambient bloom */}
            <path
              d={SEAMLESS_ECG_PATH}
              fill="none"
              stroke="#0066ff"
              strokeWidth="6.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.42"
              filter="url(#acmc-ecg-glow)"
            />

            {/* Layer 2: Primary glowing cyan-blue medical trace */}
            <path
              d={SEAMLESS_ECG_PATH}
              fill="none"
              stroke="#00c8ff"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#acmc-ecg-glow)"
            />

            {/* Layer 3: Crisp high-intensity core trace */}
            <path
              d={SEAMLESS_ECG_PATH}
              fill="none"
              stroke="#b8f2ff"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* Concise Loading Message, Slim Progress Indicator & Tagline */}
      <div className="acmc-ecg-footer">
        <p className="acmc-ecg-status">Loading patient care portal...</p>
        <div className="acmc-ecg-progress-track" aria-hidden="true">
          <div
            className="acmc-ecg-progress-bar"
            style={{ width: `${Math.min(100, Math.max(12, progress))}%` }}
          />
        </div>
        <p className="acmc-ecg-tagline">BETTER CARE. HEALTHIER COMMUNITIES.</p>
      </div>
    </div>
  );
}
