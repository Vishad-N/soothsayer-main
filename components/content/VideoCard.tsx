"use client";

import { useState, type MouseEvent } from "react";
import ADDRESSES from "@/content/video-urls.json";
import type { VideoItem } from "@/lib/content/page-types";
import { imageSrc } from "./Picture";

/* The video files are not part of the site. They are streamed from Cloudflare R2 or Cloudinary. */
const BASE = (process.env.NEXT_PUBLIC_VIDEO_BASE_URL ?? "").replace(/\/+$/, "");

/** A video's own address in content/video-urls.json comes first; otherwise its old path under the base address. */
function hostedAt(file: string): string | undefined {
  const own = (ADDRESSES as Record<string, string>)[file];
  if (own?.startsWith("https://")) return own;
  return BASE ? `${BASE}${file.split("/").map(encodeURIComponent).join("/")}` : undefined;
}

function Play() {
  return (
    <span className="vid-play" aria-hidden="true">
      <svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z" /></svg>
    </span>
  );
}

/**
 * A video that costs nothing until it is wanted: a picture first, and the player only after a click.
 * Without JavaScript a YouTube card is an ordinary link to the video.
 */
export function VideoCard({ video }: { video: VideoItem }) {
  const [playing, setPlaying] = useState(false);
  const title = video.title || "Video";
  const poster = video.kind !== "link" && video.thumb ? imageSrc(video.thumb.src, 800)
    : video.kind === "youtube" ? `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg` : undefined;
  // eslint-disable-next-line @next/next/no-img-element
  const picture = poster ? <img src={poster} alt="" loading="lazy" decoding="async" width={480} height={270} /> : <span className="vid-blank" />;

  const start = (e: MouseEvent) => {
    /* a modified click still opens the video on YouTube, as a link should */
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    setPlaying(true);
  };

  const source = video.kind === "file" ? hostedAt(video.file) : undefined;

  let screen;
  if (video.kind === "youtube") {
    screen = playing ? (
      <iframe src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`} title={title} allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
    ) : (
      <a className="vid-open" href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noopener noreferrer" aria-label={`Play video: ${title}`} onClick={start}>{picture}<Play /></a>
    );
  } else if (source) {
    screen = playing ? (
      <video src={source} controls autoPlay playsInline />
    ) : (
      <button type="button" className="vid-open" aria-label={`Play video: ${title}`} onClick={() => setPlaying(true)}>{picture}<Play /></button>
    );
  } else if (video.kind === "link") {
    screen = <a className="vid-open vid-out" href={video.href} target="_blank" rel="noopener noreferrer">Listen on the publisher&apos;s site</a>;
  } else {
    screen = <span className="vid-open vid-off">{picture}<span className="vid-note">This video is being moved and will be back soon.</span></span>;
  }

  return (
    <figure className="vid" data-youtube={video.kind === "youtube" ? video.id : undefined} data-file={video.kind === "file" ? video.file : undefined}>
      <div className="vid-screen">{screen}</div>
      {(video.title || video.date) && (
        <figcaption>
          {video.date && <span>{video.date}</span>}
          {video.title && <strong>{video.title}</strong>}
        </figcaption>
      )}
    </figure>
  );
}
