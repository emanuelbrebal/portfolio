import { useEffect, useRef, useState } from "react";
import { t } from "./lang";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

interface VideoProps {
  src: string;
  poster: string;
  label: string;
  caption: string;
  kind: "phone" | "browser";
  w: number;
  h: number;
}

/** Toca em loop só enquanto está na tela. Quem pausa manda: rolar não religa o vídeo. */
export function Video({ src, poster, label, caption, kind, w, h }: VideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || reduced()) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) v.pause();
        else if (!stopped.current) v.play().catch(() => undefined);
      },
      { threshold: 0.4 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    stopped.current = !v.paused;
    if (v.paused) v.play().catch(() => undefined);
    else v.pause();
  };

  return (
    <figure className={`shot shot-${kind}`}>
      <div className="shot-frame" style={{ aspectRatio: `${w} / ${h}` }}>
        <video ref={ref} src={src} poster={poster} width={w} height={h} muted loop playsInline preload="none" aria-label={`${t("Gravação", "Recording")}: ${label}`} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      </div>
      <figcaption>
        <button type="button" className="shot-toggle" onClick={toggle}>
          {playing ? t("Pausar", "Pause") : t("Reproduzir", "Play")}
          <span className="sr-only"> {t("a gravação", "the recording")}: {label}</span>
        </button>
        <span>{caption}</span>
      </figcaption>
    </figure>
  );
}

export function Shot({ small, large, alt }: { small: string; large: string; alt: string }) {
  return (
    <figure className="shot shot-browser">
      <div className="shot-frame">
        <img src={large} srcSet={`${small} 760w, ${large} 1366w`} sizes="(min-width: 960px) 620px, 92vw" width={1366} height={900} alt={alt} loading="lazy" decoding="async" />
      </div>
    </figure>
  );
}
