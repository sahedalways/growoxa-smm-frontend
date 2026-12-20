/* Platform definitions, brand badges, and service-detail parsers for the
 * dashboard New Order page (/dashboard/new-order/).
 *
 * Keeps all 23 platform options local with
 * crisp inline SVGs so the page needs zero external icon requests. */

export const NEW_ORDER_PLATFORMS = [
  {
    key: "youtube",
    apiPlatform: "youtube",
    name: "YouTube",
    icon: "/assets/platform-icons/youtube-3d.png",
    keywords: ["youtube", "yt ", "yt-", "youtu.be", "shorts"],
    linkPlaceholder: "https://www.youtube.com/watch?v=VIDEO_ID",
  },
  {
    key: "facebook",
    apiPlatform: "facebook",
    name: "Facebook",
    icon: "/assets/platform-icons/facebook-3d.png",
    keywords: ["facebook", "fb ", "fb-"],
    linkPlaceholder: "https://www.facebook.com/username/posts/POST_ID",
  },
  {
    key: "instagram",
    apiPlatform: "instagram",
    name: "Instagram",
    icon: "/assets/platform-icons/instagram-3d.png",
    keywords: ["instagram", "ig ", "ig-", "igtv", "threads"],
    linkPlaceholder: "https://www.instagram.com/p/POST_ID/",
  },
  {
    key: "tiktok",
    apiPlatform: "tiktok",
    name: "TikTok",
    icon: "/assets/platform-icons/tiktok-3d.png",
    keywords: ["tiktok", "tik tok", "tt "],
    linkPlaceholder: "https://www.tiktok.com/@username/video/VIDEO_ID",
  },
  {
    key: "telegram",
    apiPlatform: "telegram",
    name: "Telegram",
    icon: "/assets/platform-icons/telegram-3d.png",
    keywords: ["telegram", "tg ", "t.me"],
    linkPlaceholder: "https://t.me/channel_name/123",
  },
  {
    key: "x",
    apiPlatform: "x",
    name: "X (Twitter)",
    icon: "/assets/platform-icons/x-3d.png",
    keywords: ["twitter", "tweet", "x (twitter)", "x / twitter", "x.com"],
    wordMatch: /\bx\b/i,
    linkPlaceholder: "https://x.com/username/status/POST_ID",
  },
  {
    key: "linkedin",
    apiPlatform: "linkedin",
    name: "LinkedIn",
    icon: "/assets/platform-icons/linkedin-3d.png",
    keywords: ["linkedin"],
    linkPlaceholder: "https://www.linkedin.com/in/username/",
  },
  {
    key: "discord",
    apiPlatform: "discord",
    name: "Discord",
    icon: "/assets/platform-icons/discord-3d.png",
    keywords: ["discord"],
    linkPlaceholder: "https://discord.gg/INVITE_CODE",
  },
  {
    key: "spotify",
    apiPlatform: "spotify",
    name: "Spotify",
    icon: "/assets/platform-icons/spotify-3d.png",
    keywords: ["spotify"],
    linkPlaceholder: "https://open.spotify.com/track/TRACK_ID",
  },
  {
    key: "twitch",
    apiPlatform: "twitch",
    name: "Twitch",
    icon: "/assets/platform-icons/twitch-3d.png",
    keywords: ["twitch"],
    linkPlaceholder: "https://www.twitch.tv/channel_name",
  },
  {
    key: "soundcloud",
    apiPlatform: "soundcloud",
    name: "SoundCloud",
    icon: "/assets/platform-icons/soundcloud-3d.png",
    keywords: ["soundcloud", "sound cloud"],
    linkPlaceholder: "https://soundcloud.com/artist/track-name",
  },
  {
    key: "web-traffic",
    name: "Web Traffic",
    searchTerm: "Traffic",
    keywords: ["traffic", "website", "web ", "seo", "visitor"],
    linkPlaceholder: "https://yourwebsite.com/",
  },
  {
    key: "whatsapp",
    name: "WhatsApp",
    searchTerm: "WhatsApp",
    keywords: ["whatsapp"],
    linkPlaceholder: "https://whatsapp.com/channel/CHANNEL_ID",
  },
  {
    key: "snapchat",
    name: "Snapchat",
    searchTerm: "Snapchat",
    keywords: ["snapchat", "snap "],
    linkPlaceholder: "https://www.snapchat.com/add/username",
  },
  {
    key: "pinterest",
    name: "Pinterest",
    searchTerm: "Pinterest",
    keywords: ["pinterest"],
    linkPlaceholder: "https://www.pinterest.com/pin/PIN_ID/",
  },
  {
    key: "kick",
    name: "Kick",
    searchTerm: "Kick",
    keywords: ["kick"],
    linkPlaceholder: "https://kick.com/channel_name",
  },
  {
    key: "trustpilot",
    name: "Trustpilot",
    searchTerm: "Trustpilot",
    keywords: ["trustpilot"],
    linkPlaceholder: "https://www.trustpilot.com/review/yourdomain.com",
  },
  {
    key: "google-reviews",
    name: "Google Reviews",
    searchTerm: "Google",
    keywords: ["google", "gmb", "maps review"],
    linkPlaceholder: "https://g.page/r/PLACE_ID/review",
  },
  {
    key: "fiverr",
    name: "Fiverr",
    searchTerm: "Fiverr",
    keywords: ["fiverr"],
    linkPlaceholder: "https://www.fiverr.com/username/gig-name",
  },
  {
    key: "kwai",
    name: "Kwai",
    searchTerm: "Kwai",
    keywords: ["kwai"],
    linkPlaceholder: "https://www.kwai.com/@username/video/VIDEO_ID",
  },
  {
    key: "apple-music",
    name: "Apple Music",
    searchTerm: "Apple",
    keywords: ["apple music", "apple", "itunes"],
    linkPlaceholder: "https://music.apple.com/album/ALBUM_ID",
  },
  {
    key: "medium",
    name: "Medium",
    searchTerm: "Medium",
    keywords: ["medium"],
    linkPlaceholder: "https://medium.com/@username/story-slug",
  },
  {
    key: "dribbble",
    name: "Dribbble",
    searchTerm: "Dribbble",
    keywords: ["dribbble"],
    linkPlaceholder: "https://dribbble.com/shots/SHOT_ID",
  },
];

