/** Default content for the dashboard. Hermes edits this file to manage links. */

export type LinkItem = {
  id: string;
  name: string;
  desc: string;
  url: string;
  cat: string;
  tags?: string[];
  /** custom icon: data-URL or absolute image URL; empty = auto favicon */
  icon?: string;
  fav?: boolean;
};

export const CATEGORIES = [
  "My Websites",
  "AI & LLM",
  "Development",
  "Research",
  "Infrastructure",
  "Finance",
  "Productivity",
  "Bookmarks",
] as const;

export const DEFAULT_LINKS: LinkItem[] = [
  // My Websites
  { id: "anime", name: "Anime Site", desc: "Personal site & archive", url: "https://anime.bbmi.me", cat: "My Websites", tags: ["site"] },
  { id: "bangumi", name: "Bangumi", desc: "Anime tracker", url: "https://bangumi.bbmi.me", cat: "My Websites", tags: ["tracker", "site"] },
  { id: "mulandance", name: "Mulandance", desc: "Dance web experience", url: "https://mulandance.ca", cat: "My Websites", tags: ["site", "fun"] },
  // AI & LLM
  { id: "radiance", name: "Radiance LLM", desc: "Qwen4 OpenAI-compatible API", url: "https://llm.bbmi.me", cat: "AI & LLM", tags: ["api", "llm"] },
  { id: "leakcheck", name: "Leak-Check", desc: "Masking / leak-check API", url: "https://api.garinasset.com/leak-check", cat: "AI & LLM", tags: ["api"] },
  { id: "bbmichat", name: "BBMI Chat", desc: "Matrix messenger", url: "https://chat.bbmi.me", cat: "AI & LLM", tags: ["chat"] },
  // Development
  { id: "github", name: "GitHub", desc: "Repos & contributions", url: "https://github.com/RTGTX7", cat: "Development", tags: ["repo"] },
  { id: "bgmi", name: "BGmi", desc: "Bangumi tooling fork", url: "https://github.com/RTGTX7/BGmi", cat: "Development", tags: ["repo"] },
  { id: "humanizer", name: "Humanizer", desc: "AI-draft → human prose", url: "https://github.com/RTGTX7/humanizer-webui", cat: "Development", tags: ["repo", "llm"] },
  // Research
  { id: "arxiv", name: "arXiv", desc: "Preprint server", url: "https://arxiv.org", cat: "Research", tags: ["paper"] },
  { id: "overleaf", name: "Overleaf", desc: "LaTeX collaboration", url: "https://www.overleaf.com", cat: "Research", tags: ["paper"] },
  { id: "ieee", name: "IEEE Xplore", desc: "Papers & citations", url: "https://ieeexplore.ieee.org", cat: "Research", tags: ["paper"] },
  { id: "scholar", name: "Google Scholar", desc: "Citations & profiles", url: "https://scholar.google.com", cat: "Research", tags: ["paper"] },
  // Infrastructure
  { id: "dsm", name: "Synology DSM", desc: "NAS control panel", url: "http://192.168.2.24:5000", cat: "Infrastructure", tags: ["server"] },
  { id: "upsnap", name: "UpSnap", desc: "Wake-on-LAN panel", url: "http://192.168.2.24:8090", cat: "Infrastructure", tags: ["server"] },
  { id: "vpn", name: "VPN", desc: "WireGuard endpoint", url: "https://vpn.bbmi.me", cat: "Infrastructure", tags: ["server", "net"] },
  // Finance
  { id: "pmdash", name: "pm-dashboard", desc: "37-asset market terminal", url: "http://localhost:8765", cat: "Finance", tags: ["market"] },
  { id: "yahoo", name: "Yahoo Finance", desc: "Quotes & markets", url: "https://finance.yahoo.com", cat: "Finance", tags: ["market"] },
  { id: "tradingview", name: "TradingView", desc: "Charts", url: "https://www.tradingview.com", cat: "Finance", tags: ["market"] },
  // Productivity
  { id: "gcal", name: "Calendar", desc: "Google Calendar", url: "https://calendar.google.com", cat: "Productivity", tags: ["tools"] },
  { id: "gdocs", name: "Docs", desc: "Google Docs", url: "https://docs.google.com", cat: "Productivity", tags: ["tools"] },
  // Bookmarks
  { id: "youtube", name: "YouTube", desc: "Video bookmarks", url: "https://www.youtube.com", cat: "Bookmarks", tags: ["fun"] },
  { id: "hn", name: "Hacker News", desc: "Tech headlines", url: "https://news.ycombinator.com", cat: "Bookmarks", tags: ["fun"] },
];

/** Center-panel system status. Hermes edits to keep it honest. */
export const SYSTEM_SERVICES = [
  { id: "llm", name: "Radiance LLM", note: "qwen4-35b · resident · 500k ctx", up: true },
  { id: "tunnel", name: "Cloudflare Tunnel", note: "alist · 17 routes", up: true },
  { id: "nas", name: "Synology NAS", note: "192.168.2.24 · docker ok", up: true },
  { id: "upsnap", name: "UpSnap", note: ":8090 · wol", up: true },
  { id: "pm", name: "pm-dashboard", note: "localhost:8765 · daemon 300s", up: true },
  { id: "leak", name: "Leak-Check API", note: "garinasset.com", up: true },
];

/** Research timeline milestones (real plan, deadlines must not slip). */
export const RESEARCH_MILESTONES = [
  { id: "m1", label: "Thesis restructure + extra sim experiments", when: "Oct 2026", done: true },
  { id: "m2", label: "Experiments finished + full manuscript", when: "Nov 2026", done: true },
  { id: "m3", label: "Supervisor revision → submit IEEE ITSC 2027", when: "Dec 2026", done: false },
  { id: "m4", label: "Thesis finalize + exam submission", when: "Jan–Feb 2027", done: false },
  { id: "m5", label: "Defence", when: "Feb–Mar 2027", done: false },
];

export const NOTICES = [
  { id: "n1", title: "ITSC 2027 submission window open", body: "Supervisor revision due this month.", at: "Dec 2026" },
  { id: "n2", title: "Blog backup archived", body: "Typecho + Hexo tar on NAS _backups.", at: "Dec 19" },
];
