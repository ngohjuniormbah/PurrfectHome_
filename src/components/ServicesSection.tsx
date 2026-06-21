import { Icon } from "./ui/Icon.tsx";
import { SERVICES } from "../data/content.ts";

export function ServicesSection() {
  return (
    <section
      id="services"
      className="w-full scroll-mt-20 bg-background px-6 py-14 md:px-16 md:py-20"
    >
      <div className="mb-12 text-center md:mb-14">
        <p className="mb-2 font-body text-sm font-medium text-primary">
          What we offer
        </p>
        <h2 className="font-headings text-4xl font-bold text-foreground">
          Our Services
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((service) => (
          <article
            key={service.title}
            className="flex flex-col gap-4 rounded-xl bg-muted p-6"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Icon name={service.icon} size={22} />
            </div>
            <h3 className="font-headings text-lg font-bold text-foreground">
              {service.title}
            </h3>
            <p className="font-body text-sm leading-relaxed text-muted-foreground">
              {service.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
