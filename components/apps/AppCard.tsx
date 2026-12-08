"use client";

import { Bell, ExternalLink, Users, Youtube } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import {
  closedTestingJoinUrl,
  hasBuildVersion,
  isInDevelopment,
  isInviteOnly,
  isLaunching,
  isSuspended,
  isUpcoming,
} from "@/data/apps";
import { YOUTUBE_URL } from "@/lib/constants";
import { Link } from "@/i18n/navigation";
import type { App } from "@/types";

interface AppCardProps {
  app: App;
}

export function AppCard({ app }: AppCardProps) {
  const t = useTranslations("common");
  return (
    <Card className="group flex flex-col overflow-hidden p-0">
      <div className="relative aspect-[16/9] overflow-hidden">
        <Image
          src={app.banner}
          alt={t("a11y.appPreview", { name: app.name })}
          fill
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="from-card via-card/20 absolute inset-0 bg-gradient-to-t to-transparent" />
        <div className="absolute bottom-3 left-3 flex items-center gap-3">
          <Image
            src={app.icon}
            alt=""
            width={40}
            height={40}
            className="rounded-xl shadow-lg ring-2 ring-white/20"
            aria-hidden="true"
          />
          <div>
            <h3 className="text-text text-base font-semibold drop-shadow-sm">
              {app.name}
            </h3>
            <p className="text-muted/90 text-xs">{t(`genre.${app.genre}`)}</p>
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-muted mb-4 flex-1 text-sm leading-relaxed">
          {app.description}
        </p>

        <div className="mb-4 flex flex-wrap gap-2">
          <Badge variant="primary">{t(`genre.${app.category}`)}</Badge>
          {isLaunching(app) ? (
            <Badge variant="accent">{t("status.launching")}</Badge>
          ) : app.status === "closed-testing" ? (
            <Badge variant="secondary">{t("status.closedTesting")}</Badge>
          ) : app.status === "in-development" ? (
            <Badge variant="secondary">{t("status.inDevelopment")}</Badge>
          ) : app.status === "coming-soon" ? (
            <Badge variant="secondary">{t("status.comingSoon")}</Badge>
          ) : isSuspended(app) ? (
            <Badge>{t("status.suspended")}</Badge>
          ) : (
            <Badge>{t("badge.version", { version: app.version })}</Badge>
          )}
          {isInDevelopment(app) && hasBuildVersion(app) && (
            <Badge>{t("badge.devBuild", { version: app.version })}</Badge>
          )}
          {(isInviteOnly(app) || isLaunching(app)) && !isInDevelopment(app) && (
            <Badge>{t("badge.version", { version: app.version })}</Badge>
          )}
        </div>

        <div className="flex gap-2">
          {isSuspended(app) ? (
            <Button
              href={app.youtubeUrl ?? YOUTUBE_URL}
              size="sm"
              variant="outline"
              className="flex-1"
            >
              <Youtube className="h-4 w-4" />
              {t("actions.youtube")}
            </Button>
          ) : isUpcoming(app) ? (
            <Button
              href={`/beta?game=${app.slug}`}
              size="sm"
              variant="primary"
              className="flex-1"
            >
              <Bell className="h-4 w-4" />
              {t("actions.getNotified")}
            </Button>
          ) : isInviteOnly(app) ? (
            <Button
              href={closedTestingJoinUrl(app)}
              size="sm"
              variant="primary"
              className="flex-1"
            >
              <Users className="h-4 w-4" />
              {app.googleGroupUrl ? t("actions.joinGoogleGroup") : t("actions.joinClosedTesting")}
            </Button>
          ) : (
            <Button href={app.playStoreUrl} size="sm" className="flex-1">
              <ExternalLink className="h-4 w-4" />
              {t("actions.playStore")}
            </Button>
          )}
          <Link href={`/apps/${app.slug}`} className="flex-1">
            <Button variant="outline" size="sm" className="w-full">
              {t("actions.learnMore")}
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
}
