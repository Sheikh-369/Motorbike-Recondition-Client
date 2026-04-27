// src/lib/bikes.ts
import { ALL_BIKES, Bike } from "@/src/constants/bikes";

export interface ExtendedBike extends Bike {
  gallery: string[];
  technicalSpecs: { label: string; value: string }[];
  conditionScores: { category: string; score: number }[];
}

export const getBikeById = (id: string | number): ExtendedBike | null => {
  const bike = ALL_BIKES.find((b) => b.id.toString() === id.toString());
  
  if (!bike) return null;

  return {
    ...bike,
    gallery: [
      bike.image,
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc", // Placeholder 2
      "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f", // Placeholder 3
    ],
    technicalSpecs: [
      { label: "Engine Type", value: bike.engine },
      { label: "Year", value: bike.year.toString() },
      { label: "Kerb Weight", value: bike.weight },
      { label: "Condition", value: bike.condition },
      { label: "Horsepower", value: "210 HP @ 13,000 rpm" },
      { label: "Top Speed", value: "186+ mph (Track Only)" },
    ],
    conditionScores: [
      { category: "Engine & Drivetrain", score: 99 },
      { category: "Frame & Body", score: 98 },
      { category: "Electronics", score: 97 },
    ]
  };
};