export interface App {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  genre: string;
  category: string;
  version: string;
  playStoreUrl: string;
  icon: string;
  banner: string;
  screenshots: string[];
  /** Landscape games show their screenshots in a sideways phone frame. */
  screenshotOrientation?: "portrait" | "landscape";
  gameplayVideo?: string;
  /** Portrait clips play in a phone-shaped frame; landscape (default) fills a 16:9 box. */
  gameplayVideoOrientation?: "portrait" | "landscape";
  /** Still shown before the gameplay video plays; defaults to the first screenshot. */
  gameplayPoster?: string;
  youtubeUrl?: string;
  googleGroupUrl?: string;
  /** With status "launching": production access is applied for but not yet approved. */
  productionReview?: boolean;
  features: string[];
  howToPlay: string[];
  versionHistory: VersionEntry[];
  knownIssues: string[];
  faq: FAQItem[];
  featured?: boolean;
  /**
   * "launching": approved for production on Google Play but not public yet.
   * "suspended": development is paused and the game is not available.
   */
  status?: "live" | "launching" | "closed-testing" | "in-development" | "coming-soon" | "suspended";
  releaseDate: string;
  downloads?: string;
  rating?: number;
}

export interface VersionEntry {
  version: string;
  date?: string;
  changes: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category:
    "Developer Diary" | "Release Notes" | "Patch Notes" | "Announcement";
  content: string;
  author: string;
}

export interface Stat {
  /** Translation key under home.stats. */
  key: string;
  value: string;
  icon: string;
}

export interface NavLink {
  href: string;
  /** Translation key for the link text. */
  key: string;
}

export interface SocialLink {
  name: string;
  href: string;
  icon: string;
}
