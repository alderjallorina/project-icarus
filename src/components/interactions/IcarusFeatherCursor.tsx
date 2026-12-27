import { useEffect, useRef } from 'react';
import { useTheme } from '@/context/ThemeContext';

/**
 * Tip hotspot coordinates inside the 26x26 SVG viewBox.
 * Placing the tip at (1.5, 1.5) prevents outer metallic bevel strokes from clipping
 * while keeping transform-origin locked to the exact pointing tip.
 */
const TIP_X = 1.5;
const TIP_Y = 1.5;

const MAX_TILT_DEG = 10.5;
const TILT_STOP_EPSILON = 0.08;
const CLICK_MIN_DURATION_MS = 95;

const INTERACTIVE_SELECTOR = [
  'a[href]',
  'button:not(:disabled)',
  '[role="button"]:not([aria-disabled="true"])',
  '[role="menuitem"]',
  '[role="option"]',
  '[role="tab"]',
  'summary',
  'label[for]',
  '.cursor-pointer',
].join(',');

const NATIVE_CURSOR_SELECTOR = [
  'input:not([type="button"]):not([type="submit"]):not([type="reset"])',
  'textarea',
  'select',
  '[contenteditable="true"]',
  '[contenteditable=""]',
  '[contenteditable="plaintext-only"]',
  ':disabled',
  '[aria-disabled="true"]',
  '[draggable="true"]',
  '[data-native-cursor]',
].join(',');

function isNativeCursorElement(target: Element | null): boolean {
  if (!target) return false;
  if (target.closest(NATIVE_CURSOR_SELECTOR)) return true;

  if (target instanceof HTMLElement) {
    const inlineResize = target.style.resize;
    if (inlineResize && inlineResize !== 'none') return true;
  }

  return false;
}

function isInteractiveElement(target: Element | null): boolean {
  if (!target) return false;
  if (isNativeCursorElement(target)) return false;
  return Boolean(target.closest(INTERACTIVE_SELECTOR));
}

/**
 * Option C — Animated Icarus Feather Cursor.
 * - Minimalist angular metallic feather pointer inspired by the Icarus Monogram (26x26 CSS px).
 * - Night mode: brushed metallic silver with charcoal detailing and restrained silver hover glow.
 * - Day mode: solar gold with deep bronze-gold detailing and restrained golden hover glow.
 * - Zero React re-renders on pointer motion; on-demand rAF tilt loop halts completely when idle.
 * - Automatic native cursor restoration for inputs, textareas, text-selection drags, disabled
 *   controls, draggable/resizable elements, touch devices, and window exit/unmount.
 */
