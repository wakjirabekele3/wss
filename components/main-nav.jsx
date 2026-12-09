
import React from "react";
import Link from "next/link";
import Logo from "./logo";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Menu } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

const MainNav = ({ items = [] }) => {
  return (
    <div className="w-full">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link href="/" className="shrink-0">
          <Logo />
        </Link>

        {/* Main Navigation */}
        <nav className="hidden items-center gap-7 lg:flex xl:gap-9">
          {items.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="text-base font-medium text-gray-900 transition-colors hover:text-blue-600"
            >
              {item.title}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">

          {/* Language Selector */}
          <button
            type="button"
            className="rounded-full border border-gray-300 px-3 py-2 text-sm font-medium text-gray-800 transition-colors hover:bg-gray-100"
          >
            አማ <span className="mx-1 text-gray-400">|</span> EN
          </button>

          {/* Get Started */}
          <Link
            href="/get-started"
            className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:scale-105 hover:shadow-md"
          >
            Get started
          </Link>

          {/* Login and Registration */}
          <div className="hidden items-center gap-3 lg:flex">

            <Link
              href="/login"
              className={cn(
                buttonVariants({ size: "sm" }),
                "px-4"
              )}
            >
              Login
            </Link>

            {/* Register Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger
                className={cn(
                  buttonVariants({
                    variant: "outline",
                    size: "sm",
                  })
                )}
              >
                Register
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem asChild>
                  <Link href="/register/student">
                    Student
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem asChild>
                  <Link href="/register/instructor">
                    Instructor
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* User Avatar Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger  className="flex cursor-pointer items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
              <Avatar>
                <AvatarImage
                  src="https://github.com/shadcn.png"
                  alt="User profile"
                />
                <AvatarFallback>WS</AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem asChild>
                <Link href="/account">My Profile</Link>
              </DropdownMenuItem>

              <DropdownMenuItem asChild>
                <Link href="/account/enrolled-courses">My Courses</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="">Testimonial & Certificates</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="">Logout</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

        </div>
      </div>
    </div>
  );
};

export default MainNav;
