import React, { useState } from 'react';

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

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
      {fallbackImage && !videoReady && (
        <img
          src={fallbackImage}
          alt=""
          className={`w-full h-full object-cover transition-opacity duration-1000 ${opacityClass}`}
        />
      )}
      {!videoMissing && (
        <video
          key={src}
          src={src}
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
