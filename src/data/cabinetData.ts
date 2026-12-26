export interface ExperimentStamp {
  id: string;
  label: string;
  toolOrDomain: string;
  dateCode: string;
  note: string;
  href?: string;
  tint: string;
}

export interface PopCultureReferenceGroup {
  id: string;
  category: string;
  vibeNote: string;
  accent: string;
  entries: Array<{
    title: string;
    note: string;
    href?: string;
  }>;
}

export interface ImageSticker {
  id: string;
  label: string;
  src: string;
  rounded?: boolean;
  rotate: number;
  left: string;
  top: string;
}

export const SPOTIFY_CURATED_LINKS = {
  mainPlaylistUrl: "https://open.spotify.com/playlist/1i4rzWIrEF85im3hFPags7?si=6df2f2c583ec4baf",
  mainPlaylistEmbedUrl: "https://open.spotify.com/embed/playlist/1i4rzWIrEF85im3hFPags7?utm_source=generator&theme=0",
  backupPlaylistUrl: "https://open.spotify.com/playlist/16RaDTFbudCPtvbCSXOP39?si=0ef8e13eb90044a8",
  backupPlaylistEmbedUrl: "https://open.spotify.com/embed/playlist/16RaDTFbudCPtvbCSXOP39?utm_source=generator",
  pinterestUrl: "https://in.pinterest.com/mannatgoyal2810/_pins/",
};

export const SPOTIFY_EMBED_PLAYLISTS = [
  {
    id: "main-rotation",
    title: "Build & Late-Night Tabs Rotation",
    vibeTag: "double espresso · embedded signals & late-night tabs",
    url: SPOTIFY_CURATED_LINKS.mainPlaylistUrl,
    embedUrl: SPOTIFY_CURATED_LINKS.mainPlaylistEmbedUrl,
  },
  {
    id: "ready-steady-go",
    title: "Ready, Steady, Go! — Harry Styles Mix",
    vibeTag: "current obsession on heavy repeat",
    url: SPOTIFY_CURATED_LINKS.backupPlaylistUrl,
    embedUrl: SPOTIFY_CURATED_LINKS.backupPlaylistEmbedUrl,
  },
] as const;

export const MUSIC_TASTE_NOTES = [
  "One Direction",
  "Harry Styles",
  "Taylor Swift",
  "Sabrina Carpenter",
  "Olivia Rodrigo",
  "Radiohead",
  "Chatpata Bollywood",
];

export const CRAFTS_BRIDGE_NOTES = {
  pinterestUrl: "https://in.pinterest.com/mannatgoyal2810/_pins/",
  summary:
    "When I'm away from a screen, my art habits are pretty mixed—cutting paper layouts with scissors, color-coding sketchbooks, collecting zines and typography on Pinterest, and tidying up wire looms so debugging still feels hands-on.",
  highlights: [
    "Doodling state machines & dashboards on dotted paper before I even open VS Code.",
    "Cutting cardboard/paper clearances and taping harness routes on the workshop floor.",
    "Saving zine palettes, retro UI screenshots, and messy collage inspo on Pinterest.",
  ],
};

export const SHOWS_AND_YT_REFERENCES: PopCultureReferenceGroup[] = [
  {
    id: "sitcoms-comfort",
    category: "Sitcoms & Comfort",
    vibeNote: "Usually running on my second screen while I write code or reports.",
    accent: "#FF7A59",
    entries: [
      { title: "Brooklyn Nine-Nine", note: "Halloween heist chaos and unmatched deadpan jokes." },
      { title: "How I Met Your Mother", note: "Peak late-night comfort rewatch and running bits." },
    ],
  },
  {
    id: "books-cinema",
    category: "Books & Movies",
    vibeNote: "Sci-fi nerding out, comfort reads & actors I'll watch in anything.",
    accent: "#FDE047",
    entries: [
      { title: "Project Hail Mary", note: "Just pure problem-solving one disaster at a time — love Rocky." },
      { title: "Harry Potter", note: "Forever cozy marathon rewatch." },
      { title: "Ryan Gosling & Robert Pattinson", note: "Unmatched range from weird indie energy & Batman to pure comedy." },
    ],
  },
  {
    id: "anime-nostalgia",
    category: "Anime & 2000s Lore",
    vibeNote: "Zero middle ground between thrillers and sparkly nostalgia.",
    accent: "#F9D5DA",
    entries: [
      { title: "Death Note", note: "Light vs L mind games still have me hooked." },
      { title: "2000s Barbie Movies", note: "Peak animated drama, iconic villains & brainrot comfort." },
    ],
  },
  {
    id: "youtube-creators",
    category: "YouTube Favorites",
    vibeNote: "Channels I always click while making coffee.",
    accent: "#C8F27A",
    entries: [
      { title: "Jack Edwards", note: "Bookish rants, pop-culture humor & reading chaos." },
      { title: "Safiya Nygaard", note: "Unhinged weird experiments turned into mini-docs." },
      { title: "@gaziai", note: "youtube.com/@gaziai — sharp edits & rabbit-hole binges.", href: "https://www.youtube.com/@gaziai" },
    ],
  },
];

