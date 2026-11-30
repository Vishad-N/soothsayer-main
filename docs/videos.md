# Connecting the videos (Cloudflare R2 or Cloudinary)

The 55 video files (about 1.7 GB) are **not** in this project. The site streams them from the host you
choose. Until one is connected, each card shows its picture and says the video is being moved. YouTube videos
and podcasts are not affected.

The file list is in `migration/pages-report.md`. **Download the files from the old server before it is
switched off.** That server is likely compromised, so virus-scan what you download.

## Cloudflare R2 (the simpler option)

1. Create a bucket.
2. Upload each file with its old path as the object key, without the leading slash, for example
   `public/home/assets/videos/augent/AuGENT_Energy.mp4`. Set the content type to `video/mp4`.
3. Give the bucket public access through a custom domain, such as `media.soothsayeranalytics.com`. The
   `r2.dev` address is meant for testing.
4. On the website host set `NEXT_PUBLIC_VIDEO_BASE_URL=https://media.soothsayeranalytics.com` (no trailing
   slash), then deploy again.

## Cloudinary

Cloudinary gives every upload its own address, and its public IDs do not allow some characters used in these
file names, such as `&`.

1. Check that your plan accepts the file sizes. Three files are between about 135 MB and 200 MB
   (`Ask legal video.mp4`, `Betterbot AI case study (1).mp4`, `Foxin video.mp4`).
2. Upload the files.
3. In `content/video-urls.json`, paste each video's `https://res.cloudinary.com/...` address beside its old
   path.
4. Commit the file and deploy again.

## How the site chooses an address

An `https://` address in `content/video-urls.json` is used first. If a video has none, the site uses
`NEXT_PUBLIC_VIDEO_BASE_URL` followed by the old path. You can mix the two.

After deploying, open `/videos`, `/generative-ai` and play a few.
