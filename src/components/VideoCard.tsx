import { useEffect, useRef, useState, type MouseEvent, type MutableRefObject } from "react";
import type { Project } from "@/data/projects";

interface WebkitVideoElement extends HTMLVideoElement {
  webkitRequestFullscreen?: () => void;
  webkitEnterFullscreen?: () => void;
}

interface VideoCardProps {
  project: Project;
  activeVideoRef: MutableRefObject<HTMLVideoElement | null>;
}

export function VideoCard({ project, activeVideoRef }: VideoCardProps) {
  const videoRef = useRef<WebkitVideoElement | null>(null);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPause, setShowPause] = useState(false);
  const [muted, setMuted] = useState(true);

  const flashPause = () => {
    setShowPause(true);
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    hideTimerRef.current = setTimeout(() => setShowPause(false), 2500);
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      const prev = activeVideoRef.current;
      if (prev && prev !== video && !prev.paused) prev.pause();
      activeVideoRef.current = video;
      setPlaying(true);
      setLoading(true);
      setShowPause(false);
      video.muted = false;
      video
        .play()
        .then(() => {
          setLoading(false);
          setMuted(false);
        })
        .catch(() => {
          video.muted = true;
          video
            .play()
            .then(() => {
              setLoading(false);
              setMuted(true);
            })
            .catch(() => {
              setPlaying(false);
              setLoading(false);
            });
        });
    } else {
      video.pause();
    }
  };

  const handleFullscreen = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    if (video.requestFullscreen) void video.requestFullscreen();
    else if (video.webkitRequestFullscreen) video.webkitRequestFullscreen();
    else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
  };

  const handleToggleMute = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
    if (playing) flashPause();
  };

  const handleMediaClick = (e: MouseEvent<HTMLDivElement>) => {
    if (!playing) return;
    if ((e.target as HTMLElement).closest(".vcard-controls")) return;
    if (showPause) togglePlay();
    else flashPause();
  };

  useEffect(() => {
    const video = videoRef.current;
    return () => {
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
      if (video) {
        video.pause();
        if (activeVideoRef.current === video) activeVideoRef.current = null;
      }
    };
  }, [activeVideoRef]);

  const mediaClasses = [
    "vcard-media",
    playing ? "is-playing" : "",
    loading ? "is-loading" : "",
    showPause ? "show-pause-control" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <article className="vcard" data-cat={project.cat}>
      <div className={mediaClasses} style={{ background: project.gradient }} onClick={handleMediaClick}>
        <img className="vcard-poster" src={project.poster} alt={project.title} loading="lazy" />
        <video
          ref={videoRef}
          className="vcard-video"
          src={project.file}
          poster={project.poster}
          preload="metadata"
          disablePictureInPicture
          playsInline
          muted
          onWaiting={() => {
            if (videoRef.current && !videoRef.current.paused) setLoading(true);
          }}
          onPlaying={() => setLoading(false)}
          onPause={() => {
            setPlaying(false);
            setLoading(false);
            setShowPause(false);
            if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
          }}
          onEnded={() => {
            setPlaying(false);
            setLoading(false);
            setShowPause(false);
            if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
          }}
        />
        <div className="vcard-loader" aria-hidden="true" />
        <div
          className="vcard-overlay"
          onClick={(e) => {
            if (!playing) {
              e.stopPropagation();
              togglePlay();
            }
          }}
        >
          <div className="vcard-category-tag">{project.catName}</div>
          <button
            type="button"
            className="vcard-play-btn"
            aria-label="Reproduzir vídeo"
            onClick={(e) => {
              e.stopPropagation();
              togglePlay();
            }}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
              <polygon points="6 4 20 12 6 20 6 4" />
            </svg>
          </button>
        </div>
        <button
          type="button"
          className="vcard-pause-center-btn"
          aria-label="Pausar vídeo"
          onClick={(e) => {
            e.stopPropagation();
            togglePlay();
          }}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
            <rect x="6" y="4" width="4" height="16" />
            <rect x="14" y="4" width="4" height="16" />
          </svg>
        </button>
        <div className="vcard-controls">
          <button type="button" className="vcard-ctrl-btn btn-toggle-mute" aria-label="Mudo" onClick={handleToggleMute}>
            {muted ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <line x1="23" y1="9" x2="17" y2="15" />
                <line x1="17" y1="9" x2="23" y2="15" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
              </svg>
            )}
          </button>
          <button type="button" className="vcard-ctrl-btn btn-fullscreen" aria-label="Tela Cheia" onClick={handleFullscreen}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
              <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
            </svg>
          </button>
        </div>
      </div>
      <div className="vcard-info">
        <h3 className="vcard-title">{project.title}</h3>
        <p className="vcard-desc">{project.desc}</p>
      </div>
    </article>
  );
}