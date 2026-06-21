import { Button } from "./ui/Button.tsx";

export function CTABanner() {
  return (
    <section className="w-full bg-primary px-6 py-14 md:px-16 md:py-16">
      <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="mb-3 font-headings text-4xl font-bold text-primary-foreground">
            Ready to find your new best friend?
          </h2>
          <p className="font-body text-lg text-primary-foreground opacity-80">
            Browse available kittens and start the adoption process today.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Button variant="white" href="#adopt">
            Start Adopting
          </Button>
          <Button variant="outline" href="#contact">
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  );
}
