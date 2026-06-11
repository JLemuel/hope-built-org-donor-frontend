import { Button } from "@/components/ui/button.tsx";

export function CtaSection({
  title,
  buttonLabel,
}: {
  title: string;
  buttonLabel: string;
}) {
  return (
    <section className="bg-forest text-forest-foreground">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-7 px-4 py-20 text-center sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
        <Button size="lg" className="rounded-full px-7 font-semibold text-foreground shadow-none">
          {buttonLabel}
        </Button>
      </div>
    </section>
  );
}
