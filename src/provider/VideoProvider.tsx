"use client";
import { createContext, useContext, useState, ReactNode, useCallback, useEffect, useRef } from "react";

interface VideoContextType {
  isVideoOpen: boolean;
  videoUrl: string;
  playVideo: (videoId: string, platform?: "youtube" | "vimeo") => void;
  closeVideo: () => void;
}

const VideoContext = createContext<VideoContextType>({
  isVideoOpen: false,
  videoUrl: "",
  playVideo: () => {},
  closeVideo: () => {}
});

export const VideoProvider = ({ children }: { children: ReactNode }) => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const playVideo = useCallback((videoId: string, platform: "youtube" | "vimeo" = "youtube") => {
    const url = platform === "youtube"
      ? `https://www.youtube.com/embed/${videoId}?autoplay=1`
      : `https://player.vimeo.com/video/${videoId}?autoplay=1`;
    setVideoUrl(url);
    setIsVideoOpen(true);
  }, []);

  const closeVideo = useCallback(() => {
    setIsVideoOpen(false);
    setVideoUrl("");
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isVideoOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isVideoOpen && dialog.open) {
      dialog.close();
    }
  }, [isVideoOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const handlePointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const handlePointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, []);

  return (
    <VideoContext.Provider value={{ isVideoOpen, videoUrl, playVideo, closeVideo }}>
      {children}

      <dialog
        ref={dialogRef}
        className="video-modal-dialog"
        aria-label="Video player"
        onClose={closeVideo}
        {...({ closedby: "any" } as Record<string, string>)}
      >
        <div className="video-modal-container">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="video-modal-close"
            aria-label="Close video modal"
            autoFocus
          >
            <span aria-hidden="true">×</span>
          </button>
          {isVideoOpen && videoUrl && (
            <iframe
              src={videoUrl}
              className="video-modal-iframe"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title="Video player"
            />
          )}
        </div>
      </dialog>
    </VideoContext.Provider>
  );
};

export const useVideoModal = () => useContext(VideoContext);