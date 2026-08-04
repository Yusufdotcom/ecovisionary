import { teamMembers as fallbackTeamMembers, type TeamMember } from "@/data/team";
import { client } from "@/sanity/lib/client";
import { urlForImage } from "@/sanity/lib/image";
import { teamMembersQuery } from "@/sanity/lib/queries";
import { isSanityConfigured } from "@/sanity/env";

type SanityTeamMember = {
  _id: string;
  firstName: string | null;
  role: string | null;
  bio: string | null;
  photo: {
    asset?: { _ref?: string };
    alt?: string | null;
  } | null;
  order?: number | null;
};

function mapTeamMember(doc: SanityTeamMember): TeamMember | null {
  if (!doc.firstName || !doc.role || !doc.bio) return null;

  const photoSrc =
    doc.photo?.asset != null
      ? urlForImage(doc.photo).width(800).height(800).fit("crop").url()
      : "/images/team/placeholder.svg";

  return {
    id: doc._id,
    firstName: doc.firstName,
    role: doc.role,
    bio: doc.bio,
    photoSrc,
  };
}

/** Fetch team members from Sanity; fall back to local data if empty or unavailable. */
export async function getTeamMembers(): Promise<TeamMember[]> {
  if (!isSanityConfigured) {
    return fallbackTeamMembers;
  }

  try {
    const docs = await client.fetch<SanityTeamMember[]>(teamMembersQuery);
    const members = docs
      .map(mapTeamMember)
      .filter((member): member is TeamMember => member !== null);

    return members.length > 0 ? members : fallbackTeamMembers;
  } catch {
    return fallbackTeamMembers;
  }
}
