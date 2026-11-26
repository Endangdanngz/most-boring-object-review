// One-star review of the most boring object, in a single line.
// The verdict is assembled from its three acts: the bend, the week of duty,
// and the long retirement in the drawer.

import { mkdirSync, writeFileSync } from "node:fs";

interface ReviewParts {
  verdict: string;
  career: string;
  epitaph: string;
}

const parts: ReviewParts = {
  verdict: "One star.",
  career:
    "The paperclip bent once, held my pages for a week, and has spent three years in a drawer",
  epitaph: "as a tiny metal stick that opens nothing.",
};

const line = [parts.verdict, parts.career, parts.epitaph].join(" ");

mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", line + "\n", "utf8");
console.log(line);
