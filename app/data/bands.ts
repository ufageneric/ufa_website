export const bands = [
  { id: "very-low", label: "Below 70", name: "Very low", color: "#FAFAF8", max: 0.7 },
  { id: "low", label: "70–89", name: "Low", color: "#F5E9CC", max: 0.9 },
  { id: "baseline", label: "90–109", name: "Near baseline", color: "#E5CB91", max: 1.1 },
  { id: "elevated", label: "110–129", name: "Elevated", color: "#C8A05A", max: 1.3 },
  { id: "high", label: "130–149", name: "High", color: "#997035", max: 1.5 },
  { id: "very-high", label: "150+", name: "Very high", color: "#60421F", max: Infinity },
] as const;

export function bandFor(score: number) {
  return bands.find((band) => score < band.max) ?? bands[bands.length - 1];
}
