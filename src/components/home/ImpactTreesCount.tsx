"use client";

import { CountUp } from "@/components/motion/CountUp";

type ImpactTreesCountProps = {
  treesCount: number;
};

export function ImpactTreesCount({ treesCount }: ImpactTreesCountProps) {
  return <CountUp to={treesCount} />;
}
