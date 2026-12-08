"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Bell, Users } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useState } from "react";
import { GooglePlayBadge } from "@/components/shared/GooglePlayBadge";
import { Button } from "@/components/ui/Button";
import {
  closedTestingJoinUrl,
  isInviteOnly,
  isSuspended,
  isUpcoming,
} from "@/data/apps";
import type { App } from "@/types";

interface AppDownloadBarProps {
  app: App;
}

export function AppDownloadBar({ app }: AppDownloadBarProps) {
  const t = useTranslations("common");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 420);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // A suspended game has nothing to download or sign up for.
  if (isSuspended(app)) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.25 }}
          className="border-border glass fixed right-0 bottom-0 left-0 z-50 border-t px-4 py-3 shadow-2xl shadow-black/20"
          role="complementary"
          aria-label={t("a11y.downloadBar", { name: app.name })}
        >
          <div className="mx-auto flex max-w-7xl items-center gap-3 sm:gap-4">
            <Image
              src={app.icon}
              alt=""
              width={40}
              height={40}
              className="shrink-0 rounded-xl"
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <p className="text-text truncate text-sm font-semibold">
                {app.name}
              </p>
              <p className="text-muted truncate text-xs">{app.tagline}</p>
            </div>
            {isUpcoming(app) ? (
              <Button
                href={`/beta?game=${app.slug}`}
                size="sm"
                className="shadow-primary/20 shrink-0 shadow-md"
              >
                <Bell className="h-4 w-4" />
                {t("actions.getNotified")}
              </Button>
            ) : isInviteOnly(app) ? (
              <Button
                href={closedTestingJoinUrl(app)}
                size="sm"
                className="shadow-primary/20 shrink-0 shadow-md"
              >
                <Users className="h-4 w-4" />
                <span className="hidden sm:inline">
                  {app.googleGroupUrl
                    ? t("actions.joinGoogleGroup")
                    : t("actions.joinClosedTesting")}
                </span>
                <span className="sm:hidden">{t("actions.joinGroupShort")}</span>
              </Button>
            ) : (
              <GooglePlayBadge
                href={app.playStoreUrl}
                size="sm"
                className="shrink-0"
                ariaLabel={t("playBadge.downloadApp", { name: app.name })}
              />
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
