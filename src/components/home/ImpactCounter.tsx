import { ImpactStatValue } from "@/components/home/ImpactStatValue";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { getImpactStats } from "@/lib/orders";

export async function ImpactCounter() {
  let stats = { treesPlanted: 0, plantsGrowing: 0, sponsors: 0 };
  let loadError = false;

  try {
    stats = await getImpactStats();
  } catch {
    loadError = true;
  }

  const items = [
    { label: "Trees planted", value: stats.treesPlanted },
    { label: "Plants growing", value: stats.plantsGrowing },
    { label: "Active sponsors", value: stats.sponsors },
  ] as const;

  return (
    <Section
      aria-labelledby="impact-heading"
      className="bg-primary text-primary-foreground"
      spacing="sm"
    >
      <Container>
        <h2
          id="impact-heading"
          className="text-center font-heading text-2xl font-semibold tracking-tight sm:text-3xl"
        >
          Our impact so far
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-center text-sm text-primary-foreground/90">
          {loadError
            ? "Live totals will appear here once the impact counter is available."
            : "Totals include the garden’s work before this site launched — and grow with every verified order."}
        </p>
        <dl className="mt-10 grid gap-8 sm:grid-cols-3">
          {items.map((item) => (
            <div key={item.label} className="min-w-0 text-center">
              <dt className="text-sm tracking-wide text-primary-foreground/90 uppercase">
                {item.label}
              </dt>
              <dd className="mt-2 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
                <ImpactStatValue value={item.value} />
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </Section>
  );
}
