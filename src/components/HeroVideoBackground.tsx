
"use client";

import { useEffect, useRef } from "react";

interface HeroVideoBackgroundProps {
    src: string;
    active: boolean;
    paused?: boolean;
    position?: string;
}

export function HeroVideoBackground({
    src,
    active,
    paused = false,
    position = "center",
}: HeroVideoBackgroundProps) {
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const video = videoRef.current;

        if (!video) return;

        // Always keep background video muted.
        video.muted = true;

        // Stop and reset videos belonging to inactive slides.
        if (!active) {
            video.pause();

            if (video.readyState > 0) {
                video.currentTime = 0;
            }

            return;
        }

        // Pause the active video when the hero is paused.
        if (paused) {
            video.pause();
            return;
        }

        // Start playback when the slide becomes active.
        video.play().catch(() => {
            // Autoplay may be restricted by the browser.
        });

        // Stop playback during cleanup.
        return () => {
            video.pause();
        };
    }, [active, paused, src]);

    return (
        <video
            ref={videoRef}
            src={src}
            muted
            loop
            playsInline
            preload={active ? "auto" : "metadata"}
            disablePictureInPicture
            aria-hidden="true"
            tabIndex={-1}
            className={`absolute inset-0 h-full w-full object-cover object-[70%_center] sm:object-[77%_center] brightness-110 saturate-[1.08] transition-transform duration-[3500ms] ease-out ${active ? "scale-100 sm:scale-[1.05]" : "scale-100"
                }`}
        />
    );
}
