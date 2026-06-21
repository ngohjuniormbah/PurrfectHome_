import { Button } from "./ui/Button.tsx";
import { HERO_IMAGE, HERO_STATS } from "../data/content.ts";

export function HeroSection() {
  return (
    <section className="w-full bg-background px-6 py-14 md:px-16 md:py-20">
      <div className="flex flex-col items-center gap-12 lg:flex-row lg:justify-between lg:gap-16">
        <div className="flex w-full max-w-xl flex-1 flex-col gap-6">
          <div className="inline-flex w-fit items-center gap-2 rounded-xl bg-accent px-4 py-2 text-primary">
            <span aria-hidden="true" className="text-base">
              🐱
            </span>
            <span className="font-body text-sm font-medium text-primary">
              Over 200 kittens found homes
            </span>
          </div>

          <h1 className="font-headings text-4xl font-bold leading-tight text-foreground md:text-5xl">
            Find Your
            <br />
            <span className="text-primary">Purrfect</span> Companion
          </h1>

          <p className="font-body text-lg leading-relaxed text-muted-foreground">
            Give a loving kitten a forever home. Browse our adorable cats, meet
            them in person, and start your new family chapter today.
          </p>

          <div className="mt-2 flex flex-wrap items-center gap-4">
            <Button href="#adopt">Find Your Kitten</Button>
            <Button variant="dark" href="#services">
              Learn More
            </Button>
          </div>

          <dl className="flex flex-wrap items-center gap-8 border-t border-border pt-4">
            {HERO_STATS.map((stat, i) => (
              <div key={stat.label} className="flex items-center gap-8">
                {i > 0 && (
                  <div
                    aria-hidden="true"
                    className="hidden h-10 w-px bg-border sm:block"
                  />
                )}
                <div>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-headings text-2xl font-bold text-foreground">
                    {stat.value}
                  </dd>
                  <dd className="font-body text-sm text-muted-foreground">
                    {stat.label}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative flex w-full flex-1 justify-center lg:justify-end">
          <div className="aspect-[13/12] w-full max-w-[520px] overflow-hidden rounded-xl">
            <img
              src={HERO_IMAGE}
              alt="Adorable fluffy kittens playing together in a bright, cozy home"
              loading="eager"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-4 left-0 flex items-center gap-3 rounded-xl border border-border bg-white px-5 py-4 shadow-sm sm:-left-4">
            <div
              aria-hidden="true"
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-lg"
            >
              🏠
            </div>
            <div>
              <p className="font-headings text-base font-bold text-foreground">
                New Home!
              </p>
              <p className="font-body text-sm text-muted-foreground">
                Luna found a family
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
