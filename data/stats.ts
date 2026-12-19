import { apps } from "@/data/apps";
import type { Stat } from "@/types";

const liveCount = apps.filter((app) => app.status === "live").length;
const inProgressCount = apps.filter(
  (app) =>
    app.status === "closed-testing" ||
    app.status === "launching" ||
    app.status === "in-development",
).length;

/** `key` is a translation key under home.stats. Game counts follow data/apps.ts. */
export const stats: Stat[] = [
  { key: "gamesOnPlay", value: String(liveCount), icon: "smartphone" },
  // Sum of the Google Play listing ranges (5 games × "10+"), checked 2 Dec 2026; Lantern Depths launched 18 Dec.
  { key: "downloads", value: "50+", icon: "download" },
  { key: "inTesting", value: String(inProgressCount), icon: "refresh" },
  { key: "yearsDeveloping", value: "3+", icon: "code" },
];
