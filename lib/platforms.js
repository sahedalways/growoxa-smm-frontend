// Existing illustrative platform catalog, rendered on the server by Next.js.
export const platforms = {
  youtube: {
    name: "YouTube",
    icon: "youtube-3d.png",
    description:
      "Explore channel-focused services for video creators and growing communities.",
    services: [
      {
        name: "Subscribers",
        type: "Audience",
        rate: 0.32,
        description: "Illustrative audience option for a YouTube channel.",
      },
      {
        name: "Views",
        type: "Views & plays",
        rate: 0.44,
        description: "Illustrative view option for eligible public videos.",
      },
      {
        name: "Likes",
        type: "Engagement",
        rate: 0.6,
        description: "Illustrative engagement option for public video content.",
      },
    ],
  },
  facebook: {
    name: "Facebook",
    icon: "facebook-3d.png",
    description:
      "Find platform-focused services for pages, creators, and communities.",
    services: [
      {
        name: "Followers",
        type: "Audience",
        rate: 0.24,
        description:
          "Illustrative audience option for a Facebook profile or page.",
      },
      {
        name: "Page likes",
        type: "Engagement",
        rate: 0.29,
        description:
          "Illustrative engagement option for an eligible public page.",
      },
      {
        name: "Post reach",
        type: "Views & plays",
        rate: 0.18,
        description: "Illustrative reach option for eligible public posts.",
      },
    ],
  },
  instagram: {
    name: "Instagram",
    icon: "instagram-3d.png",
    description:
      "Browse creator and brand services for a visual-first social presence.",
    services: [
      {
        name: "Followers",
        type: "Audience",
        rate: 1.2,
        description: "Illustrative audience option for an Instagram profile.",
      },
      {
        name: "Likes",
        type: "Engagement",
        rate: 0.19,
        description:
          "Illustrative engagement option for eligible public posts.",
      },
      {
        name: "Reels views",
        type: "Views & plays",
        rate: 0.33,
        description: "Illustrative view option for eligible public Reels.",
      },
    ],
  },
  tiktok: {
    name: "TikTok",
    icon: "tiktok-3d.png",
    description:
      "Explore options built for short-form creators and video campaigns.",
    services: [
      {
        name: "Followers",
        type: "Audience",
        rate: 0.27,
        description: "Illustrative audience option for a TikTok profile.",
      },
      {
        name: "Likes",
        type: "Engagement",
        rate: 0.38,
        description:
          "Illustrative engagement option for eligible public videos.",
      },
      {
        name: "Video views",
        type: "Views & plays",
        rate: 0.21,
        description: "Illustrative view option for eligible public videos.",
      },
    ],
  },
  telegram: {
    name: "Telegram",
    icon: "telegram-3d.png",
    description:
      "Discover channel and community services for your next campaign.",
    services: [
      {
        name: "Members",
        type: "Audience",
        rate: 0.29,
        description:
          "Illustrative audience option for a Telegram channel or group.",
      },
      {
        name: "Reactions",
        type: "Engagement",
        rate: 0.55,
        description:
          "Illustrative engagement option for eligible public posts.",
      },
      {
        name: "Post views",
        type: "Views & plays",
        rate: 0.42,
        description: "Illustrative view option for eligible public posts.",
      },
    ],
  },
  x: {
    name: "X / Twitter",
    icon: "x-3d.png",
    description:
      "Browse services for building an audience and joining conversations.",
    services: [
      {
        name: "Followers",
        type: "Audience",
        rate: 0.38,
        description: "Illustrative audience option for an X profile.",
      },
      {
        name: "Likes",
        type: "Engagement",
        rate: 0.24,
        description:
          "Illustrative engagement option for eligible public posts.",
      },
      {
        name: "Reposts",
        type: "Engagement",
        rate: 0.31,
        description:
          "Illustrative engagement option for eligible public posts.",
      },
    ],
  },
  linkedin: {
    name: "LinkedIn",
    icon: "linkedin-3d.png",
    description:
      "Find professional-network services for profiles, pages, and posts.",
    services: [
      {
        name: "Followers",
        type: "Audience",
        rate: 0.46,
        description:
          "Illustrative audience option for a LinkedIn profile or page.",
      },
      {
        name: "Reactions",
        type: "Engagement",
        rate: 0.28,
        description:
          "Illustrative engagement option for eligible public posts.",
      },
      {
        name: "Page views",
        type: "Views & plays",
        rate: 0.38,
        description: "Illustrative view option for a LinkedIn page.",
      },
    ],
  },
  discord: {
    name: "Discord",
    icon: "discord-3d.png",
    description: "Explore community-focused services for servers and members.",
    services: [
      {
        name: "Members",
        type: "Audience",
        rate: 0.55,
        description: "Illustrative audience option for a Discord server.",
      },
      {
        name: "Reactions",
        type: "Engagement",
        rate: 0.32,
        description: "Illustrative engagement option for eligible messages.",
      },
      {
        name: "Server joins",
        type: "Audience",
        rate: 0.65,
        description: "Illustrative community growth option for a server.",
      },
    ],
  },
  spotify: {
    name: "Spotify",
    icon: "spotify-3d.png",
    description:
      "Browse music and artist services for tracks, releases, and profiles.",
    services: [
      {
        name: "Followers",
        type: "Audience",
        rate: 0.45,
        description: "Illustrative audience option for an artist profile.",
      },
      {
        name: "Plays",
        type: "Views & plays",
        rate: 0.75,
        description: "Illustrative play option for eligible tracks.",
      },
      {
        name: "Monthly listeners",
        type: "Views & plays",
        rate: 1.2,
        description:
          "Illustrative listener option for eligible artist profiles.",
      },
    ],
  },
  twitch: {
    name: "Twitch",
    icon: "twitch-3d.png",
    description:
      "Find streaming services for live creators and their communities.",
    services: [
      {
        name: "Followers",
        type: "Audience",
        rate: 0.62,
        description: "Illustrative audience option for a Twitch channel.",
      },
      {
        name: "Live views",
        type: "Views & plays",
        rate: 0.92,
        description: "Illustrative view option for eligible live streams.",
      },
      {
        name: "Video views",
        type: "Views & plays",
        rate: 0.88,
        description: "Illustrative view option for eligible channel videos.",
      },
    ],
  },
  soundcloud: {
    name: "SoundCloud",
    icon: "soundcloud-3d.png",
    description:
      "Explore audio and artist services for tracks, albums, and profiles.",
    services: [
      {
        name: "Followers",
        type: "Audience",
        rate: 0.52,
        description: "Illustrative audience option for a SoundCloud profile.",
      },
      {
        name: "Likes",
        type: "Engagement",
        rate: 0.37,
        description: "Illustrative engagement option for eligible tracks.",
      },
      {
        name: "Plays",
        type: "Views & plays",
        rate: 0.41,
        description: "Illustrative play option for eligible tracks.",
      },
    ],
  },
};

