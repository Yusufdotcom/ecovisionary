import Image from "next/image";

import type { TeamMember } from "@/data/team";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

type TeamMemberCardProps = {
  member: TeamMember;
  size?: "default" | "sm";
};

export function TeamMemberCard({
  member,
  size = "default",
}: TeamMemberCardProps) {
  const isSmall = size === "sm";

  return (
    <Card className="h-full" size={isSmall ? "sm" : "default"}>
      <div
        className={cn(
          "relative bg-muted",
          isSmall ? "aspect-square" : "aspect-[4/3]"
        )}
      >
        <Image
          src={member.photoSrc}
          alt={`Photo of ${member.firstName}`}
          fill
          sizes={
            isSmall
              ? "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
              : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          }
          className="object-cover"
        />
      </div>
      <CardHeader className={isSmall ? "gap-0.5" : undefined}>
        <CardTitle className={cn("font-heading", isSmall ? "text-base" : "text-xl")}>
          {member.firstName}
        </CardTitle>
        <CardDescription
          className={cn(
            "font-medium text-primary",
            isSmall && "line-clamp-2 text-xs"
          )}
        >
          {member.role}
        </CardDescription>
      </CardHeader>
      {!isSmall ? (
        <CardContent>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {member.bio}
          </p>
        </CardContent>
      ) : null}
    </Card>
  );
}