export const MARVEL_REFERENCES = [
  {
    hero: "Spider-Man",
    badge: "All-time fav",
    tint: "#FFE1D6",
    thumb: "stickers/spidey-dramatic.jpg",
    note: "Trying to hold ten disasters together with tape while cracking bad jokes—always relatable.",
  },
  {
    hero: "Sentry",
    badge: "Bob",
    tint: "#FFF2B2",
    thumb: "stickers/bob-bow.jpg",
    note: "Specifically love Bob—gentle, awkward humanity contrasting golden chaos.",
  },
  {
    hero: "Cyclops",
    badge: "X-Men Lead",
    tint: "#DCE8FF",
    thumb: "stickers/cyclops-blast.jpg",
    note: "Underrated strategist keeping everyone calm when things go sideways.",
  },
];

export const EXPERIMENT_STAMPS: ExperimentStamp[] = [
  {
    id: "stamp-vqc",
    label: "Hybrid QML",
    toolOrDomain: "PennyLane · 4Q / 8Q",
    dateCode: "2026 · PASS",
    note: "Benchmarked VQC vs classical Ridge/LSTM across NASA & MIT battery tracks.",
    href: "/work/voltquant",
    tint: "#C8F27A",
  },
  {
    id: "stamp-mcp",
    label: "MCP Agents",
    toolOrDomain: "Python · 8 Typed Tools",
    dateCode: "96/96 CI",
    note: "Permission-tiered ML orchestration refusing unlogged metrics.",
    href: "/work/autonomous-ml-lab",
    tint: "#FFD8C9",
  },
  {
    id: "stamp-3d",
    label: "3D WebGL Toy",
    toolOrDomain: "Three.js + Cannon.js",
    dateCode: "WASD · OK",
    note: "Keyboard-driven 3D car isolated on /sandbox for pure fun.",
    href: "/sandbox",
    tint: "#DCE8FF",
  },
  {
    id: "stamp-srm",
    label: "SRM Forensics",
    toolOrDomain: "PyTorch · ResNet18",
    dateCode: "Q10 AUDIT",
    note: "Frozen high-pass kernels surviving heavy JPEG compression.",
    href: "/work/image-forensics",
    tint: "#FDF8DA",
  },
  {
    id: "stamp-dqn",
    label: "Gymnasium DQN",
    toolOrDomain: "PyTorch RL + XGBoost",
    dateCode: "79-D MDP",
    note: "Host-health Markov Decision Process paired with 12-class flow classifier.",
    href: "/work/cyberattack-detection",
    tint: "#C8F27A",
  },
  {
    id: "stamp-can",
    label: "CAN Decode",
    toolOrDomain: "STM32 · Rigol MSO5104",
    dateCode: "PIT 04",
    note: "Real differential bus frames verified alongside Nextion & XBee telemetry.",
    href: "/work/formula-student-ev",
    tint: "#FFE1D6",
  },
];

export const PINBOARD_STICKERS: ImageSticker[] = [
  {
    id: "stk-mannat",
    label: "Mannat pixel chibi with headphones",
    src: "stickers/mannat-pixel.png",
    rotate: -4,
    left: "3%",
    top: "6%",
  },
  {
    id: "stk-spidey-px",
    label: "Pixel Spider-Man hanging on web",
    src: "stickers/spidey-pixel.png",
    rotate: 3,
    left: "21%",
    top: "8%",
  },
  {
    id: "stk-bob-round",
    label: "Bob Sentry with pink bow badge",
    src: "stickers/bob-round.jpg",
    rounded: true,
    rotate: -6,
    left: "40%",
    top: "10%",
  },
  {
    id: "stk-cyclops",
    label: "Comic Cyclops optic blast",
    src: "stickers/cyclops-blast.jpg",
    rotate: 4,
    left: "60%",
    top: "7%",
  },
  {
    id: "stk-clark",
    label: "Clark Kent thumbs up with Snoopy",
    src: "stickers/clark-snoopy.jpg",
    rotate: -3,
    left: "79%",
    top: "10%",
  },
  {
    id: "stk-spidey-drama",
    label: "Dramatic yelling Spider-Man",
    src: "stickers/spidey-dramatic.jpg",
    rotate: 5,
    left: "7%",
    top: "52%",
  },
  {
    id: "stk-chandler",
    label: "Chandler Bing hugging Bob photo with headphones",
    src: "stickers/chandler-bob.jpg",
    rotate: -4,
    left: "28%",
    top: "53%",
  },
  {
    id: "stk-sontry",
    label: "SONtry meme sticker",
    src: "stickers/sontry-meme.jpg",
    rotate: 3,
    left: "50%",
    top: "50%",
  },
  {
    id: "stk-sons",
    label: "Fantastic SONS meme sticker",
    src: "stickers/fantastic-sons.jpg",
    rotate: -3,
    left: "73%",
    top: "51%",
  },
];