export function IcarusFeatherCursor() {
  const { theme } = useTheme();
  const isDay = theme === 'day';

  const rootRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return;
    }

    const rootEl = rootRef.current;
    const tiltEl = tiltRef.current;
    const stateEl = stateRef.current;
    if (!rootEl || !tiltEl || !stateEl) return;

    let finePointerQuery: MediaQueryList;
    let reducedMotionQuery: MediaQueryList;

    try {
      finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
      reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    } catch {
      document.documentElement.classList.remove('icarus-cursor-active');
      return;
    }

    let enabled = finePointerQuery.matches;
    let reducedMotion = reducedMotionQuery.matches;
    let visible = false;
    let nativeMode = false;
    let interactive = false;
    let pressed = false;
    let pointerDownOnProse = false;
    let selectingText = false;

    let lastX = -100;
    let lastY = -100;
    let prevMoveX = 0;
    let prevMoveY = 0;
    let hasMoveSample = false;

    let currentAngle = 0;
    let targetAngle = 0;
    let tiltRafId: number | null = null;
    let scrollRafId: number | null = null;
    let clickReleaseTimer: number | null = null;
    let pressTimestamp = 0;

    const syncHtmlCursorClass = () => {
      const shouldHideNative = enabled && visible && !nativeMode && !selectingText;
      document.documentElement.classList.toggle(
        'icarus-cursor-active',
        shouldHideNative,
      );
      rootEl.style.opacity = shouldHideNative ? '1' : '0';
    };

    const syncVisualState = () => {
      if (pressed) {
        stateEl.dataset.state = 'pressed';
      } else if (interactive) {
        stateEl.dataset.state = 'interactive';
      } else {
        stateEl.dataset.state = 'idle';
      }
    };

    const stopTiltLoop = () => {
      if (tiltRafId !== null) {
        window.cancelAnimationFrame(tiltRafId);
        tiltRafId = null;
      }
    };

    const resetTiltImmediate = () => {
      stopTiltLoop();
      currentAngle = 0;
      targetAngle = 0;
      tiltEl.style.transform = 'rotate(0deg)';
    };

    const stepTilt = () => {
      tiltRafId = null;
      if (!enabled || reducedMotion) {
        resetTiltImmediate();
        return;
      }

      // Decay target angle smoothly toward neutral 0deg when pointer stops moving
      targetAngle *= 0.76;
      currentAngle += (targetAngle - currentAngle) * 0.28;

      if (
        Math.abs(currentAngle) < TILT_STOP_EPSILON &&
        Math.abs(targetAngle) < TILT_STOP_EPSILON
      ) {
        currentAngle = 0;
        targetAngle = 0;
        tiltEl.style.transform = 'rotate(0deg)';
        return;
      }

      tiltEl.style.transform = `rotate(${currentAngle.toFixed(2)}deg)`;
      tiltRafId = window.requestAnimationFrame(stepTilt);
    };

    const scheduleTiltLoop = () => {
      if (tiltRafId === null && enabled && !reducedMotion) {
        tiltRafId = window.requestAnimationFrame(stepTilt);
      }
    };

    const evaluateTarget = (target: Element | null) => {
      const nextNative = isNativeCursorElement(target);
      const nextInteractive = !nextNative && isInteractiveElement(target);

      if (nextNative !== nativeMode) {
        nativeMode = nextNative;
        syncHtmlCursorClass();
      }

      if (nextInteractive !== interactive) {
        interactive = nextInteractive;
        syncVisualState();
      }
    };

    const hideCursor = () => {
      visible = false;
      hasMoveSample = false;
      pressed = false;
      pointerDownOnProse = false;
      selectingText = false;
      syncVisualState();
      resetTiltImmediate();
      syncHtmlCursorClass();
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') {
        enabled = false;
        hideCursor();
        return;
      }

      if (!finePointerQuery.matches) {
        enabled = false;
        hideCursor();
        return;
      }

      enabled = true;
      const x = event.clientX;
      const y = event.clientY;
      lastX = x;
      lastY = y;

      // Update cursor coordinates immediately (zero position lag)
      rootEl.style.transform = `translate3d(${x - TIP_X}px, ${y - TIP_Y}px, 0)`;

      if (!visible) {
        visible = true;
      }

      // Check whether user is actively dragging a text selection
      if (pointerDownOnProse && (event.buttons & 1) === 1) {
        const selection = window.getSelection();
        if (selection && !selection.isCollapsed && selection.toString().length > 0) {
          if (!selectingText) {
            selectingText = true;
            syncHtmlCursorClass();
          }
        }
      } else if (selectingText && (event.buttons & 1) === 0) {
        selectingText = false;
      }

      const target =
        event.target instanceof Element
          ? event.target
          : document.elementFromPoint(x, y);
      evaluateTarget(target);
      syncHtmlCursorClass();

      // Compute directional tilt within [-10.5deg, +10.5deg]
      if (!reducedMotion && hasMoveSample) {
        const dx = x - prevMoveX;
        const dy = y - prevMoveY;
        const rawTilt = dx * 0.42 - dy * 0.18;
        targetAngle = Math.max(
          -MAX_TILT_DEG,
          Math.min(MAX_TILT_DEG, rawTilt),
        );
        scheduleTiltLoop();
      } else if (reducedMotion) {
        resetTiltImmediate();
      }

      prevMoveX = x;
      prevMoveY = y;
      hasMoveSample = true;
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'touch') {
        enabled = false;
        hideCursor();
        return;
      }

      if (!enabled || event.button !== 0) return;

      const target =
        event.target instanceof Element
          ? event.target
          : document.elementFromPoint(event.clientX, event.clientY);
      evaluateTarget(target);

      pointerDownOnProse = !interactive && !nativeMode;

      if (!nativeMode && !selectingText) {
        if (clickReleaseTimer !== null) {
          window.clearTimeout(clickReleaseTimer);
          clickReleaseTimer = null;
        }
        pressed = true;
        pressTimestamp = performance.now();
        syncVisualState();
      }
    };

    const releasePressedState = () => {
      pointerDownOnProse = false;
      if (selectingText) {
        selectingText = false;
        syncHtmlCursorClass();
      }

      if (!pressed) return;
      const elapsed = performance.now() - pressTimestamp;
      const remaining = Math.max(0, CLICK_MIN_DURATION_MS - elapsed);

      if (clickReleaseTimer !== null) {
        window.clearTimeout(clickReleaseTimer);
      }

      if (remaining === 0) {
        pressed = false;
        syncVisualState();
      } else {
        clickReleaseTimer = window.setTimeout(() => {
          clickReleaseTimer = null;
          pressed = false;
          syncVisualState();
        }, remaining);
      }
    };

    const onPointerUp = () => {
      releasePressedState();
    };

    const onDocumentLeave = (event: MouseEvent) => {
      if (!event.relatedTarget) {
        hideCursor();
      }
    };

    const onWindowBlur = () => {
      releasePressedState();
      hideCursor();
    };

    const onScroll = () => {
      if (!enabled || !visible || scrollRafId !== null) return;
      scrollRafId = window.requestAnimationFrame(() => {
        scrollRafId = null;
        if (!visible || lastX < 0 || lastY < 0) return;
        const underPointer = document.elementFromPoint(lastX, lastY);
        evaluateTarget(underPointer);
      });
    };

    const onFinePointerChange = (e: MediaQueryListEvent) => {
      enabled = e.matches;
      if (!enabled) {
        hideCursor();
      } else {
        syncHtmlCursorClass();
      }
    };

    const onReducedMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      if (reducedMotion) {
        resetTiltImmediate();
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('pointercancel', onPointerUp, { passive: true });
    document.addEventListener('mouseout', onDocumentLeave, { passive: true });
    window.addEventListener('blur', onWindowBlur);
    window.addEventListener('scroll', onScroll, { passive: true, capture: true });
    finePointerQuery.addEventListener('change', onFinePointerChange);
    reducedMotionQuery.addEventListener('change', onReducedMotionChange);

    return () => {
      stopTiltLoop();
      if (scrollRafId !== null) {
        window.cancelAnimationFrame(scrollRafId);
      }
      if (clickReleaseTimer !== null) {
        window.clearTimeout(clickReleaseTimer);
      }
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      document.removeEventListener('mouseout', onDocumentLeave);
      window.removeEventListener('blur', onWindowBlur);
      window.removeEventListener('scroll', onScroll, true);
      finePointerQuery.removeEventListener('change', onFinePointerChange);
      reducedMotionQuery.removeEventListener('change', onReducedMotionChange);
      document.documentElement.classList.remove('icarus-cursor-active');
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      data-icarus-cursor="root"
      className="icarus-feather-cursor pointer-events-none fixed left-0 top-0 z-[9999] select-none opacity-0"
      style={{
        willChange: 'transform, opacity',
        transition: 'opacity 110ms ease-out',
      }}
    >
      <div
        ref={tiltRef}
        data-icarus-cursor="tilt"
        style={{
          transformOrigin: `${TIP_X}px ${TIP_Y}px`,
          willChange: 'transform',
        }}
      >
        <div
          ref={stateRef}
          data-icarus-cursor="state"
          data-state="idle"
          data-cursor-theme={isDay ? 'day' : 'night'}
          className="icarus-feather-cursor__state"
          style={{
            transformOrigin: `${TIP_X}px ${TIP_Y}px`,
          }}
        >
          <svg
            width={26}
            height={26}
            viewBox="0 0 26 26"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="block overflow-visible"
          >
            <defs>
              {/* Night Mode — Brushed Metallic Silver */}
              <linearGradient
                id="icarus-cursor-silver-lead"
                x1="1.5"
                y1="1.5"
                x2="20.5"
                y2="16"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#F8FAFC" />
                <stop offset="52%" stopColor="#DCE3EE" />
                <stop offset="100%" stopColor="#A9B4C6" />
              </linearGradient>
              <linearGradient
                id="icarus-cursor-silver-trail"
                x1="1.5"
                y1="1.5"
                x2="16.5"
                y2="20.5"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#CFD7E4" />
                <stop offset="55%" stopColor="#8B96AA" />
                <stop offset="100%" stopColor="#636D80" />
              </linearGradient>

              {/* Day Mode — Forged Solar Gold */}
              <linearGradient
                id="icarus-cursor-gold-lead"
                x1="1.5"
                y1="1.5"
                x2="20.5"
                y2="16"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#FCE7A6" />
                <stop offset="50%" stopColor="#E5A93C" />
                <stop offset="100%" stopColor="#C48316" />
              </linearGradient>
              <linearGradient
                id="icarus-cursor-gold-trail"
                x1="1.5"
                y1="1.5"
                x2="16.5"
                y2="20.5"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#DFA334" />
                <stop offset="55%" stopColor="#A86D0C" />
                <stop offset="100%" stopColor="#7C4E06" />
              </linearGradient>
            </defs>

            {/* Tapered Angular Quill Stem (Calamus) */}
            <path
              d="M16.9 16.0 L23.8 22.9 L22.9 23.8 L16.0 16.9 Z"
              fill={isDay ? '#B87910' : '#AEB8CA'}
              stroke={isDay ? '#2F1D04' : '#12151B'}
              strokeWidth="0.85"
              strokeLinejoin="miter"
            />

            {/* Lower / Inner Trailing Feather Vane (Shaded Metallic Plane) */}
            <path
              d="M1.5 1.5 L17.6 17.6 L14.6 19.9 L10.7 14.9 L10.3 17.8 L5.9 11.1 Z"
              fill={
                isDay
                  ? 'url(#icarus-cursor-gold-trail)'
                  : 'url(#icarus-cursor-silver-trail)'
              }
              stroke={isDay ? '#2F1D04' : '#12151B'}
              strokeWidth="0.9"
              strokeLinejoin="miter"
              strokeMiterlimit="3"
            />

            {/* Upper / Outer Leading Feather Vane (Primary Illuminated Metallic Plane) */}
            <path
              d="M1.5 1.5 L11.9 6.3 L18.8 11.1 L15.5 11.4 L20.7 15.7 L17.6 17.6 Z"
              fill={
                isDay
                  ? 'url(#icarus-cursor-gold-lead)'
                  : 'url(#icarus-cursor-silver-lead)'
              }
              stroke={isDay ? '#2F1D04' : '#12151B'}
              strokeWidth="0.9"
              strokeLinejoin="miter"
              strokeMiterlimit="3"
            />

            {/* Central Rachis Spine Detail + Specular Tip Ridge */}
            <line
              x1="2.1"
              y1="2.1"
              x2="17.5"
              y2="17.5"
              stroke={isDay ? '#4E3106' : '#242934'}
              strokeWidth="0.85"
              strokeLinecap="square"
            />
            <line
              x1="1.9"
              y1="1.9"
              x2="10.2"
              y2="10.2"
              stroke={isDay ? '#FFF7DB' : '#FFFFFF'}
              strokeOpacity="0.72"
              strokeWidth="0.55"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