const PLATFORM_MAP = Object.fromEntries(
  NEW_ORDER_PLATFORMS.map((p) => [p.key, p]),
);

/** Compact brand mark SVG for any platform key (or "default" for generic categories). */
export function PlatformBrandIcon({ platformKey, className = "h-5 w-5" }) {
  switch (platformKey) {
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="4.5" width="20" height="15" rx="4.2" fill="#FF0000" />
          <path d="M10 8.6v6.8l6-3.4-6-3.4Z" fill="#fff" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#1877F2" />
          <path
            fill="#fff"
            d="M13.3 22v-8.2h2.7l.4-3.1h-3.1V8.7c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7v3.1h2.8V22h3.5Z"
          />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="no-ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#feda75" />
              <stop offset="28%" stopColor="#fa7e1e" />
              <stop offset="55%" stopColor="#d62976" />
              <stop offset="80%" stopColor="#962fbf" />
              <stop offset="100%" stopColor="#4f5bd5" />
            </linearGradient>
          </defs>
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="url(#no-ig-grad)" />
          <rect
            x="6.2"
            y="6.2"
            width="11.6"
            height="11.6"
            rx="3.4"
            fill="none"
            stroke="#fff"
            strokeWidth="1.6"
          />
          <circle cx="12" cy="12" r="2.8" fill="none" stroke="#fff" strokeWidth="1.6" />
          <circle cx="15.5" cy="8.5" r="0.9" fill="#fff" />
        </svg>
      );
    case "tiktok":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect
            x="2.5"
            y="2.5"
            width="19"
            height="19"
            rx="5"
            fill="#0d1318"
            stroke="rgba(255,255,255,.22)"
            strokeWidth="1"
          />
          <path
            d="M13.8 6.5v7.6a2.7 2.7 0 1 1-2.2-2.6M13.8 6.5c.3 2.1 1.5 3.3 3.5 3.6"
            fill="none"
            stroke="#25F4EE"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            transform="translate(-0.6 -0.3)"
          />
          <path
            d="M13.8 6.5v7.6a2.7 2.7 0 1 1-2.2-2.6M13.8 6.5c.3 2.1 1.5 3.3 3.5 3.6"
            fill="none"
            stroke="#FE2C55"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            transform="translate(0.6 0.3)"
          />
          <path
            d="M13.8 6.5v7.6a2.7 2.7 0 1 1-2.2-2.6M13.8 6.5c.3 2.1 1.5 3.3 3.5 3.6"
            fill="none"
            stroke="#fff"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "telegram":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#2AABEE" />
          <path
            fill="#fff"
            d="M16.9 7.6 6.2 11.7c-.7 .3-.7 .7-.1 .9l2.7 .8 6.3-4c.3-.2 .6-.1 .3 .1l-5.1 4.6-.2 2.8c.3 0 .5-.1 .7-.3l1.3-1.3 2.7 2c.5 .3 .9 .1 1-.5l1.8-8.4c.2-.7-.3-1-.7-.8Z"
          />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect
            x="2.5"
            y="2.5"
            width="19"
            height="19"
            rx="5"
            fill="#0d1318"
            stroke="rgba(255,255,255,.22)"
            strokeWidth="1"
          />
          <path
            fill="#fff"
            d="M15.4 6.5h2.1l-4.6 5.2 5.4 7.1h-4.2l-3.3-4.3-3.8 4.3H4.9l4.9-5.6-5.2-6.7H8.9l3 4 3.5-4Zm-.7 11.1h1.2L8.3 7.7H7l7.7 9.9Z"
          />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="4.2" fill="#0A66C2" />
          <path
            fill="#fff"
            d="M7 10.2h2.4v7.3H7v-7.3Zm1.2-3.6a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8Zm3.1 3.6h2.3v1c.4-.7 1.2-1.2 2.3-1.2 2.3 0 2.7 1.5 2.7 3.4v4.1h-2.4v-3.7c0-.9 0-2-1.3-2s-1.4 1-1.4 1.9v3.8h-2.2v-7.3Z"
          />
        </svg>
      );
    case "discord":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#5865F2" />
          <path
            fill="#fff"
            d="M16.2 8.2a10.8 10.8 0 0 0-2.7-.8l-.3.6a9.8 9.8 0 0 0-2.4 0l-.3-.6a10.8 10.8 0 0 0-2.7.8C6 10.8 5.6 13.3 5.8 15.8c1.1 .8 2.2 1.3 3.3 1.6l.7-1.1c-.4-.1-.8-.3-1.1-.5l.3-.2c2.1 1 4.4 1 6.4 0l.3.2c-.4 .2-.7 .4-1.1 .5l.7 1.1c1.1-.3 2.2-.8 3.3-1.6.3-2.9-.5-5.4-2.4-7.6ZM9.9 14.2c-.6 0-1.1-.6-1.1-1.3 0-.7 .5-1.3 1.1-1.3 .7 0 1.2 .6 1.1 1.3 0 .7-.5 1.3-1.1 1.3Zm4.2 0c-.6 0-1.1-.6-1.1-1.3 0-.7 .5-1.3 1.1-1.3 .7 0 1.2 .6 1.1 1.3 0 .7-.4 1.3-1.1 1.3Z"
          />
        </svg>
      );
    case "spotify":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#1DB954" />
          <path
            d="M7.2 9.8c3.2-1 6.8-.7 9.6 .9M7.9 12.6c2.6-.7 5.5-.5 7.8 .8M8.6 15.2c2-.5 4-.2 5.9 .8"
            fill="none"
            stroke="#08120d"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case "twitch":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M5 3.5h15v10.5l-4 4h-3.5L9.8 20.8V18H5V3.5Z"
            fill="#9146FF"
          />
          <path d="M10.5 7.8v4.5M14.5 7.8v4.5" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
    case "soundcloud":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#FF5500" />
          <path
            d="M6.2 14.2v2.3M8.5 12.4v4.1M10.8 10.3v6.2M13.2 9.5a3.3 3.3 0 0 1 3.2 2.6 2.2 2.2 0 1 1 .5 4.4h-3.7v-7Z"
            fill="none"
            stroke="#fff"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "web-traffic":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#F59E0B" />
          <path
            d="M7.5 16.5v-3M12 16.5v-5.5M16.5 16.5v-8.5"
            stroke="#fff"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
        </svg>
      );
    case "whatsapp":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#25D366" />
          <path
            fill="#fff"
            d="M12 6.2a5.7 5.7 0 0 0-4.9 8.6L6.3 18l3.3-.8A5.7 5.7 0 1 0 12 6.2Zm3.3 8.1c-.1 .4-.8 .8-1.2 .8-.3 .1-.7 .1-1.2-.1a10 10 0 0 1-3.4-3c-.4-.5-.8-1.3-.8-2 0-.6 .3-1 .5-1.2 .2-.2 .4-.2 .5-.2h.4c.1 0 .3 0 .4 .3l.5 1.3c.1 .2 0 .3-.1 .4l-.3 .4c-.1 .1-.2 .2-.1 .4 .2 .4 .6 1 1.2 1.5 .6 .5 1.1 .7 1.4 .8 .2 .1 .3 0 .4-.1l.5-.6c.1-.2 .3-.2 .5-.1l1.2 .6c.2 .1 .3 .2 .4 .3 0 .2 0 .5-.1 .8Z"
          />
        </svg>
      );
    case "snapchat":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#FFFC00" />
          <path
            d="M12 6.5c2.2 0 3.5 1.4 3.5 3.6v1.2c.3 .2 .8 .3 1.2 .4 .3 .1 .4 .4 .1 .6-.5 .3-1 .5-1.3 .7 .2 .9 1.1 1.8 2.2 2.2 .3 .1 .3 .5 0 .6-.8 .3-1.5 .5-1.8 1-.2 .4-.6 .5-1.1 .4-.6-.1-1.3-.4-2.8-.4s-2.2 .3-2.8 .4c-.5 .1-.9 0-1.1-.4-.3-.5-1-.7-1.8-1-.3-.1-.3-.5 0-.6 1.1-.4 2-1.3 2.2-2.2-.3-.2-.8-.4-1.3-.7-.3-.2-.2-.5 .1-.6 .4-.1 .9-.2 1.2-.4v-1.2c0-2.2 1.3-3.6 3.5-3.6Z"
            fill="#fff"
            stroke="#111"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "pinterest":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#E60023" />
          <path
            fill="#fff"
            d="M12.2 6.5c-3.2 0-4.9 2.2-4.9 4.2 0 1.1 .4 2.1 1.4 2.5 .2 .1 .3 0 .3-.2l.3-1c0-.1 0-.2-.1-.3-.3-.4-.5-.9-.5-1.5 0-1.8 1.4-3.4 3.6-3.4 1.9 0 3 1.2 3 2.8 0 2.1-.9 3.8-2.3 3.8-.8 0-1.3-.6-1.1-1.4l.6-2.4c.1-.6-.3-1.1-.9-1.1-.8 0-1.4 .8-1.4 1.9 0 .7 .2 1.2 .2 1.2l-1 4.1c-.2 .8-.1 1.8 0 2h.3c.2-.3 .9-1.3 1.1-2.2l.4-1.6c.4 .7 1.3 1.2 2.3 1.2 2.8 0 4.6-2.5 4.6-5.8 0-2.5-2.1-4.8-5.9-4.8Z"
          />
        </svg>
      );
    case "kick":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#53FC18" />
          <path
            fill="#07110d"
            d="M7.5 6.8h3v3.8l3.2-3.8h3.5l-4 4.7 4.3 5.7h-3.6L10.5 13v4.2h-3V6.8Z"
          />
        </svg>
      );
    case "trustpilot":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#00B67A"
            d="m12 2.6 2.8 6.4 6.9 .6-5.2 4.5 1.6 6.8L12 17.3l-6.1 3.6 1.6-6.8-5.2-4.5 6.9 .6L12 2.6Z"
          />
        </svg>
      );
    case "google-reviews":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#4285F4"
            d="M21 12.2c0-.7-.1-1.3-.2-1.9H12v3.7h5.1a4.4 4.4 0 0 1-1.9 2.9v2.4h3C19.9 17.7 21 15.2 21 12.2Z"
          />
          <path
            fill="#34A853"
            d="M12 21.4c2.5 0 4.7-.8 6.2-2.2l-3-2.4c-.8 .6-1.9 .9-3.2 .9-2.5 0-4.6-1.7-5.3-3.9H3.6v2.5a9.4 9.4 0 0 0 8.4 5.1Z"
          />
          <path
            fill="#FBBC05"
            d="M6.7 13.8a5.6 5.6 0 0 1 0-3.6V7.7H3.6a9.4 9.4 0 0 0 0 8.6l3.1-2.5Z"
          />
          <path
            fill="#EA4335"
            d="M12 6.3c1.4 0 2.6 .5 3.6 1.4l2.7-2.7A9.3 9.3 0 0 0 12 2.6a9.4 9.4 0 0 0-8.4 5.1l3.1 2.5c.7-2.2 2.8-3.9 5.3-3.9Z"
          />
        </svg>
      );
    case "fiverr":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="3" y="6.5" width="18" height="13" rx="3" fill="#1DBF73" />
          <path
            d="M9 6.5V5.2A1.7 1.7 0 0 1 10.7 3.5h2.6A1.7 1.7 0 0 1 15 5.2v1.3"
            fill="none"
            stroke="#1DBF73"
            strokeWidth="2"
          />
          <rect x="10.2" y="11" width="3.6" height="2.4" rx="0.8" fill="#fff" />
        </svg>
      );
    case "kwai":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2.5" y="5.5" width="14" height="13" rx="3.5" fill="#FF7700" />
          <path d="m16.5 10.2 4.5-2.6v8.8l-4.5-2.6v-3.6Z" fill="#FF7700" />
          <circle cx="7.5" cy="11" r="1.5" fill="#fff" />
          <circle cx="11.8" cy="11" r="1.5" fill="#fff" />
        </svg>
      );
    case "apple-music":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#FA243C"
            d="M16.4 12.7c0-2.1 1.7-3.1 1.8-3.2-1-1.4-2.5-1.6-3-1.7-1.3-.1-2.5 .8-3.2 .8-.6 0-1.7-.8-2.8-.8-1.4 0-2.7 .8-3.5 2.1-1.5 2.6-.4 6.4 1.1 8.5 .7 1 1.6 2.1 2.7 2.1 1.1 0 1.5-.7 2.8-.7 1.3 0 1.7 .7 2.8 .7 1.2 0 1.9-1 2.6-2 .8-1.2 1.2-2.4 1.2-2.5-.1 0-2.5-.9-2.5-3.3Zm-2.1-6.2c.6-.7 1-1.7 .9-2.7-.9 0-2 .6-2.6 1.3-.6 .6-1.1 1.7-.9 2.6 1 .1 2-.5 2.6-1.2Z"
          />
        </svg>
      );
    case "medium":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect
            x="2.5"
            y="2.5"
            width="19"
            height="19"
            rx="5"
            fill="#141e18"
            stroke="rgba(255,255,255,.22)"
            strokeWidth="1"
          />
          <circle cx="8.6" cy="12" r="3.6" fill="#fff" />
          <ellipse cx="14.5" cy="12" rx="1.8" ry="3.4" fill="#dbe8e0" />
          <ellipse cx="17.8" cy="12" rx="0.7" ry="3" fill="#9fb5a8" />
        </svg>
      );
    case "dribbble":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="none" stroke="#EA4C89" strokeWidth="1.8" />
          <path
            d="M8.5 3.3c3.5 4.4 6 9.6 7.2 17.2M3.2 10.6c5.8 .2 10.6-.8 15-4.3M5.3 18.7c3.6-4.2 8.2-6 15.9-5.2"
            fill="none"
            stroke="#EA4C89"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M12 3.5 3.5 8 12 12.5 20.5 8 12 3.5Z"
            fill="rgba(71,223,160,.22)"
            stroke="#47dfa0"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="m3.5 12 8.5 4.5 8.5-4.5M3.5 16l8.5 4.5 8.5-4.5"
            fill="none"
            stroke="#bdff4a"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

