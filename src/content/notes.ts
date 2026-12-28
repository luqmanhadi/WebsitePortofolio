// Professional notes — practice principles grounded in the positioning given
// in the project brief (opinions, not claimed outcomes). Replace or extend
// with real notes from SKILL.md.

export interface Note {
  title: string;
  excerpt: string;
  tag: string;
}

export const notes: Note[] = [
  {
    title: "Requirements are a translation problem",
    excerpt:
      "Most troubled projects don't fail at delivery — they fail at translation. Between business intent and technical execution sits a language gap, and closing it is the actual job.",
    tag: "Business analysis",
  },
  {
    title: "Scope small, learn fast",
    excerpt:
      "A shipped 70% beats a perfect plan. Small scopes surface real feedback early — and feedback is the only reliable map.",
    tag: "Delivery",
  },
  {
    title: "AI is a product decision, not a feature request",
    excerpt:
      "AI earns its place in a product the same way anything else does: by solving a real problem better than the alternative. Start from the problem, not the model.",
    tag: "AI",
  },
];
