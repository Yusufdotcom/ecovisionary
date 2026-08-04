"use client";

import { motion, useReducedMotion } from "framer-motion";

import { CountUp } from "@/components/motion/CountUp";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { easeOut, revealTransition } from "@/lib/motion";

export function MotionExamples() {
  const reduced = useReducedMotion();

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Count-up</CardTitle>
          <CardDescription>
            Numbers animate from 0 when scrolled into view (once).
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="font-heading text-5xl font-semibold tracking-tight text-primary">
            <CountUp to={1240} />
          </p>
          <p className="mt-2 text-sm text-muted-foreground">Trees planted</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Hover lift</CardTitle>
          <CardDescription>
            Subtle scale on hover/tap. Off when prefers-reduced-motion is on.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <motion.div
            className="inline-block"
            whileHover={reduced ? undefined : { scale: 1.03 }}
            whileTap={reduced ? undefined : { scale: 0.98 }}
            transition={{ duration: 0.25, ease: easeOut }}
          >
            <Button size="lg" className="shadow-xs">
              Hover me
            </Button>
          </motion.div>
          <motion.div
            className="mt-4 rounded-xl border border-border bg-card p-4 shadow-xs"
            whileHover={
              reduced
                ? undefined
                : {
                    y: -4,
                    boxShadow: "0 10px 24px rgb(31 46 13 / 12%)",
                    transition: revealTransition,
                  }
            }
          >
            <p className="text-sm text-muted-foreground">
              Card hover lifts with transform only — no layout shift.
            </p>
          </motion.div>
        </CardContent>
      </Card>
    </div>
  );
}
