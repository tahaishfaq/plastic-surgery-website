export function getYouTubeEmbedUrl(videoId) {
  return `https://www.youtube.com/embed/${videoId}`;
}

function cleanMediaUrl(url) {
  if (!url) return "";

  try {
    const parsed = new URL(url);
    parsed.search = "";
    parsed.hash = "";
    return parsed.toString().replace(/\/$/, "") + "/";
  } catch {
    return url.trim();
  }
}

function getInstagramShortcode(url) {
  if (!url) return "";

  try {
    const parsed = new URL(url);
    const parts = parsed.pathname.split("/").filter(Boolean);
    const typeIndex = parts.findIndex((part) => part === "p" || part === "reel" || part === "tv");

    if (typeIndex === -1 || !parts[typeIndex + 1]) return "";
    return parts[typeIndex + 1];
  } catch {
    return "";
  }
}

export function getInstagramEmbedUrl(url) {
  const shortcode = getInstagramShortcode(url);
  if (!shortcode) return "";

  const isReel = /\/reel\//i.test(url);
  return `https://www.instagram.com/${isReel ? "reel" : "p"}/${shortcode}/embed`;
}

function resolveSingleVideo(entry, fallbackTitle = "Related video") {
  if (!entry || typeof entry !== "object") return null;

  const title = entry.title || fallbackTitle;
  const label = entry.label || "";
  const provider = entry.provider || "";
  const url = typeof entry.url === "string" ? entry.url.trim() : "";
  const videoId = typeof entry.videoId === "string" ? entry.videoId.trim() : "";

  if (provider === "instagram" || (!videoId && url && /instagram\.com/i.test(url))) {
    const watchUrl = cleanMediaUrl(url);
    const embedUrl = getInstagramEmbedUrl(watchUrl);
    if (!embedUrl) return null;

    return {
      provider: "instagram",
      embedUrl,
      watchUrl,
      title,
      label,
      aspectClassName: "aspect-[9/16] max-h-[720px] sm:aspect-[4/5]",
    };
  }

  if (videoId) {
    return {
      provider: "youtube",
      embedUrl: getYouTubeEmbedUrl(videoId),
      watchUrl: `https://www.youtube.com/watch?v=${videoId}`,
      title,
      label,
      aspectClassName: "aspect-video",
    };
  }

  return null;
}

export function resolvePostVideoEmbeds(post) {
  const fallbackTitle = post.videoTitle || post.title || "Related video";
  const entries = [];

  if (Array.isArray(post.videos) && post.videos.length > 0) {
    entries.push(...post.videos);
  } else if (post.videoUrl || post.videoId) {
    entries.push({
      provider: post.videoProvider || (post.videoId ? "youtube" : "instagram"),
      url: post.videoUrl,
      videoId: post.videoId,
      title: fallbackTitle,
    });
  }

  return entries.map((entry) => resolveSingleVideo(entry, fallbackTitle)).filter(Boolean);
}

/** @deprecated Prefer resolvePostVideoEmbeds */
export function resolvePostVideoEmbed(post) {
  return resolvePostVideoEmbeds(post)[0] ?? null;
}
