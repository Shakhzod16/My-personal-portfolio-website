"use client";

import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import { useParams } from "next/navigation";
import { Globe } from "lucide-react";
import { useTransition } from "react";
import type { Locale } from "@/types";
import { locales } from "@/i18n/config";
import { usePathname, useRouter } from "@/i18n/routing";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const FLAGS: Record<Locale, { label: string; flag: string }> = {
  uz: { label: "Oʻzbekcha", flag: "🇺🇿" },
  ru: { label: "Русский", flag: "🇷🇺" },
  en: { label: "English", flag: "🇬🇧" },
};

function normalizeLocale(value: string | undefined): Locale {
  return value === "ru" || value === "en" ? value : "uz";
}

export function LanguageSwitcher() {
  const pathname = usePathname();
  const router = useRouter();
  const params = useParams<{ locale?: string }>();
  const locale = normalizeLocale(params?.locale);
  const [isPending, startTransition] = useTransition();

  return (
    <DropdownMenuPrimitive.Root modal={false}>
      <DropdownMenuPrimitive.Trigger asChild>
        <Button
          type="button"
          variant="outline"
          className="gap-2 border-[var(--border)] bg-transparent px-3"
          aria-label="Change language"
          disabled={isPending}
        >
          <Globe className="size-4" />
          <span className="uppercase">{locale}</span>
        </Button>
      </DropdownMenuPrimitive.Trigger>

      <DropdownMenuPrimitive.Portal>
        <DropdownMenuPrimitive.Content
          sideOffset={8}
          className={cn(
            "z-[100] min-w-[220px] rounded-lg border border-[var(--border)] bg-[var(--bg-card)] p-1 shadow-xl",
          )}
        >
          {locales.map((code) => {
            const active = code === locale;
            return (
              <DropdownMenuPrimitive.Item
                key={code}
                onSelect={(event) => {
                  event.preventDefault();
                  if (active) return;
                  startTransition(() => {
                    router.replace(pathname, { locale: code });
                  });
                }}
                className="outline-none"
              >
                <button
                  type="button"
                  className={cn(
                    "flex w-full cursor-pointer select-none items-center justify-between rounded-md px-3 py-2 text-sm outline-none",
                    active
                      ? "bg-accent/15 font-semibold text-accent"
                      : "text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] focus:bg-[var(--bg-secondary)]",
                  )}
                >
                  <span className="flex items-center gap-2">
                    <span aria-hidden>{FLAGS[code].flag}</span>
                    <span>{FLAGS[code].label}</span>
                  </span>
                  {active ? (
                    <span className="text-xs text-accent">●</span>
                  ) : null}
                </button>
              </DropdownMenuPrimitive.Item>
            );
          })}
        </DropdownMenuPrimitive.Content>
      </DropdownMenuPrimitive.Portal>
    </DropdownMenuPrimitive.Root>
  );
}
