export const bands = [
  { id: "very-low", label: "Below 70", name: "Very low", color: "#FFFDF5", max: 0.7 },
  { id: "low", label: "70–89", name: "Low", color: "#FEF3C7", max: 0.9 },
  { id: "baseline", label: "90–109", name: "Near baseline", color: "#FCD34D", max: 1.1 },
  { id: "elevated", label: "110–129", name: "Elevated", color: "#F59E0B", max: 1.3 },
  { id: "high", label: "130–149", name: "High", color: "#D97706", max: 1.5 },
  { id: "very-high", label: "150+", name: "Very high", color: "#9A3412", max: Infinity },
] as const;

export function bandFor(score: number) {
  return bands.find((band) => score < band.max) ?? bands[bands.length - 1];
}
