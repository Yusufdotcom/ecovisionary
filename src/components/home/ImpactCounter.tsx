import { ImpactTreesCount } from "@/components/home/ImpactTreesCount";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { getImpactTreesCount } from "@/lib/orders";

export async function ImpactCounter() {
  let treesCount = 0;
  let loadError = false;

  try {
    treesCount = await getImpactTreesCount();
  } catch {
    loadError = true;
  }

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
            : "Every verified purchase and sponsorship adds to this growing total."}
        </p>
        <dl className="mt-10">
          <div className="text-center">
            <dt className="text-sm tracking-wide text-primary-foreground/90 uppercase">
              Trees planted &amp; sponsored
            </dt>
            <dd className="mt-2 font-heading text-5xl font-semibold tracking-tight sm:text-6xl">
              <ImpactTreesCount treesCount={treesCount} />
            </dd>
          </div>
        </dl>
      </Container>
    </Section>
  );
}
