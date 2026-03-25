import { useEffect, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';
import { useVideoPlayer, VideoView } from 'expo-video';
import { resolveMediaKind } from '../utils/mediaSource';

function SplashVideoLayer({ source, contentFit, videoMuted, loopVideo }) {
  const player = useVideoPlayer(source, (p) => {
    p.loop = loopVideo;
    p.muted = videoMuted;
    p.play();
  });

  useEffect(() => {
    player.loop = loopVideo;
    player.muted = videoMuted;
    player.play();
  }, [player, loopVideo, videoMuted]);

  return (
    <VideoView
      player={player}
      style={styles.fill}
      contentFit={contentFit}
      nativeControls={false}
      surfaceType="surfaceView"
    />
  );
}

function SplashImageLayer({ source, contentFit }) {
  return (
    <Image
      source={source}
      style={styles.fill}
      contentFit={contentFit}
      transition={0}
    />
  );
}

/**
 * Full-bleed splash layer: video or image from S3/HTTPS URL or bundled `require()`.
 *
 * @param {object} props
 * @param {'image'|'video'|'auto'} [props.mediaType]
 * @param {string} [props.remoteUri]
 * @param {number} [props.localAsset] — `require(...)` asset id
 * @param {'cover'|'contain'} [props.contentFit]
 * @param {boolean} [props.videoMuted]
 * @param {boolean} [props.loopVideo]
 */
export default function SplashMedia({
  mediaType = 'auto',
  remoteUri,
  localAsset,
  contentFit = 'cover',
  videoMuted = true,
  loopVideo = true,
}) {
  const uri = remoteUri?.trim() ? remoteUri.trim() : null;
  const useRemote = Boolean(uri);

  const resolvedKind = useMemo(() => {
    if (!useRemote && localAsset != null) {
      if (mediaType === 'video' || mediaType === 'image') return mediaType;
      return 'image';
    }
    return resolveMediaKind(mediaType, uri);
  }, [useRemote, localAsset, mediaType, uri]);

  const videoSource = useMemo(() => {
    if (resolvedKind !== 'video') return null;
    if (useRemote) return uri;
    if (localAsset != null) return localAsset;
    return null;
  }, [resolvedKind, useRemote, uri, localAsset]);

  const imageSource = useMemo(() => {
    if (resolvedKind !== 'image') return null;
    if (useRemote) return { uri };
    if (localAsset != null) return localAsset;
    return null;
  }, [resolvedKind, useRemote, uri, localAsset]);

  if (resolvedKind === 'video' && videoSource) {
    const videoKey =
      typeof videoSource === 'string' ? videoSource : `local-${String(videoSource)}`;
    return (
      <SplashVideoLayer
        key={videoKey}
        source={videoSource}
        contentFit={contentFit}
        videoMuted={videoMuted}
        loopVideo={loopVideo}
      />
    );
  }

  if (imageSource != null) {
    return <SplashImageLayer source={imageSource} contentFit={contentFit} />;
  }

  return <View style={[styles.fill, styles.empty]} />;
}

const styles = StyleSheet.create({
  fill: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  empty: {
    backgroundColor: '#000',
  },
});
