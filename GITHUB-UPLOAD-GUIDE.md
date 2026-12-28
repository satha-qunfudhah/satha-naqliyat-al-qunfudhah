# GitHub upload guide

## Folder map (repository root)
```
index.html
style.css
app.js
media-config.js
images/
en/index.html
hydraulic.html
accident.html
breakdown.html
new-cars.html
intercity.html
media/
  hero/         photo.webp  video.mp4  poster.webp
  hydraulic/    photo.webp  video.mp4  poster.webp
  accident/     photo.webp  video.mp4  poster.webp
  breakdown/    photo.webp  video.mp4  poster.webp
  new-cars/     photo.webp  video.mp4  poster.webp
  intercity/    photo.webp  video.mp4  poster.webp
```
Media filenames above are planned, not included. Each folder contains a README placeholder. Other project files should also be uploaded.

## First upload
1. Extract the ZIP on your computer.
2. Open your existing GitHub repository (or create a public repository). Choose Add file > Upload files.
3. Drag the extracted CONTENTS into the upload area, not the ZIP or the outer folder. Ensure index.html is at the top level. If replacing an existing site, back it up first and review changes; upload does not delete old files.
4. Commit changes to main.
5. Settings > Pages > Build and deployment > Deploy from a branch > main / (root) > Save. Open the published URL shown there after deployment completes.

## Add media later
1. Generate your own assets using MEDIA-PROMPTS.md. Export images as WebP (about 1600x900, 100-250 KB if practical); videos as H.264 MP4 (720p/1080p, 6-10 seconds, ideally under 3 MB). Use a matching still poster.
2. In GitHub open media, then the relevant folder. Add file > Upload files. Upload photo.webp, optionally video.mp4 and poster.webp. Commit. Repeat for each service. Keep exact lowercase names.
3. At repository root open media-config.js, click the pencil, and edit the relevant entry. For example:
```
"hydraulic": {
  "image": "media/hydraulic/photo.webp",
  "video": "media/hydraulic/video.mp4",
  "poster": "media/hydraulic/poster.webp"
}
```
Keep commas between entries. Set any absent file to "". For hero use hero instead of hydraulic; repeat for accident, breakdown, new-cars, intercity. Commit changes. The site keeps its original hero image until you enable a replacement.
4. Check Settings > Pages for deployment status, then refresh the live site. Test desktop and mobile, all service pages, call and WhatsApp links, and video playback. If missing, check case-sensitive paths and deployment errors.

## Notes
GitHub Pages is static: there is no server-side upload panel. Add files through GitHub. Videos autoplay muted where supported, pause offscreen, and respect reduced-motion/data-saving settings. Do not upload private data or credentials. Generated visuals should be treated as illustrations, not proof of actual fleet equipment. No site can be guaranteed crash-free.