/** Detect which platform key best describes a category or service name. */
export function detectPlatformKey(text) {
  const haystack = String(text || "").toLowerCase();
  if (!haystack) return "default";

  for (const platform of NEW_ORDER_PLATFORMS) {
    if (platform.key === "all") continue;
    if (platform.keywords?.some((kw) => haystack.includes(kw))) {
      return platform.key;
    }
    if (platform.wordMatch && platform.wordMatch.test(haystack)) {
      return platform.key;
    }
  }
  return "default";
}

/** Check whether a category row belongs to the active platform filter. */
export function categoryMatchesPlatform(category, platformKey) {
  if (!platformKey || platformKey === "all") return true;
  const platform = PLATFORM_MAP[platformKey];
  if (!platform) return true;

  const haystack = `${category?.name || ""} ${category?.slug || ""}`.toLowerCase();
  if (platform.keywords?.some((kw) => haystack.includes(kw))) return true;
  if (platform.wordMatch && platform.wordMatch.test(haystack)) return true;
  return false;
}

/** Platform-appropriate target URL placeholder for the Link input. */
export function getLinkPlaceholder(service, category) {
  const combined = `${service?.name || ""} ${service?.category || ""} ${category?.name || ""}`;
  const key = detectPlatformKey(combined);
  const lower = combined.toLowerCase();

  if (key === "youtube") {
    if (lower.includes("subscriber")) return "https://www.youtube.com/@channel_name";
    if (lower.includes("short")) return "https://www.youtube.com/shorts/SHORT_ID";
    return "https://www.youtube.com/watch?v=VIDEO_ID";
  }
  if (key === "instagram") {
    if (lower.includes("follower")) return "https://www.instagram.com/username/";
    if (lower.includes("reel")) return "https://www.instagram.com/reel/REEL_ID/";
    if (lower.includes("story") || lower.includes("stories")) {
      return "https://www.instagram.com/stories/username/";
    }
    return "https://www.instagram.com/p/POST_ID/";
  }
  if (key === "tiktok") {
    if (lower.includes("follower")) return "https://www.tiktok.com/@username";
    return "https://www.tiktok.com/@username/video/VIDEO_ID";
  }
  if (key === "facebook") {
    if (lower.includes("page") || lower.includes("follower")) {
      return "https://www.facebook.com/page_name";
    }
    return "https://www.facebook.com/username/posts/POST_ID";
  }
  if (key === "telegram") {
    if (lower.includes("member") || lower.includes("subscriber")) {
      return "https://t.me/channel_name";
    }
    return "https://t.me/channel_name/123";
  }

  return PLATFORM_MAP[key]?.linkPlaceholder || "https://example.com/your-public-link";
}

