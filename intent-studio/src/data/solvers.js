export const CHAINS = ["Ethereum","Base","Arbitrum","Optimism","Polygon","BSC"];

export const SOLVERS = [
  {
    id: "dex-basic",
    name: "DEX Solver",
    type: "swap",
    privacy: "transparent",
    supports: CHAINS,
    feeBps: 30,
    latencySec: 12
  },
  {
    id: "bridge-fast",
    name: "Fast Bridge",
    type: "bridge",
    privacy: "transparent",
    supports: ["Base","Arbitrum","Optimism","Polygon","Ethereum"],
    feeBps: 20,
    latencySec: 90
  },
  {
    id: "agg-intent",
    name: "Intent Aggregator",
    type: "orchestrator",
    privacy: "transparent",
    supports: CHAINS,
    feeBps: 12,
    latencySec: 30
  },
  {
    id: "shielded-swap",
    name: "Shielded Swap",
    type: "swap",
    privacy: "shielded",
    supports: ["Ethereum","Base","Polygon"],
    feeBps: 45,
    latencySec: 25
  },
  {
    id: "private-match",
    name: "Private Matching",
    type: "match",
    privacy: "private",
    supports: ["Ethereum","Base"],
    feeBps: 60,
    latencySec: 60
  }
];

export function scorePlan({ feeBps, latencySec, matchesPrivacy, preference }){
  let score = 100;
  score -= feeBps * 0.08;
  score -= Math.min(latencySec/10, 20);
  if(matchesPrivacy) score += 8;
  if(preference === "fast") score += Math.max(0, 18 - latencySec/8);
  if(preference === "cheap") score += Math.max(0, 18 - feeBps*0.1);
  if(preference === "balanced") score += 5;
  return Math.max(0, Math.round(score));
}
