import type { Resolved, VideoRef } from "@/content/types";

/**
 * Films as rows (Framer S54, 9 Dec 2026): one row per film on white, a hairline over each and under the
 * last; its date and language small, its title as published (in its own language) and what it explains
 * at the right from 1024. No thumbnail. The whole row is the link to the film on YouTube, which opens in
 * a new tab and says so.
 */
export function VideoRows({ videos, label, newTabLabel }: { videos: Resolved<VideoRef>[]; label: string; newTabLabel: string }) {
  if (videos.length === 0) return null;
  return (
    <ul aria-label={label} className="site-video-rows">
      {videos.map((video) => (
        <li key={video.id}>
          <a href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noopener noreferrer" className="site-video-row group site-focus-inset">
            <span className="site-video-row-head">
              <span className="text-site-stamp text-secondary">
                {video.date} · {video.language}
              </span>
              <span className="text-content-accent text-primary" lang={video.titleLang}>
                {video.title}
              </span>
            </span>
            <span className="text-content-regular text-secondary">{video.about}</span>
            <svg className="site-video-row-icon" aria-hidden="true" viewBox="0 0 20 20" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 4H4.5A.5.5 0 0 0 4 4.5v11a.5.5 0 0 0 .5.5h11a.5.5 0 0 0 .5-.5V12M11 4h5v5M16 4l-7 7" />
            </svg>
            <span className="sr-only"> {newTabLabel}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
