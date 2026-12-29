"use client";

import { useEffect, useRef, useState } from "react";
import type { ProjectSlug } from "@/data/projects";
import { ProjectPreview } from "@/components/previews/ProjectPreview";

interface MediaShowcaseProps {
  slug: ProjectSlug;
  videoPath?: string;
}

/**
 * Hybrid Showcase Slot (Option A + Optional Option B Video):
 * - If a lightweight recorded MP4 (`public/videos/[slug].mp4`) exists and loads cleanly,
 *   it plays only when visible via IntersectionObserver.
 * - Otherwise renders the crisp expanded interactive code Mini-UI cleanly with zero broken media.
 */
export function MediaShowcase({ slug, videoPath }: MediaShowcaseProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoFailed, setVideoFailed] = useState(!videoPath);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || videoFailed) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [videoFailed]);

  if (videoPath && !videoFailed) {
    return (
      <div className="overflow-hidden rounded-[24px] border border-[#E8E8EC] bg-white p-2 shadow-sm">
        <video
          ref={videoRef}
          src={videoPath}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          onError={() => setVideoFailed(true)}
          className="w-full rounded-[18px] object-cover"
        />
      </div>
    );
  }

  return (
    <div className="rounded-[24px] border border-[#E8E8EC] bg-white p-3 shadow-[0_12px_36px_rgba(20,20,22,0.04)] sm:p-4">
      <ProjectPreview slug={slug} expanded />
    </div>
  );
}
