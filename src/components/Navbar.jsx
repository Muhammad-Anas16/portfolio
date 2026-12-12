import { useState } from "react";
import { ArrowUpRight, Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const Navbar = () => {
  const [activeLink, setActiveLink] = useState("Home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Contact", href: "#contact" },
  ];

  const handleNavigation = (name) => {
    setActiveLink(name);
    setIsMenuOpen(false);
  };

  const linkClasses = (name) =>
    `rounded-full px-4 py-2 text-sm font-medium transition-all duration-200
    ${
      activeLink === name
        ? "bg-primary/10 text-primary"
        : "text-muted-foreground hover:bg-muted hover:text-foreground"
    }`;

  const handleCTA = () => {
    setActiveLink("Contact");
    setIsMenuOpen(false);
    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full border-b border-border/50 bg-background/85 shadow-sm backdrop-blur-xl">
      <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <a
          href="#home"
          onClick={() => handleNavigation("Home")}
          className="shrink-0 text-2xl font-bold tracking-tight text-foreground"
        >
          Anas<span className="text-primary">.</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-2 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => handleNavigation(link.name)}
              aria-current={activeLink === link.name ? "page" : undefined}
              className={linkClasses(link.name)}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Button onClick={handleCTA} className="group rounded-full px-5">
            Let's Talk
            <ArrowUpRight className="ml-1 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Button>
        </div>

        {/* Mobile Navigation */}
        <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
          <SheetTrigger
            aria-label="Toggle navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary md:hidden"
          >
            <Menu className="h-6 w-6" />
          </SheetTrigger>

          <SheetContent
            side="right"
            className="w-[85%] max-w-sm border-border/50"
          >
            <SheetHeader>
              <SheetTitle className="text-left text-2xl font-bold">
                Anas<span className="text-primary">.</span>
              </SheetTitle>
            </SheetHeader>

            {/* Mobile Links */}
            <div className="mt-8 flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => handleNavigation(link.name)}
                  aria-current={activeLink === link.name ? "page" : undefined}
                  className={`w-full ${linkClasses(link.name)}`}
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Mobile CTA */}
            <Button
              onClick={handleCTA}
              className="group mt-8 h-12 w-full rounded-xl text-base"
            >
              Let's Talk
              <ArrowUpRight className="ml-2 h-5 w-5 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Button>

            {/* Footer */}
            <p className="absolute bottom-8 left-0 w-full text-center text-xs text-muted-foreground">
              © {new Date().getFullYear()} Anas. All rights reserved.
            </p>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
};

export default Navbar;
