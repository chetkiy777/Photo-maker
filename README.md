```markdown
# PWA Photo Session Prototype

A small React + TypeScript progressive web app demonstrating a custom camera UI, efficient Blob-based previews, and controlled upload flows.

## Quick start

1. Install dependencies:
\`\`\`bash
npm install
\`\`\`

2. Run in secure context (HTTPS required for camera APIs). This project uses `vite-plugin-mkcert` for local HTTPS:
\`\`\`bash
npm run dev
\`\`\`

3. To open from a phone, ensure both devices are on the same network and visit the secure local URL shown in the dev server (for example: \`https://<your-local-ip>:5173\`).

## Highlights

- Custom camera using \`navigator.mediaDevices.getUserMedia\` with rear-camera preference.
- Previews use \`URL.createObjectURL\` for low-latency rendering and reduced memory usage.
- Simulated upload flows with progress, cancel (via \`AbortController\`) and retry support.
- Mobile-friendly UI and responsive review grid.

## Technical decisions

- Photos are kept as Blob objects in React state for fast rendering; for persistence use IndexedDB in production.
- Avoid storing Base64 strings in memory to reduce footprint and CPU cost.
- Canvas-based image capture with basic compression; heavy workloads should offload to Web Workers.

## Known limitations

- Requires a modern browser with \`mediaDevices\` support.
- Session data is not persisted across hard page reloads unless you add local persistence.
- Compression is basic; tuning or offloading may be necessary for large batches.

## Edge cases handled

- Camera permission denied — user sees an error message.
- Rapid shutter presses — capture is throttled/blocked while processing.
- Component unmounts — media tracks are stopped to avoid dangling camera streams.
- Upload cancellation and retry flows supported.

## Tips

- Revoke object URLs with \`URL.revokeObjectURL\` when removing previews to avoid memory leaks.
- Use HTTPS (local mkcert) to test camera behavior across devices.
- Consider IndexedDB (e.g., via idb) for durable storage between sessions.

```
