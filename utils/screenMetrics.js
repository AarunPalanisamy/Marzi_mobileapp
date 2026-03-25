import { useMemo } from 'react';
import { Platform, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

/** Figma / design reference size (kiosk splash). */
export const DESIGN_WIDTH = 720;
export const DESIGN_HEIGHT = 1280;

/**
 * Scale a horizontal value from the design canvas to the current viewport width.
 * @param {number} designPx — pixel value on DESIGN_WIDTH
 * @param {number} viewportWidth — current window width
 */
export function scaleX(designPx, viewportWidth) {
  return (designPx * viewportWidth) / DESIGN_WIDTH;
}

/**
 * Scale a vertical value from the design canvas to the current viewport height.
 * @param {number} designPx — pixel value on DESIGN_HEIGHT
 * @param {number} viewportHeight — current window height
 */
export function scaleY(designPx, viewportHeight) {
  return (designPx * viewportHeight) / DESIGN_HEIGHT;
}

/**
 * Uniform scale (min of X/Y) — useful when you must preserve aspect for a square or icon.
 */
export function scaleUniform(designPx, viewportWidth, viewportHeight) {
  return Math.min(scaleX(designPx, viewportWidth), scaleY(designPx, viewportHeight));
}

/**
 * Build metrics without hooks (e.g. class helpers, one-off calculations).
 *
 * @param {number} width
 * @param {number} height
 * @param {{ top?: number, bottom?: number, left?: number, right?: number }} [insets]
 */
export function getScreenMetrics(width, height, insets = {}) {
  const top = insets.top ?? 0;
  const bottom = insets.bottom ?? 0;
  const left = insets.left ?? 0;
  const right = insets.right ?? 0;

  const safeWidth = width - left - right;
  const safeHeight = height - top - bottom;
  const scaleXVal = width / DESIGN_WIDTH;
  const scaleYVal = height / DESIGN_HEIGHT;
  const isTV = Platform.isTV === true;

  return {
    width,
    height,
    safeWidth,
    safeHeight,
    insetTop: top,
    insetBottom: bottom,
    insetLeft: left,
    insetRight: right,
    scaleX: scaleXVal,
    scaleY: scaleYVal,
    /** Minimum of X/Y scale — conservative for “fits on screen” sizing */
    scaleMin: Math.min(scaleXVal, scaleYVal),
    /** Maximum of X/Y scale — for max emphasis */
    scaleMax: Math.max(scaleXVal, scaleYVal),
    isTV,
    isAndroidTV: Platform.OS === 'android' && isTV,
    /** Minimum primary control size — larger on TV for D-pad / remote */
    minPrimaryControlSize: isTV ? 56 : 48,
  };
}

/**
 * Hook: live viewport + safe area + design scaling helpers.
 * Uses `useWindowDimensions` so TV / rotation / split-screen updates correctly.
 */
export function useScreenMetrics() {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  return useMemo(() => {
    const base = getScreenMetrics(width, height, insets);

    return {
      ...base,
      /** Scale one design px horizontally */
      sx: (designPx) => scaleX(designPx, width),
      /** Scale one design px vertically */
      sy: (designPx) => scaleY(designPx, height),
      /** Scale using uniform min scale */
      su: (designPx) => designPx * base.scaleMin,
    };
  }, [width, height, insets.top, insets.bottom, insets.left, insets.right]);
}