export function findPlatform(value) {
  const key = typeof value === "string" ? value.toLowerCase() : "";
  return Object.hasOwn(platforms, key) ? platforms[key] : null;
}

/* ── Platform presentation for the live catalogue ───────────────────────────
 *
 * The backend groups the real catalogue under these same keys (App\Support\
 * ServicePlatform), so a platform key coming from /api/service-platforms can
 * be turned into a name, an icon and a blurb here. The illustrative rows in
 * `platforms` above stay as the source of that presentation data. */

const ICON_DIR = "/assets/platform-icons";

/** Public path of a platform's icon, or null when it has none. */
export function platformIcon(key) {
  const platform = findPlatform(key);
  return platform?.icon ? `${ICON_DIR}/${platform.icon}` : null;
}

/** Display name of a platform, e.g. "instagram" → "Instagram". */
export function platformName(key) {
  const platform = findPlatform(key);
  if (platform) return platform.name;
  if (typeof key !== "string" || !key) return "";
  return key.charAt(0).toUpperCase() + key.slice(1);
}

/** One-line description of what a platform's services cover. */
export function platformDescription(key) {
  const platform = findPlatform(key);
  return platform?.description || "Browse the services available for this platform.";
}

/**
 * The short label for a catalogue service, read off its name.
 *
 * The catalogue stores every service as type "Default" and keeps the real
 * distinction in the name ("Telegram Channel Members MIX HQ"), so the label
 * has to be derived from the name itself.
 */
export function serviceLabel(name) {
  const text = (name || "").toLowerCase();

  const rules = [
    [/\bconcurrent\b/, "Concurrent viewers"],
    // A reaction bundle that also ships views is a reaction product.
    [/\breaction\b.*\bview|\bview.*\breaction\b/, "Reactions"],
    [/\blive\b/, "Live views"],
    [/\bview|\bplay|\bwatch/, "Views"],
    [/\bsubscriber/, "Subscribers"],
    [/\blike/, "Likes"],
    [/\breaction|\breact\b/, "Reactions"],
    [/\bvote/, "Votes"],
    [/\bcomment/, "Comments"],
    [/\bshare|\brepost|\bimpression/, "Reach"],
    [/\bfollower/, "Followers"],
    [/\bmember|\bparticipant/, "Members"],
    [/\bsave|\bfav/, "Saves"],
    [/\bstory|\breel/, "Story views"],
  ];

  for (const [pattern, label] of rules) {
    if (pattern.test(text)) return label;
  }

  return "Service";
}

