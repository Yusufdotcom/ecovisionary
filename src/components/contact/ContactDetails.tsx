import Link from "next/link";

import { socialLinks } from "@/components/layout/nav";
import { contactDetails } from "@/data/faq";

export function ContactDetails() {
  return (
    <aside className="space-y-8" aria-labelledby="contact-details-heading">
      <div className="space-y-3">
        <h2
          id="contact-details-heading"
          className="font-heading text-2xl font-semibold tracking-tight"
        >
          Reach us
        </h2>
        <p className="text-muted-foreground">{contactDetails.note}</p>
      </div>

      <dl className="space-y-5 text-sm">
        <div>
          <dt className="font-medium text-foreground">Email</dt>
          <dd className="mt-1">
            <a
              href={`mailto:${contactDetails.email}`}
              className="rounded-sm text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {contactDetails.email}
            </a>
          </dd>
        </div>
        <div>
          <dt className="font-medium text-foreground">Website</dt>
          <dd className="mt-1 text-muted-foreground">{contactDetails.domain}</dd>
        </div>
        <div>
          <dt className="font-medium text-foreground">Social</dt>
          <dd className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-sm text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {social.label}
              </a>
            ))}
          </dd>
        </div>
      </dl>

      <div className="space-y-3 border-t border-border pt-6">
        <p className="text-sm text-muted-foreground">
          Want to help in the garden or partner with us?
        </p>
        <Link
          href="/get-involved"
          className="inline-flex h-9 items-center justify-center rounded-md bg-accent px-2.5 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-accent/40"
        >
          Get involved
        </Link>
      </div>
    </aside>
  );
}
