import { Router } from "express";
import type { Request, Response } from "express";
import { Readable } from "node:stream";

/**
 * Whitelisted upstream URLs — prevents open-proxy abuse.
 * Browser loads same-origin `/api/course/stream/:id` (Vite proxies to this server),
 * which avoids hotlink / referrer issues with some CDNs when embedding in `<video>`.
 */
const SOURCES: Record<string, string> = {
  "pick-1": "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
  "pick-2": "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
  "pick-3": "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  "pick-4": "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
  "pick-webm": "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.webm",
  /** Blender Foundation — reliable public MP4 (small 180p). */
  "pick-bunny": "https://download.blender.org/peach/bigbuckbunny_movies/BigBuckBunny_320x180.mp4"
};

const FORWARD_HEADERS = ["content-type", "content-length", "accept-ranges", "content-range", "cache-control", "etag"] as const;

export const courseStreamRouter = Router();

courseStreamRouter.get("/stream/:id", async (req: Request, res: Response) => {
  const id = String(req.params.id ?? "");
  if (!/^[a-z0-9-]+$/i.test(id)) {
    res.status(400).json({ error: "Invalid stream id" });
    return;
  }

  const url = SOURCES[id];
  if (!url) {
    res.status(404).json({ error: "Unknown stream id" });
    return;
  }

  const range = req.headers.range;
  const headers: Record<string, string> = {
    "User-Agent": "EduMorph-Course-Proxy/1.0",
    Accept: "*/*"
  };
  if (range) headers.Range = String(range);

  try {
    const upstream = await fetch(url, { headers, redirect: "follow" });

    if (!upstream.ok && upstream.status !== 206) {
      res.status(502).json({ error: "Upstream stream unavailable", status: upstream.status });
      return;
    }

    res.status(upstream.status);
    upstream.headers.forEach((value, key) => {
      const lower = key.toLowerCase();
      if ((FORWARD_HEADERS as readonly string[]).includes(lower)) {
        res.setHeader(key, value);
      }
    });

    // Help caches and players treat this as a long-lived media response
    if (!res.getHeader("Cache-Control")) {
      res.setHeader("Cache-Control", "public, max-age=3600");
    }

    if (!upstream.body) {
      res.end();
      return;
    }

    const webBody = upstream.body as import("stream/web").ReadableStream<Uint8Array>;
    const nodeReadable = Readable.fromWeb(webBody);
    nodeReadable.on("error", (err) => {
      console.error("[course/stream]", err);
      if (!res.writableEnded) res.destroy();
    });
    res.on("close", () => {
      nodeReadable.destroy();
    });
    nodeReadable.pipe(res);
  } catch (e) {
    console.error("[course/stream]", e);
    if (!res.headersSent) {
      res.status(502).json({ error: "Stream proxy failed" });
    }
  }
});
