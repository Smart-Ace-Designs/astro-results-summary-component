import type { SvgComponent } from "astro/types";

import Memory from "@/assets/icon-memory.svg";
import Reaction from "@/assets/icon-reaction.svg";
import Verbal from "@/assets/icon-verbal.svg";
import Visual from "@/assets/icon-visual.svg";

export interface Score {
  category: string;
  score: number;
  icon: SvgComponent;
  color: string;
}

const scores: Score[] = [
  {
    category: "Reaction",
    score: 80,
    icon: Reaction,
    color: "red",
  },
  {
    category: "Memory",
    score: 92,
    icon: Memory,
    color: "yellow",
  },
  {
    category: "Verbal",
    score: 61,
    icon: Verbal,
    color: "teal",
  },
  {
    category: "Visual",
    score: 72,
    icon: Visual,
    color: "blue",
  },
];

export default scores;
