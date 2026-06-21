import { useState } from "react";
import { Button } from "./ui/Button.tsx";
import { Logo } from "./ui/Logo.tsx";
import { NAV_LINKS } from "../data/content.ts";

export function NavBar() {
  const [open, setOpen] = useState(false);
  const [active] = useState("Home");

  return (
    <nav className="w-full border-b border-border bg-background">
      <div className="flex items-center justify-between px-6 py-4 md:px-16">
        <Logo />

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                aria-current={link.label === active ? "page" : undefined}
                className={`font-body text-sm font-medium transition-colors hover:text-primary ${
                  link.label === active
                    ? "text-primary"
                    : "text-muted-foreground"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <Button size="sm" href="#adopt">
            Adopt a Kitten
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-foreground lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Toggle navigation menu"
          onClick={() => setOpen((v) => !v)}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {open ? (
              <path d="M18 6 6 18M6 6l12 12" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          id="mobile-menu"
          className="border-t border-border px-6 py-4 lg:hidden"
        >
          <ul className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={link.label === active ? "page" : undefined}
                  className={`block font-body text-sm font-medium ${
                    link.label === active
                      ? "text-primary"
                      : "text-muted-foreground"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4">
            <Button size="sm" fullWidth href="#adopt">
              Adopt a Kitten
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
