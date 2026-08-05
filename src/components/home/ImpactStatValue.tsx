"use client";

import { CountUp } from "@/components/motion/CountUp";

type ImpactStatValueProps = {
  value: number;
};

export function ImpactStatValue({ value }: ImpactStatValueProps) {
  return <CountUp to={value} />;
}
