import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { t } from "./lang";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

interface Clip {
  src: string;
  poster: string;
  kind: "phone" | "browser";
  w: number;
  h: number;
}

interface VideoProps extends Clip {
  label: string;
  caption: string;
  /** Gravação do app no celular, usada em tela pequena: a larga ficaria ilegível. */
  small?: Clip;
}

const narrow = "(max-width: 639px)";
const useNarrow = () =>
  useSyncExternalStore(
    (change) => {
      const m = window.matchMedia(narrow);
      m.addEventListener("change", change);
      return () => m.removeEventListener("change", change);
    },
    () => window.matchMedia(narrow).matches,
  );

/** Toca em loop só enquanto está na tela. Quem pausa manda: rolar não religa o vídeo. */
export function Video({ label, caption, small, ...large }: VideoProps) {
  const isNarrow = useNarrow();
  const { src, poster, kind, w, h } = isNarrow && small ? small : large;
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
  }, [src]);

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
        <video key={src} ref={ref} src={src} poster={poster} width={w} height={h} muted loop playsInline preload="none" aria-label={`${t("Gravação", "Recording")}: ${label}`} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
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
