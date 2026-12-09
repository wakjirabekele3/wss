"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Languages } from "lucide-react";

import { Button } from "@/components/ui/button";

const MobileNav = ({
  items = [],
  language = "en",
  onLanguageChange,
  onClose,
}) => {
  const pathname = usePathname();

  return (
    <>
      {/* Backdrop: tap outside the menu to close it */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="
          absolute left-0 right-0 top-full z-40
          h-dvh bg-black/40 lg:hidden
        "
      />

      <div
        id="mobile-navigation"
        className="
          absolute left-0 right-0 top-full z-50
          border-t border-border
          bg-background shadow-xl
          lg:hidden
        "
      >
        <div
          className="
            max-h-[calc(100dvh-5rem)]
            overflow-y-auto overscroll-contain
            bg-background p-5
          "
        >
          {/* Navigation Links */}
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {items.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  aria-current={active ? "page" : undefined}
                  className={`
                    rounded-lg px-4 py-3 text-sm font-medium
                    transition-colors hover:bg-accent
                    hover:text-blue-600 dark:hover:text-cyan-400
                    ${
                      active
                        ? "bg-accent text-blue-600 dark:text-cyan-400"
                        : "text-foreground/80"
                    }
                  `}
                >
                  {item.title}
                </Link>
              );
            })}
          </nav>

          <div className="my-5 border-t border-border/60" />

          {/* Language Selector */}
          <Button
            type="button"
            variant="outline"
            className="h-11 w-full justify-between rounded-xl"
            onClick={() => onLanguageChange?.(language === "en" ? "am" : "en")}
            aria-label={
              language === "en"
                ? "Switch language to Amharic"
                : "Switch language to English"
            }
          >
            <span className="flex items-center gap-3">
              <Languages className="!h-5 !w-5 shrink-0 text-blue-600" />
              Language
            </span>
            <span>
              <span className={language === "am" ? "font-bold" : "opacity-60"}>
                አማ
              </span>
              <span className="mx-1 opacity-40">|</span>
              <span className={language === "en" ? "font-bold" : "opacity-60"}>
                EN
              </span>
            </span>
          </Button>

          {/* Footer */}
          <div className="mt-6 border-t border-border/50 pt-4 text-center">
            <p className="text-xs text-muted-foreground">
              Learn, Grow and Achieve More.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default MobileNav;