/** Average delivery time: uses the backend's field when present, or a clean
 *  queue hint based on the service name. */
export function resolveAverageTime(service) {
  if (!service) return "—";
  const explicit =
    service.average_time ||
    service.avg_time ||
    service.averageTime ||
    service.time;
  if (typeof explicit === "string" && explicit.trim()) {
    return explicit.trim();
  }

  const name = String(service.name || "").toLowerCase();
  if (/\binstant\b/.test(name)) return "Instant – 15 minutes";
  if (/\bfast\b|\bsuper\s*fast\b/.test(name)) return "15 – 45 minutes";
  return "Calculated from recent orders";
}

/** Extract clean structured details + warning notes for the Service Details card. */

/**
 * Map a service/category name to a stable order-form "type" bucket.
 * Rules are ordered deliberately (more specific before generic):
 * - Special order modes (Drip Feed, Poll, Mentions) belong to Other even when
 *   their decorative name also contains a generic word like "Followers".
 * - Watch Time before Views/Plays.
 * - Subscribers/Followers/Members as audience types.
 * - Likes before Comments so "Comment Likes" resolves as Likes.
 * - Comments catches custom comments/comment services.
 * - Views catches views/impressions/reach/plays/viewers.
 * - Shares/Saves/Reactions then Other fallback.
 */
