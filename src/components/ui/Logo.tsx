export function Logo() {
  return (
    <a href="#" className="flex items-center gap-2" aria-label="PurrfectHome home">
      <span
        aria-hidden="true"
        className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-base font-bold text-primary-foreground font-headings"
      >
        P
      </span>
      <span className="font-headings text-xl font-bold text-foreground">
        PurrfectHome
      </span>
    </a>
  );
}
