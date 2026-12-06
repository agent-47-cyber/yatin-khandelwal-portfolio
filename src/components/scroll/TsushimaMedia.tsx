"use client";

import React from "react";
import { COLAB_MEDIA } from "@/data/media";

interface TsushimaMediaProps {
  sceneId: string;
  src: string;
  alt: string;
  className?: string;
  ariaHidden?: boolean;
  dataAttrName?: string;
}

export function TsushimaMedia({
  sceneId,
  src,
  alt,
  className = "",
  ariaHidden,
  dataAttrName,
}: TsushimaMediaProps) {
  const videoSrc = COLAB_MEDIA[sceneId] ?? null;
  const extraAttr = dataAttrName ? { [dataAttrName]: "" } : {};

  if (videoSrc) {
    return (
      <video
        key={videoSrc}
        src={videoSrc}
        poster={src}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden={ariaHidden}
        className={className}
        {...extraAttr}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      aria-hidden={ariaHidden}
      className={className}
      {...extraAttr}
    />
  );
}
