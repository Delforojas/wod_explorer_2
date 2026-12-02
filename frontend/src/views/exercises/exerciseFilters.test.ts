import { describe, expect, it } from "vitest";

import type { ExerciseResponse } from "../../types/Exercise";
import {
  filterExercises,
  hasActiveExerciseFilters,
  normalizeExerciseSearch,
  sortExercises,
} from "./exerciseFilters";

const exercises: ExerciseResponse[] = [
  {
    id: 1,
    name: "Sentadilla",
    category: "GYMNASTICS",
    measurementType: "REPS",
    active: true,
  },
  {
    id: 2,
    name: "Press de banca",
    category: "WEIGHTLIFTING",
    measurementType: "REPS",
    active: true,
  },
  {
    id: 3,
    name: "arrastre de trineo",
    category: "STRONGMAN",
    measurementType: "DISTANCE",
    active: true,
  },
];

describe("exercise filters", () => {
  it("normalizes whitespace and letter casing", () => {
    expect(normalizeExerciseSearch("  SENTADILLA  ")).toBe("sentadilla");
  });

  it("only reports a filter when the normalized search is non-empty", () => {
    expect(hasActiveExerciseFilters("   ")).toBe(false);
    expect(hasActiveExerciseFilters("sentadilla")).toBe(true);
  });

  it("returns every exercise when the search is empty", () => {
    expect(filterExercises(exercises, "")).toEqual(exercises);
    expect(filterExercises(exercises, "   ")).toEqual(exercises);
  });

  it("filters exercises by name without case sensitivity", () => {
    expect(filterExercises(exercises, " PRESS ")).toEqual([exercises[1]]);
  });

  it("sorts exercises by name from Z to A without changing the input array", () => {
    const sortedExercises = sortExercises(exercises, "name-desc");

    expect(sortedExercises.map((exercise) => exercise.name)).toEqual([
      "Sentadilla",
      "Press de banca",
      "arrastre de trineo",
    ]);
    expect(exercises.map((exercise) => exercise.name)).toEqual([
      "Sentadilla",
      "Press de banca",
      "arrastre de trineo",
    ]);
  });

  it("preserves the supplied order for the default sort", () => {
    expect(sortExercises(exercises, "default")).toBe(exercises);
  });
});
