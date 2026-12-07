"use strict";
/* Range-capable static server for the drive rig (video seeking needs
   Range support, which python -m http.server lacks). */
const http = require("http");
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..");
const PORT = process.env.PORT ? Number(process.env.PORT) : 8931;
const MIME = {
  ".html": "text/html", ".js": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".mp4": "video/mp4", ".mp3": "audio/mpeg",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml", ".woff2": "font/woff2", ".woff": "font/woff",
  ".webp": "image/webp", ".m4a": "audio/mp4", ".wav": "audio/wav"
};
http.createServer((req, res) => {
  try {
    let url = decodeURIComponent(req.url.split("?")[0]);
    if (url === "/") url = "/index.html";
    const file = path.join(ROOT, url);
    if (!file.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
    fs.stat(file, (err, st) => {
      if (err || !st.isFile()) { res.writeHead(404); return res.end("nf"); }
      const type = MIME[path.extname(file).toLowerCase()] || "application/octet-stream";
      const range = req.headers.range;
      if (range) {
        const m = /bytes=(\d*)-(\d*)/.exec(range);
        let start = m && m[1] ? parseInt(m[1], 10) : 0;
        let end = m && m[2] ? parseInt(m[2], 10) : st.size - 1;
        if (start >= st.size) { res.writeHead(416); return res.end(); }
        end = Math.min(end, st.size - 1);
        res.writeHead(206, {
          "Content-Type": type, "Content-Range": `bytes ${start}-${end}/${st.size}`,
          "Accept-Ranges": "bytes", "Content-Length": end - start + 1,
          "Cache-Control": "no-store"
        });
        fs.createReadStream(file, { start, end }).pipe(res);
      } else {
        res.writeHead(200, {
          "Content-Type": type, "Content-Length": st.size,
          "Accept-Ranges": "bytes", "Cache-Control": "no-store"
        });
        fs.createReadStream(file).pipe(res);
      }
    });
  } catch (e) { res.writeHead(500); res.end(String(e)); }
}).listen(PORT, "127.0.0.1", () => console.log("serving " + ROOT + " on " + PORT));