export function detectServiceType(text) {
  const s = String(text || "").toLowerCase();
  const specialOtherModes = [
    "drip feed",
    "dripfeed",
    "drip-feed",
    "poll",
    "mention",
    "mentions",
  ];
  if (specialOtherModes.some((key) => s.includes(key))) return "Other";

  const rules = [
    ["Watch Time", ["watch time", "watchtime", "watch hours", "watch hour"]],
    ["Subscribers", ["subscriber", "subscribers"]],
    ["Followers", ["follower", "followers"]],
    ["Members", ["member", "members"]],
    ["Likes", ["like", "likes"]],
    ["Comments", ["custom comment", "comment", "comments"]],
    ["Views", ["view", "views", "impression", "impressions", "reach", "play", "plays", "viewer", "viewers"]],
    ["Shares", ["share", "shares", "repost", "reposts", "retweet", "retweets"]],
    ["Saves", ["save", "saves", "bookmark", "bookmarks"]],
    ["Reactions", ["reaction", "reactions"]],
  ];
  for (const [type, keys] of rules) {
    if (keys.some((k) => s.includes(k))) return type;
  }
  return "Other";
}

export function buildServiceDetails(service, category) {
  if (!service) return { specs: [], warnings: [], rawLines: [] };

  const rawDesc = String(
    service.description ?? service.desc ?? service.notes ?? "",
  ).trim();

  if (rawDesc) {
    const lines = rawDesc
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);

    const specs = [];
    const warnings = [];
    const rawLines = [];

    for (const line of lines) {
      const cleaned = line.replace(/^[\u26A0\u2757\u26D4\uD83D\uDEAB\uD83D\uDD34\u2022*-]+\s*/u, "").trim();
      const kv = cleaned.match(
        /^(Link|Example\s*Link|Start(?:\s*Time)?|Speed|Drop(?:\s*Ratio)?|Quality|Refill|Guarantee|Cancel|Min|Max|Note)\s*:\s*(.+)$/i,
      );
      if (kv) {
        specs.push({ label: kv[1], value: kv[2] });
      } else if (
        /^[\u26A0\u2757\u26D4\u2022*-]/u.test(line) ||
        /\b(no\s+guarantee|no\s+support|no\s+refill|ensure|enable|must\s+be|do\s+not|don't|public|restrict)\b/i.test(
          cleaned,
        )
      ) {
        warnings.push(cleaned);
      } else {
        rawLines.push(cleaned);
      }
    }

    return { specs, warnings, rawLines };
  }

  /* When the provider row has no prose description, derive truthful specs
   * directly from the service's name and flags. */
  const name = String(service.name || "");
  const speedMatch = name.match(
    /(\d+(?:\.\d+)?[KMkm]?(?:\s*[-–~]\s*\d+(?:\.\d+)?[KMkm]?)?\s*\/\s*(?:Day|Hour|D|H))/i,
  );
  const startMatch = name.match(
    /\b(Instant|0\s*-\s*\d+\s*(?:Min|Minutes|Hr|Hours|H)|Fast)\b/i,
  );
  const dropMatch = name.match(
    /\b(Non[\s-]*Drop|No[\s-]*Drop|Low[\s-]*Drop|Drop\s*\d+[-–]?\d*%?)\b/i,
  );
  const qualityMatch = name.match(
    /\b(High\s*Quality|HQ|Real(?:\s*&\s*Active)?|Premium|Active|Bot\s*Quality|Mix(?:\s*HQ)?)\b/i,
  );
  const refillDaysMatch = name.match(/\b(\d+\s*Days?\s*Refill|Lifetime\s*Refill)\b/i);

  const specs = [
    { label: "Link", value: getLinkPlaceholder(service, category) },
    { label: "Start", value: startMatch ? startMatch[1] : "0 – 1 Hour" },
    { label: "Speed", value: speedMatch ? speedMatch[1] : "Standard delivery" },
    ...(dropMatch ? [{ label: "Drop Ratio", value: dropMatch[1] }] : []),
    { label: "Quality", value: qualityMatch ? qualityMatch[1] : "Standard" },
    {
      label: "Refill",
      value: service.refill
        ? refillDaysMatch
          ? refillDaysMatch[1]
          : "Refill Available"
        : "No Refill",
    },
  ];

  const warnings = [
    service.refill
      ? "Refill requests are supported within the service guarantee period."
      : "No refill guarantee on this service.",
    "Ensure your account, post, or video is set to Public.",
    "Ensure that no country or age restrictions are enabled.",
    "Do not place multiple orders for the same link at the same time.",
  ];

  return { specs, warnings, rawLines: [] };
}
