import Link from "next/link";

import { TeamMemberCard } from "@/components/team/TeamMemberCard";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { cn } from "@/lib/utils";
import { getTeamMembers } from "@/sanity/lib/team";

export async function TeamShowcase() {
  const members = await getTeamMembers();

  return (
    <Section aria-labelledby="home-team-heading">
      <Container>
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="text-sm font-medium tracking-wide text-primary uppercase">
              Our team
            </p>
            <h2
              id="home-team-heading"
              className="mt-2 font-heading text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              Meet the growers
            </h2>
            <p className="mt-3 text-muted-foreground">
              A quick look at the people leading EcoVisionary.
            </p>
          </div>
          <Link
            href="/team"
            className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
          >
            View full team
          </Link>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {members.map((member) => (
            <li key={member.id} className="min-w-0">
              <TeamMemberCard member={member} size="sm" />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
