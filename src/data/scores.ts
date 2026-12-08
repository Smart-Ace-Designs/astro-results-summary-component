import type { SvgComponent } from "astro/types";

import Memory from "@/assets/icon-memory.svg";
import Reaction from "@/assets/icon-reaction.svg";
import Verbal from "@/assets/icon-verbal.svg";
import Visual from "@/assets/icon-visual.svg";

export interface Score {
  category: string;
  score: number;
  icon: SvgComponent;
}

const scores: Score[] = [
  {
    category: "Reaction",
    score: 80,
    icon: Reaction,
  },
  {
    category: "Memory",
    score: 92,
    icon: Memory,
  },
  {
    category: "Verbal",
    score: 61,
    icon: Verbal,
  },
  {
    category: "Visual",
    score: 72,
    icon: Visual,
  },
];

export default scores;
