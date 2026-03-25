/**
 * Splash background media — remote (e.g. S3 HTTPS URL) or bundled asset.
 *
 * - Set `remoteUri` to an S3 (or any HTTPS) URL for video or image; kind is inferred from extension
 *   or set `mediaType` to `'video' | 'image'` to force.
 * - If `remoteUri` is null/undefined, `localAsset` is used (Image.resolveAssetSource / Video).
 */
export const SPLASH_MEDIA = {
  /** `'auto'` infers from `remoteUri` extension when remote; for local-only, set `'image'` or `'video'` if not a typical image. */
  mediaType: 'auto',
  /** e.g. `https://your-bucket.s3.region.amazonaws.com/splash/hero.mp4` */
  remoteUri: undefined,
  /** Bundled fallback when `remoteUri` is not set (JPEG/PNG or pass `mediaType: 'video'` for a local `.mp4`). */
  localAsset: require('../assets/kiosk/hero-bg.jpg'),
  /** Splash video: ambient / muted by default */
  videoMuted: true,
  loopVideo: true,
};
