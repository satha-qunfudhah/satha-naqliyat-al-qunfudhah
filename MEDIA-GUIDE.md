# Add your own media

The site works without any new media. Existing artwork remains as a fallback.
No generated video is included.

1. Open media/hero/ for the landing page, or media/<service>/ for each service.
2. Put photo.webp, video.mp4 and optionally poster.webp in that folder.
3. Open media-config.js in a text editor. Set the corresponding values to paths, e.g.
   "hero": {"image":"media/hero/photo.webp","video":"media/hero/video.mp4","poster":"media/hero/poster.webp"}
   Repeat for hydraulic, accident, breakdown, new-cars, intercity. Empty values disable a slot.
4. Open index.html to preview. Videos require a browser supporting MP4/H.264. If local browser restrictions interfere, use a local static server.
5. Keep filenames and paths exact (case sensitive). Publish the project contents, not the outer folder.

Recommended: WebP images 1200–1600px wide, roughly 100–250 KB; MP4 H.264 720p/1080p, 6–10 seconds, ideally under 3 MB. Use a poster. Videos load near the viewport, are muted, and pause offscreen. Reduced-motion and data-saving settings disable autoplay. Users can pause video. Existing motion is retained; reduced-motion preferences are respected.

The site is static: no admin login or upload backend. Edit files locally. It cannot guarantee immunity from attacks or crashes. The quote form opens WhatsApp; no form data is stored by the site. Review the existing deployment checklist before publishing.
