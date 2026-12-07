/**
 * How clients work with us. We don't publish prices: every engagement is scoped to the
 * outcome and priced after a discovery conversation.
 */
export interface Engagement {
  name: string;
  /** Short descriptor shown as a label. */
  duration: string;
  summary: string;
  outcomes: string[];
}

export const engagements: Engagement[] = [
  {
    name: "Managed",
    duration: "Done for you",
    summary: "You set the outcome. We design, build, deploy and run the AI systems that deliver it, and report against the metrics you care about. Your team gets the result without having to run the software.",
    outcomes: ["Outcome-based scope", "Delivery & operations", "Monthly impact reporting"],
  },
  {
    name: "Embedded",
    duration: "Co-build",
    summary: "Our engineers sit with yours, from the first evaluation to production, and leave your team stronger than we found it.",
    outcomes: ["Joint roadmap & evals", "Shipped production system", "Knowledge transfer"],
  },
  {
    name: "Partner",
    duration: "Ongoing",
    summary: "A senior AI, product and growth team on call, improving what's live and building what's next, quarter after quarter.",
    outcomes: ["Continuous improvement", "Quarterly roadmap", "Priority capacity"],
  },
];
