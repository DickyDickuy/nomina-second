"use client";

import React, { useEffect, useRef } from "react";

interface IProps {
  isOpen: boolean;
  videoUrl: string;
  onClose: () => void;
}

const VideoModal: React.FC<IProps> = ({ isOpen, videoUrl, onClose }) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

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
    <dialog
      ref={dialogRef}
      id="video-overlay"
      className="video-modal-dialog"
      aria-label="Video player"
      onClose={onClose}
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
        {isOpen && videoUrl && (
          <iframe
            src={videoUrl}
            allowFullScreen
            className="video-modal-iframe"
            title="Video player"
          />
        )}
      </div>
    </dialog>
  );
};

export default VideoModal;
