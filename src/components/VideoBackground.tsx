import { useEffect, useRef } from 'react';

export function VideoBackground({ src }: { src: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let reqId: number;
    let targetTime = 0;
    // Keep an internal representation of where we smoothly want the video to be
    let smoothTime = 0;

    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      // Normalize to -1 to 1 based on window center
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const renderLoop = () => {
      // Ensure the video metadata is loaded before attempting to read duration
      if (video.duration && !isNaN(video.duration)) {
        const scrollTop = window.scrollY;
        // Calculate the maximum scrollable distance
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        // Bound the fraction between 0 and 1
        const scrollFraction = maxScroll > 0 ? Math.max(0, Math.min(1, scrollTop / maxScroll)) : 0;
        
        targetTime = scrollFraction * video.duration;

        // Apply a highly dampened lerp (linear interpolation) for a luxurious, fluid feel
        smoothTime += (targetTime - smoothTime) * 0.08;

        // Only commit to updating the actual video element if it's not currently locked up 
        // seeking, and if there is a noticeable delta. This prevents browser decoder choking
        // while still giving a butter-smooth visual update.
        const diff = Math.abs(smoothTime - video.currentTime);
        if (!video.seeking && diff > 0.03) {
          video.currentTime = smoothTime;
        }
      }

      // Cursor Parallax Logic
      currentX += (mouseX * 30 - currentX) * 0.05; // 30px max movement
      currentY += (mouseY * 30 - currentY) * 0.05;
      
      if (wrapperRef.current) {
        wrapperRef.current.style.transform = `translate(${currentX}px, ${currentY}px) scale(1.05)`;
      }

      reqId = requestAnimationFrame(renderLoop);
    };

    // Pause the video initially since we control playback manually via scroll
    video.pause();
    reqId = requestAnimationFrame(renderLoop);

    return () => {
      cancelAnimationFrame(reqId);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [src]);

  return (
    <div className="fixed inset-0 w-full h-full z-0 overflow-hidden bg-black pointer-events-none">
      <div 
        ref={wrapperRef}
        className="absolute inset-0 w-full h-full will-change-transform"
      >
        <video
          ref={videoRef}
          key={src}
          muted
          playsInline
          preload="auto"
          className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto -translate-x-1/2 -translate-y-1/2 object-cover"
        >
          <source src={src} type="video/mp4" />
        </video>
      </div>
    </div>
  );
}

