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
  const [exiting, setExiting] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (mode === "route") {
      return;
    }

    let isMounted = true;
    let fadeTimeout: number | undefined;

    const completeLoading = () => {
      if (!isMounted) return;
      setExiting(true);
      fadeTimeout = window.setTimeout(() => {
        if (isMounted) setVisible(false);
      }, 420);
    };

    // Track genuine browser readiness (DOM interactive -> fonts -> window load)
    const updateFromReadiness = () => {
      if (!isMounted) return;
      if (document.readyState === "complete") {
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
          justify-content: center;
          gap: clamp(1.25rem, 4vh, 2.5rem);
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
          z-index: 2;
        }

        .acmc-ecg-logo-img {
          filter: drop-shadow(0 0 18px rgba(0, 180, 255, 0.35));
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

        @media (prefers-reduced-motion: reduce) {
          .acmc-ecg-track {
            animation-duration: 28s;
          }
          .acmc-ecg-overlay {
            transition: opacity 0.15s ease;
          }
        }
      `}</style>

      {/* Transparent Arrows Care Logo (No White Background) */}
      <div className="acmc-ecg-brand">
        <Image
          src="/brand/acmc-logo-transparent.png"
          alt="Arrows Care Medical Centre"
          width={180}
          height={144}
          priority
          className="acmc-ecg-logo-img h-20 w-auto sm:h-24"
        />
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
    </div>
  );
}
