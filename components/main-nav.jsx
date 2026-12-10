"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./logo";

import {
  Menu,
  X,
  ChevronDown,
  LogIn,
  UserPlus,
  GraduationCap,
  BriefcaseBusiness,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

import MobileNav from "./mobile-nav";

// Same size and no-shrink on every menu icon. The "!" overrides the
// [&_svg]:size-4 rule that shadcn menu items apply, which is what made
// the icons render at different sizes.
const ICON = "!h-5 !w-5 shrink-0";

const getInitials = (name) =>
  (name || "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("") || "WS";

/**
 * items:            [{ title, href }]
 * user:             optional { name, image } to personalise the avatar
 * language:         "en" | "am"
 * onLanguageChange: (lang) => void
 */
const MainNav = ({
  items = [],
  user = null,
  language = "en",
  onLanguageChange,
}) => {
  const pathname = usePathname();
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const closeMobileMenu = () => setShowMobileMenu(false);

  const toggleLanguage = () =>
    onLanguageChange?.(language === "en" ? "am" : "en");

  // Close the mobile menu after navigating
  useEffect(() => {
    setShowMobileMenu(false);
  }, [pathname]);

  // Escape closes the menu; page scroll is locked while it is open
  useEffect(() => {
    if (!showMobileMenu) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") setShowMobileMenu(false);
    };
    const previousOverflow = document.body.style.overflow;

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [showMobileMenu]);

  // Reset the mobile menu if the viewport grows to desktop size
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e) => {
      if (e.matches) setShowMobileMenu(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <header
      className="
        sticky top-0 z-50 w-full
        border-b border-border/40
        bg-background/70 backdrop-blur-md
        max-lg:bg-background
        max-lg:backdrop-blur-none
      "
    >
      <div
        className="
          mx-auto flex h-20 max-w-7xl
          items-center justify-between gap-2
          px-4 sm:px-6 lg:px-8
        "
      >
        {/* Logo */}
        <Link href="/" onClick={closeMobileMenu} className="shrink-0">
          <Logo />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main"
          className="hidden items-center gap-7 lg:flex xl:gap-9"
        >
          {items.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`
                  text-sm font-medium transition-colors
                  hover:text-blue-600 dark:hover:text-cyan-400
                  ${
                    active
                      ? "text-foreground underline decoration-2 decoration-blue-600 underline-offset-8"
                      : "text-foreground/80"
                  }
                `}
              >
                {item.title}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 lg:gap-3">
          {/* Language Selector (desktop; mobile has it in the menu) */}
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="hidden rounded-full lg:inline-flex"
            onClick={toggleLanguage}
            aria-label={
              language === "en"
                ? "Switch language to Amharic"
                : "Switch language to English"
            }
          >
            <span className={language === "am" ? "font-bold" : "opacity-60"}>
              አማ
            </span>
            <span className="mx-1 opacity-40">|</span>
            <span className={language === "en" ? "font-bold" : "opacity-60"}>
              EN
            </span>
          </Button>

          {/* Get Started: one dropdown for desktop AND mobile */}
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  className="
                    h-10 gap-1 rounded-xl px-3 text-sm
                    bg-gradient-to-r from-cyan-500 to-blue-600
                    font-semibold text-white shadow-md
                    transition-all
                    hover:from-cyan-600 hover:to-blue-700
                    hover:shadow-lg
                    sm:gap-2 sm:px-5
                  "
                />
              }
            >
              Get Started
              <ChevronDown className="h-4 w-4" />
            </DropdownMenuTrigger>

            <DropdownMenuContent
              align="end"
              sideOffset={10}
              className="w-60 rounded-xl p-2 shadow-xl"
            >
              {/* Sign In */}
              <DropdownMenuItem
                render={
                  <Link
                    href="/login"
                    className="flex cursor-pointer items-center gap-3 rounded-lg p-3"
                  />
                }
              >
                <LogIn className={`${ICON} text-blue-600`} />
                <div className="flex flex-col">
                  <span className="font-semibold">Sign In</span>
                  <span className="text-xs text-muted-foreground">
                    Access your account
                  </span>
                </div>
              </DropdownMenuItem>

              <DropdownMenuSeparator />

              {/* Register Submenu */}
              <DropdownMenuSub>
                <DropdownMenuSubTrigger className="cursor-pointer gap-3 rounded-lg p-3">
                  <UserPlus className={`${ICON} text-cyan-600`} />
                  <div className="flex flex-col">
                    <span className="font-semibold">Register</span>
                    <span className="text-xs text-muted-foreground">
                      Create a new account
                    </span>
                  </div>
                </DropdownMenuSubTrigger>

                <DropdownMenuSubContent className="w-52 rounded-xl p-2">
                  <DropdownMenuItem
                    render={
                      <Link
                        href="/register/student"
                        className="flex cursor-pointer items-center gap-3 rounded-lg p-3"
                      />
                    }
                  >
                    <GraduationCap className={`${ICON} text-blue-600`} />
                    Student
                  </DropdownMenuItem>

                  <DropdownMenuItem
                    render={
                      <Link
                        href="/register/instructor"
                        className="flex cursor-pointer items-center gap-3 rounded-lg p-3"
                      />
                    }
                  >
                    <BriefcaseBusiness className={`${ICON} text-cyan-600`} />
                    Instructor
                  </DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Account Avatar - Desktop & Mobile */}
          <DropdownMenu>
            <DropdownMenuTrigger
              aria-label="Open account menu"
              className="
                flex shrink-0 items-center justify-center
                rounded-full outline-none
                focus-visible:ring-2
                focus-visible:ring-blue-500
              "
            >
              <Avatar className="h-9 w-9 border border-border">
                <AvatarImage
                  src={user?.image || "https://github.com/shadcn.png"}
                  alt={user?.name || "User profile"}
                />
                <AvatarFallback>{getInitials(user?.name)}</AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>

            <DropdownMenuContent
              align="end"
              sideOffset={8}
              className="w-56 rounded-xl p-2 shadow-lg"
            >
              <DropdownMenuItem render={<Link href="/account" />}>
                My Profile
              </DropdownMenuItem>
              <DropdownMenuItem
                render={<Link href="/account/enrolled-courses" />}
              >
                My Courses
              </DropdownMenuItem>
              <DropdownMenuItem
                render={<Link href="/account/testimonials" />}
              >
                Testimonials &amp; Certificates
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Mobile Menu Toggle */}
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label={showMobileMenu ? "Close navigation" : "Open navigation"}
            aria-expanded={showMobileMenu}
            aria-controls="mobile-navigation"
            onClick={() => setShowMobileMenu((open) => !open)}
            className="h-10 w-10 shrink-0 rounded-lg lg:hidden"
          >
            {showMobileMenu ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {showMobileMenu && (
        <MobileNav
          items={items}
          language={language}
          onLanguageChange={onLanguageChange}
          onClose={closeMobileMenu}
        />
      )}
    </header>
  );
};

export default MainNav;