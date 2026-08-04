import type { TeamMember } from "@/data/team";
import { TeamMemberCard } from "@/components/team/TeamMemberCard";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

type TeamGridProps = {
  members: TeamMember[];
};

export function TeamGrid({ members }: TeamGridProps) {
  return (
    <Section id="team" aria-labelledby="team-grid-heading" className="scroll-mt-24">
      <Container>
        <h2 id="team-grid-heading" className="sr-only">
          Team members
        </h2>
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((member) => (
            <li key={member.id}>
              <TeamMemberCard member={member} />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
