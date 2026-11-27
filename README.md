# LessonFlow AI — starter app

A responsive browser prototype for your faceless AI teaching-video workflow.

## Your chosen defaults
- Writing: Apple Pencil realistic
- Canvas: iPad landscape (16:9)
- Pen: hidden; handwriting appears progressively
- Pace: natural teaching speed

## Run locally
1. Install Node.js 20 or newer.
2. Unzip this folder.
3. Open a terminal in this folder and run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the local URL printed by Vite.

## What works in this prototype
- Responsive dashboard for mobile and desktop
- Topic entry and notes/voice file selection
- Editable video settings with your selected defaults
- iPad notebook-style preview
- Basic lesson-script draft and TXT download

## What still needs real AI services
This is a front-end starter, not a finished AI video generator. It does not yet extract uploaded documents, clone/synthesize a voice, render timed handwriting, or export MP4. Those require a secure backend, paid/authorized AI services, media rendering (for example FFmpeg), and API credentials. See `server/README.md` for the integration pipeline.
