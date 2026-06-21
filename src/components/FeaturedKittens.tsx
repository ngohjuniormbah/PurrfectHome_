import { Button } from "./ui/Button.tsx";
import { Icon } from "./ui/Icon.tsx";
import { KITTENS, type Kitten } from "../data/content.ts";

function KittenCard({ kitten }: { kitten: Kitten }) {
  return (
    <article className="overflow-hidden rounded-xl border border-border bg-background">
      <div className="h-52 overflow-hidden">
        <img
          src={kitten.image}
          alt={kitten.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="p-5">
        <div className="mb-1 flex items-center justify-between">
          <h3 className="font-headings text-xl font-bold text-foreground">
            {kitten.name}
          </h3>
          <span className="rounded-xl bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
            {kitten.gender}
          </span>
        </div>
        <p className="mb-1 font-body text-sm text-muted-foreground">
          {kitten.breed}
        </p>
        <p className="mb-5 font-body text-sm text-muted-foreground">
          {kitten.age}
        </p>
        <Button
          variant="dark"
          size="sm"
          fullWidth
          href="#adopt"
          aria-label={`Adopt ${kitten.name}`}
        >
          Adopt Me
        </Button>
      </div>
    </article>
  );
}

export function FeaturedKittens() {
  return (
    <section
      id="adopt"
      className="w-full scroll-mt-20 bg-muted px-6 py-14 md:px-16 md:py-20"
    >
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between md:mb-12">
        <div>
          <p className="mb-2 font-body text-sm font-medium text-primary">
            Ready for a home
          </p>
          <h2 className="font-headings text-4xl font-bold text-foreground">
            Meet Our Kittens
          </h2>
        </div>
        <a
          href="#gallery"
          className="flex items-center gap-1 font-body text-sm font-medium text-primary hover:underline"
        >
          View all kittens
          <Icon name="arrow-right" size={14} />
        </a>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {KITTENS.map((kitten) => (
          <KittenCard key={kitten.name} kitten={kitten} />
        ))}
      </div>
    </section>
  );
}
