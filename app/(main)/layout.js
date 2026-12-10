
import React from "react";
import MainNav from "@/components/main-nav";
import SiteFooter from "@/components/site-footer";

const navItems = [
  { title: "Services", href: "/services" },
  { title: "Solutions", href: "/solutions" },
  { title: "Research", href: "/research" },
  { title: "Training", href: "/training" },
  { title: "About", href: "/about" },
  { title: "Contact", href: "/contact" },
  { title: "Blog", href: "/blog" },
];

const MainLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen flex-col">

      {/* Header / Navigation */}
      <header className="fixed left-0 right-0 top-0 z-40 border-b border-gray-200 bg-white">
        <MainNav items={navItems} />
      </header>

      {/* Main Content */}
      <main className="flex-1 pt-20 flex flex-col">
        {children}
      </main>

      {/* Footer */}
      <SiteFooter />

    </div>
  );
};

export default MainLayout;
