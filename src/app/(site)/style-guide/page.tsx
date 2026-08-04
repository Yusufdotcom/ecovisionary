import type { Metadata } from "next";
import Image from "next/image";

import { BrandLockup } from "@/components/layout/BrandLockup";
import { MotionExamples } from "@/components/style-guide/MotionExamples";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Style guide",
  robots: { index: false, follow: false },
};

const brandSwatches = [
  { name: "primary", hex: "#3E6606", className: "bg-primary" },
  { name: "primary-dark", hex: "#2A4604", className: "bg-primary-dark" },
  { name: "secondary", hex: "#6B4423", className: "bg-secondary" },
  { name: "accent", hex: "#D9A441", className: "bg-accent" },
  {
    name: "background",
    hex: "#F4F6EE",
    className: "bg-background border border-border",
  },
  { name: "text", hex: "#1F2E0D", className: "bg-text" },
] as const;

const buttonVariants = [
  "default",
  "secondary",
  "outline",
  "ghost",
  "destructive",
  "link",
] as const;

export default function StyleGuidePage() {
  return (
    <main>
      <Section spacing="sm" className="border-b border-border">
        <Container className="max-w-5xl space-y-3">
          <p className="text-sm font-medium tracking-wide text-primary uppercase">
            EcoVisionary
          </p>
          <h1 className="font-heading text-5xl font-semibold tracking-tight">
            Style guide
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            Brand palette, type, buttons, layout primitives, and motion
            previews.
          </p>
        </Container>
      </Section>

      <Section aria-labelledby="logo-heading">
        <Container className="max-w-5xl space-y-6">
          <h2 id="logo-heading" className="font-heading text-3xl font-medium">
            Logo
          </h2>
          <p className="max-w-2xl text-muted-foreground">
            Icon-only marks from <code className="text-sm">/icon.svg</code> and{" "}
            <code className="text-sm">/icon-light.svg</code>, with the site name
            and tagline as HTML text.
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Header (icon.svg)</CardTitle>
                <CardDescription>Dark mark on light UI</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap items-center gap-6">
                <Image
                  src="/icon.svg"
                  alt="EcoVisionary icon"
                  width={64}
                  height={64}
                  className="size-16 object-contain"
                  unoptimized
                />
                <BrandLockup variant="light" />
              </CardContent>
            </Card>
            <Card className="bg-forest-900 text-forest-50">
              <CardHeader>
                <CardTitle className="text-white">Footer (icon-light.svg)</CardTitle>
                <CardDescription className="text-forest-200">
                  Light mark on dark UI
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap items-center gap-6">
                <Image
                  src="/icon-light.svg"
                  alt="EcoVisionary icon light"
                  width={64}
                  height={64}
                  className="size-16 object-contain"
                  unoptimized
                />
                <BrandLockup variant="dark" />
              </CardContent>
            </Card>
          </div>
        </Container>
      </Section>

      <Section aria-labelledby="colors-heading">
        <Container className="max-w-5xl space-y-6">
          <h2 id="colors-heading" className="font-heading text-3xl font-medium">
            Color palette
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {brandSwatches.map((swatch) => (
              <div key={swatch.name} className="space-y-2">
                <div
                  className={`h-16 w-full rounded-md ${swatch.className}`}
                  aria-hidden
                />
                <p className="text-xs font-medium">{swatch.name}</p>
                <p className="font-mono text-xs text-muted-foreground">
                  {swatch.hex}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section aria-labelledby="buttons-heading" className="bg-muted/40">
        <Container className="max-w-5xl space-y-6">
          <h2 id="buttons-heading" className="font-heading text-3xl font-medium">
            Button variants
          </h2>
          <Card>
            <CardContent className="flex flex-wrap items-center gap-3">
              {buttonVariants.map((variant) => (
                <Button key={variant} variant={variant}>
                  {variant === "default" ? "primary" : variant}
                </Button>
              ))}
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                accent CTA
              </Button>
            </CardContent>
          </Card>
        </Container>
      </Section>

      <Section aria-labelledby="motion-heading">
        <Container className="max-w-5xl space-y-6">
          <h2 id="motion-heading" className="font-heading text-3xl font-medium">
            Motion
          </h2>
          <p className="max-w-2xl text-muted-foreground">
            Live previews of count-up and hover lift. Respects
            prefers-reduced-motion.
          </p>
          <MotionExamples />
        </Container>
      </Section>

      <Section aria-labelledby="primitives-heading" className="bg-muted/40">
        <Container className="max-w-5xl space-y-6">
          <h2
            id="primitives-heading"
            className="font-heading text-3xl font-medium"
          >
            Layout primitives
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Container</CardTitle>
                <CardDescription>
                  Centers content with max-width and gutter padding.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Section</CardTitle>
                <CardDescription>
                  Vertical rhythm wrapper with spacing variants.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Card</CardTitle>
                <CardDescription>
                  Content surface for grouped UI blocks.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </Container>
      </Section>
    </main>
  );
}