/**
 * Some rows in the catalogue are named after their id alone; they say
 * nothing on a marketing page, so they are left out.
 */
export function isNamedService(service) {
  const name = (service?.name || "").trim();
  if (name.length < 3) return false;
  return /[a-z]/i.test(name);
}

/**
 * Presentation-safe version of a catalogue service name.
 *
 * Provider feeds arrive full of decorative separators ("--------"), emoji,
 * flags and stylised Unicode (𝗜𝗡𝗦𝗧𝗔𝗚𝗥𝗔𝗠, 𝓝𝑬𝓦). NFKC folds the
 * stylised letters back to plain ASCII, emoji and symbol blocks are dropped,
 * "ID:123" prefixes are removed and runs of dash-like separators collapse to
 * a single space. Nothing here changes meaning — only decoration.
 */
export function cleanServiceName(name) {
  return String(name ?? "")
    .normalize("NFKC")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(
      /[\u{1F000}-\u{1FAFF}\u{2190}-\u{21FF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}]/gu,
      " ",
    )
    .replace(/^\s*ID\s*:\s*\d+\s*/i, "")
    .replace(/(?:[-–—_=•*]\s*){2,}/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function serviceCategoryTitle(name) {
  return cleanServiceName(name).replace(/&amp;/gi, "&") || "Other services";
}

/**
 * The name to render for a service row: the cleaned name when it says
 * something usable, otherwise a neutral "Service #id" label.
 */
export function serviceDisplayName(row) {
  const cleaned = cleanServiceName(row?.name);
  return isNamedService({ name: cleaned }) ? cleaned : `Service ${row?.id ?? ""}`;
}

/**
 * Platform keywords that may appear inside a service name, mapped to the
 * platform key they belong to. "x" is matched through "twitter" only — a bare
 * "x" word is far too ambiguous ("Max 4x speed").
 */
const NAME_PLATFORM_KEYWORDS = [
  ["youtube", /\byoutube\b|\byt\b/i],
  ["instagram", /\binstagram\b|\big\b/i],
  ["facebook", /\bfacebook\b|\bfb\b/i],
  ["tiktok", /\btiktok\b|\btt\b/i],
  ["telegram", /\btelegram\b|\btg\b/i],
  ["x", /\btwitter\b/i],
  ["linkedin", /\blinkedin\b/i],
  ["discord", /\bdiscord\b/i],
  ["spotify", /\bspotify\b/i],
  ["twitch", /\btwitch\b/i],
  ["soundcloud", /\bsoundcloud\b/i],
];

/**
 * True when a service name clearly belongs to a different platform than the
 * one it is listed under (e.g. an "Instagram Likes" row inside the YouTube
 * category). Names mentioning zero or several platforms are considered
 * ambiguous and never flagged.
 */
export function servicePlatformMismatch(name, platformKey) {
  const text = String(name ?? "");
  if (!text || !platformKey) return false;
  const mentioned = NAME_PLATFORM_KEYWORDS.filter(([, pattern]) =>
    pattern.test(text),
  ).map(([key]) => key);
  if (mentioned.length !== 1) return false;
  return mentioned[0] !== platformKey;
}

/** Platform names, in the order they may lead a category name. */
const PLATFORM_WORDS = [
  "instagram",
  "facebook",
  "youtube",
  "tiktok",
  "telegram",
  "twitter",
  "linkedin",
  "discord",
  "spotify",
  "twitch",
  "soundcloud",
];

/**
 * The badge shown on a service row.
 *
 * The service name is the better source, but some rows are named after
 * their id and say nothing; the category is used for those instead.
 */
export function serviceBadge(service) {
  const label = serviceLabel(service.name);
  if (label !== "Service") return label;

  const raw = (service?.category || "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/gi, " ")
    .trim()
    .toLowerCase();

  if (!raw) return "Service";

  const words = raw.split(" ").filter(Boolean);
  while (words.length && PLATFORM_WORDS.includes(words[0])) words.shift();

  if (!words.length) return "Service";

  return words[0].charAt(0).toUpperCase() + words[0].slice(1);
}
