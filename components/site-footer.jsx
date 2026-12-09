import image from "next/image";
import React from "react";
import Link from "next/link";
import Logo from "./logo";
const SiteFooter = () => {
  return (
    <footer className="w-full bg-[#0D1F40] text-slate-300">
      <div className="mx-auto max-w-7xl px-6 py-12 md:px-10">
        {/* Footer Main Content */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {/* Brand Section */}
          <div className="space-y-6">
            {/* Logo */}
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="bg-gradient-to-r from-[#0EA5E9] via-[#3B82F6] to-[#9333EA] bg-clip-text text-6xl font-black leading-none tracking-tighter text-transparent">
                <Logo />
              </span>

              <span className="h-14 w-px bg-slate-400/60" />

              <span className="flex flex-col">
                <span className="text-3xl font-extrabold leading-tight text-white">
                  Wako
                </span>
                <span className="text-sm font-medium text-slate-200">
                  Software Solutions
                </span>
              </span>
            </Link>

            {/* Tagline */}
            <div className="space-y-2">
              <p className="text-sm italic tracking-wide text-slate-300">
                Transforming Ideas into Digital Solutions.
              </p>

              <p className="text-sm text-slate-300">
                የፈጠራ ሐሳቦችን ወደ ዲጂታል መፍትሄዎች።
              </p>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-5 text-base font-semibold text-white">
              Services
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/services/software-development"
                  className="transition-colors hover:text-white"
                >
                  Software development
                </Link>
              </li>
              <li>
                <Link
                  href="/services/web-design"
                  className="transition-colors hover:text-white"
                >
                  Web design
                </Link>
              </li>
              <li>
                <Link
                  href="/services/it-consulting"
                  className="transition-colors hover:text-white"
                >
                  IT consulting
                </Link>
              </li>
              <li>
                <Link
                  href="/services/research"
                  className="transition-colors hover:text-white"
                >
                  Research and consultancy
                </Link>
              </li>
              <li>
                <Link
                  href="/services/training"
                  className="transition-colors hover:text-white"
                >
                  IT training
                </Link>
              </li>
              <li>
                <Link
                  href="/services/data-science"
                  className="transition-colors hover:text-white"
                >
                  AI and data science
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-5 text-base font-semibold text-white">Company</h3>

            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-white"
                >
                  About us
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="transition-colors hover:text-white"
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/careers"
                  className="transition-colors hover:text-white"
                >
                  Careers
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-white"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-base font-semibold text-white">Contact</h3>

            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="tel:+251XXXXXXXXX"
                  className="transition-colors hover:text-white"
                >
                  Phone: +251 ...
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@wakosoftware.com"
                  className="transition-colors hover:text-white"
                >
                  Email
                </a>
              </li>
              <li>
                <a
                  href="https://www.wakosoftware.com"
                  className="transition-colors hover:text-white"
                >
                  Website
                </a>
              </li>
              <li className="leading-relaxed">Address: City, Ethiopia</li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-14 border-t border-slate-700/70 pt-5">
          <p className="text-sm text-slate-400">
            © 2026 Wako Software Solutions. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
