import type { ExerciseResponse } from "../../types/Exercise";

export type ExerciseSort = "default" | "name-desc";

export function normalizeExerciseSearch(search: string) {
  return search.trim().toLowerCase();
}

export function hasActiveExerciseFilters(search: string) {
  return normalizeExerciseSearch(search).length > 0;
}

export function filterExercises(
  exercises: ExerciseResponse[],
  search: string,
) {
  const query = normalizeExerciseSearch(search);

  if (!query) {
    return exercises;
  }

  return exercises.filter((exercise) =>
    exercise.name.toLowerCase().includes(query),
  );
}

export function sortExercises(
  exercises: ExerciseResponse[],
  sort: ExerciseSort,
) {
  if (sort === "default") {
    return exercises;
  }

  return [...exercises].sort((firstExercise, secondExercise) =>
    secondExercise.name.localeCompare(firstExercise.name, "es", {
      sensitivity: "base",
    }),
  );
}
