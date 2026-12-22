"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";
import { PRESENTATION_VIDEO } from "@/lib/founders";

/** Moldura vertical (9:16) para o vídeo de apresentação. Só carrega o vídeo ao clicar. */
export function PresentationVideo() {
  const { src, poster, title } = PRESENTATION_VIDEO;
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  const start = () => {
    if (!src) return;
    setPlaying(true);
    requestAnimationFrame(() => ref.current?.play().catch(() => {}));
  };

  return (
    <figure className="gf-pv-wrap">
    <div className="gf-pv" data-reveal="image">
      {playing ? (
        <video
          ref={ref}
          className="gf-pv-media"
          src={src}
          poster={poster}
          controls
          playsInline
          preload="auto"
          aria-label={title}
        />
      ) : (
        <button
          type="button"
          className="gf-pv-cover"
          onClick={start}
          disabled={!src}
          aria-label={src ? `Ver ${title}` : `${title} — brevemente`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={poster} alt="" className="gf-pv-media" loading="lazy" decoding="async" />
          <span className="gf-pv-shade" />
          <span className="gf-pv-play">
            <Play size={26} fill="currentColor" />
          </span>
        </button>
      )}
    </div>
      <figcaption className="gf-pv-caption">
        <strong>{src ? "Ver apresentação" : "Vídeo de apresentação"}</strong>
        <span>{src ? `Jorge Miguel Freitas · ${PRESENTATION_VIDEO.durationLabel}` : "Brevemente"}</span>
      </figcaption>
    </figure>
  );
}
