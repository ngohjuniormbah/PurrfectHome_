import { Logo } from "./ui/Logo.tsx";
import { FOOTER_COLUMNS } from "../data/content.ts";

export function Footer() {
  return (
    <footer
      id="contact"
      className="w-full scroll-mt-20 border-t border-border bg-background px-6 py-14 md:px-16"
    >
      <div className="mb-12 flex flex-col gap-10 md:flex-row md:gap-16">
        <div className="max-w-xs flex-1">
          <div className="mb-4">
            <Logo />
          </div>
          <p className="font-body text-sm leading-relaxed text-muted-foreground">
            Connecting loving families with adorable kittens since 2019. Every
            kitten deserves a forever home.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {FOOTER_COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className="mb-4 font-headings text-sm font-bold text-foreground">
                {column.title}
              </p>
              <ul className="flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-body text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-body text-sm text-muted-foreground">
          © 2024 PurrfectHome. All rights reserved.
        </p>
        <div className="flex gap-6">
          <a
            href="#"
            className="font-body text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            Privacy Policy
          </a>
          <a
            href="#"
            className="font-body text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}
