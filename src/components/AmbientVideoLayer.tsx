import React, { useEffect, useState } from 'react';
import { Capacitor } from '@capacitor/core';

interface AmbientVideoLayerProps {
  src: string; // e.g. "./videos/daily-cover.mp4"
  opacityClass?: string;
  fallbackImage?: string;
  distantPreview?: boolean;
}

export const AmbientVideoLayer: React.FC<AmbientVideoLayerProps> = ({
  src,
  opacityClass = 'opacity-45',
  fallbackImage,
  distantPreview = false,
}) => {
  const [videoReady, setVideoReady] = useState(false);
  const [videoMissing, setVideoMissing] = useState(false);
  const [deferredAttach, setDeferredAttach] = useState(() => Capacitor.isNativePlatform());

  useEffect(() => {
    if (deferredAttach) return;
    const nav = navigator as unknown as {
      connection?: { saveData?: boolean; effectiveType?: string };
    };
    const conn = nav?.connection;
    if (conn?.saveData || conn?.effectiveType === '2g' || conn?.effectiveType === 'slow-2g') {
      return;
    }
    const timer = window.setTimeout(() => setDeferredAttach(true), 2800);
    return () => window.clearTimeout(timer);
  }, [deferredAttach]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
      {fallbackImage && !videoReady && (
        <img
          src={fallbackImage}
          alt=""
          className={`w-full h-full object-cover transition-opacity duration-1000 ${opacityClass}`}
        />
      )}
      {deferredAttach && !videoMissing && (
        <video
          key={src}
          src={src}
          preload="metadata"
          autoPlay
          loop
          muted
          playsInline
          onCanPlay={() => setVideoReady(true)}
          onLoadedMetadata={(event) => {
            if (distantPreview) event.currentTarget.playbackRate = 0.65;
          }}
          onTimeUpdate={(event) => {
            if (distantPreview && event.currentTarget.currentTime >= 3.5) event.currentTarget.currentTime = 0;
          }}
          onError={() => setVideoMissing(true)}
          className={`w-full h-full transition-opacity duration-1000 ${distantPreview ? 'object-contain' : 'object-cover'} ${
            videoReady ? opacityClass : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
};
