// @vitest-environment jsdom
import { act } from "react";
import { cleanup, renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { ExerciseResultResponse } from "../../types/ExerciseResult";
import type { WodResultResponse } from "../../types/WodResult";

const api = vi.hoisted(() => ({
  getWodResults: vi.fn(),
  getExerciseResults: vi.fn(),
  deleteWodResult: vi.fn(),
  deleteExerciseResult: vi.fn(),
  getExercisePersonalBests: vi.fn(),
  getPersonalBests: vi.fn(),
}));

vi.mock("../../api/wodsResultsApi", () => ({
  getWodResults: api.getWodResults,
  deleteWodResult: api.deleteWodResult,
  getPersonalBests: api.getPersonalBests,
}));

vi.mock("../../api/exerciseResultsApi", () => ({
  getExerciseResults: api.getExerciseResults,
  deleteExerciseResult: api.deleteExerciseResult,
  getExercisePersonalBests: api.getExercisePersonalBests,
}));

import { useHistory } from "./useHistory";

function createWodResult(
  id: number,
  values: Partial<WodResultResponse> = {},
): WodResultResponse {
  return {
    id,
    wodId: 20,
    wodName: "Fran",
    origin: "GENERIC",
    wodVersionId: 30,
    type: "FOR_TIME",
    performedAt: "2026-01-10T10:00:00",
    completed: true,
    timeSeconds: 120,
    progressRounds: null,
    progressItemId: null,
    progressReps: null,
    progressDistanceM: null,
    progressDurationSeconds: null,
    amrapRounds: null,
    amrapExtraReps: null,
    createdAt: "2026-01-10T10:00:00",
    ...values,
  };
}

function createExerciseResult(
  id: number,
  values: Partial<ExerciseResultResponse> = {},
): ExerciseResultResponse {
  return {
    id,
    exerciseId: 10,
    exerciseName: "Back Squat",
    measurementType: "REPS",
    reps: 5,
    weightKg: null,
    distanceM: null,
    durationSeconds: null,
    performedAt: "2026-01-10T10:00:00",
    createdAt: null,
    ...values,
  };
}

function deferred<T>() {
  let resolve!: (value: T) => void;
  let reject!: (reason?: unknown) => void;

  const promise = new Promise<T>((resolvePromise, rejectPromise) => {
    resolve = resolvePromise;
    reject = rejectPromise;
  });

  return { promise, resolve, reject };
}

beforeEach(() => {
  api.getWodResults.mockReset();
  api.getExerciseResults.mockReset();
  api.deleteWodResult.mockReset();
  api.deleteExerciseResult.mockReset();
  api.getExercisePersonalBests.mockReset();
  api.getPersonalBests.mockReset();
  api.getExercisePersonalBests.mockResolvedValue([]);
  api.getPersonalBests.mockResolvedValue([]);

  api.getWodResults.mockResolvedValue([]);
  api.getExerciseResults.mockResolvedValue([]);
});

afterEach(() => {
  cleanup();
});

describe("useHistory initial load", () => {
  it("loads both resources and orders the history by date", async () => {
    api.getWodResults.mockResolvedValue([createWodResult(1)]);
    api.getExerciseResults.mockResolvedValue([
      createExerciseResult(2, { performedAt: "2026-01-11T10:00:00" }),
    ]);

    const { result } = renderHook(() => useHistory());

    expect(result.current.wodLoading).toBe(true);
    expect(result.current.exerciseLoading).toBe(true);

    await waitFor(() => {
      expect(result.current.wodLoading).toBe(false);
      expect(result.current.exerciseLoading).toBe(false);
    });

    expect(
      result.current.entries.map((entry) => `${entry.kind}-${entry.result.id}`),
    ).toEqual(["EXERCISE-2", "WOD-1"]);
    expect(result.current.wodError).toBeNull();
    expect(result.current.exerciseError).toBeNull();
  });

  it("reports independent errors when both resources fail", async () => {
    api.getWodResults.mockRejectedValue(new Error("wods down"));
    api.getExerciseResults.mockRejectedValue("boom");

    const { result } = renderHook(() => useHistory());

    await waitFor(() => {
      expect(result.current.wodLoading).toBe(false);
      expect(result.current.exerciseLoading).toBe(false);
    });

    expect(result.current.wodError).toBe("wods down");
    expect(result.current.exerciseError).toBe("No se pudo cargar el historial");
    expect(result.current.entries).toEqual([]);
  });

  it("keeps the successful resource when the other fails", async () => {
    api.getWodResults.mockRejectedValue(new Error("wods down"));
    api.getExerciseResults.mockResolvedValue([createExerciseResult(2)]);

    const { result } = renderHook(() => useHistory());

    await waitFor(() => {
      expect(result.current.wodLoading).toBe(false);
      expect(result.current.exerciseLoading).toBe(false);
    });

    expect(result.current.wodError).toBe("wods down");
    expect(result.current.exerciseError).toBeNull();
    expect(result.current.entries.map((entry) => entry.kind)).toEqual([
      "EXERCISE",
    ]);
  });
});

describe("useHistory retries", () => {
  it("recovers the WOD history after a failed request", async () => {
    api.getWodResults
      .mockRejectedValueOnce(new Error("wods down"))
      .mockResolvedValueOnce([createWodResult(1)]);

    const { result } = renderHook(() => useHistory());

    await waitFor(() => {
      expect(result.current.wodError).toBe("wods down");
    });

    act(() => {
      result.current.onRetryWods();
    });

    expect(result.current.wodLoading).toBe(true);

    await waitFor(() => {
      expect(result.current.wodLoading).toBe(false);
    });

    expect(result.current.wodError).toBeNull();
    expect(result.current.entries.map((entry) => entry.result.id)).toContain(1);
  });

  it("keeps the WOD error when the retry also fails", async () => {
    api.getWodResults
      .mockRejectedValueOnce(new Error("wods down"))
      .mockRejectedValueOnce(new Error("still down"));

    const { result } = renderHook(() => useHistory());

    await waitFor(() => {
      expect(result.current.wodError).toBe("wods down");
    });

    act(() => {
      result.current.onRetryWods();
    });

    await waitFor(() => {
      expect(result.current.wodLoading).toBe(false);
    });

    expect(result.current.wodError).toBe("still down");
    expect(result.current.entries).toEqual([]);
  });

  it("recovers the exercise history after a failed request", async () => {
    api.getExerciseResults
      .mockRejectedValueOnce(new Error("exercises down"))
      .mockResolvedValueOnce([createExerciseResult(2)]);

    const { result } = renderHook(() => useHistory());

    await waitFor(() => {
      expect(result.current.exerciseError).toBe("exercises down");
    });

    act(() => {
      result.current.onRetryExercises();
    });

    expect(result.current.exerciseLoading).toBe(true);

    await waitFor(() => {
      expect(result.current.exerciseLoading).toBe(false);
    });

    expect(result.current.exerciseError).toBeNull();
    expect(result.current.entries.map((entry) => entry.result.id)).toEqual([2]);
  });
});

describe("useHistory filters", () => {
  it("applies date filters as full-day API ranges", async () => {
    const { result } = renderHook(() => useHistory());

    await waitFor(() => {
      expect(result.current.wodLoading).toBe(false);
      expect(result.current.exerciseLoading).toBe(false);
    });

    act(() => {
      result.current.onFilterChange("from", "2026-11-01");
    });
    act(() => {
      result.current.onFilterChange("to", "2026-11-30");
    });
    act(() => {
      result.current.onApplyFilters();
    });

    expect(result.current.filters).toEqual({
      from: "2026-11-01",
      to: "2026-11-30",
    });
    expect(result.current.appliedFilters).toEqual({
      from: "2026-11-01",
      to: "2026-11-30",
    });
    expect(result.current.dateFiltersOpen).toBe(false);
    expect(result.current.wodLoading).toBe(true);
    expect(result.current.exerciseLoading).toBe(true);
    expect(api.getWodResults).toHaveBeenLastCalledWith({
      from: "2026-11-01T00:00:00",
      to: "2026-11-30T23:59:59",
    });

    await waitFor(() => {
      expect(result.current.wodLoading).toBe(false);
      expect(result.current.exerciseLoading).toBe(false);
    });
  });

  it("clears the filters and requests the unfiltered history again", async () => {
    const { result } = renderHook(() => useHistory());

    await waitFor(() => {
      expect(result.current.wodLoading).toBe(false);
    });

    act(() => {
      result.current.onFilterChange("from", "2026-11-01");
    });
    act(() => {
      result.current.onApplyFilters();
    });

    await waitFor(() => {
      expect(result.current.wodLoading).toBe(false);
    });

    expect(result.current.appliedFilters).toEqual({
      from: "2026-11-01",
      to: "",
    });

    act(() => {
      result.current.onClearFilters();
    });

    expect(result.current.filters).toEqual({ from: "", to: "" });
    expect(result.current.appliedFilters).toEqual({ from: "", to: "" });
    expect(result.current.dateFiltersOpen).toBe(false);
    expect(api.getWodResults).toHaveBeenLastCalledWith({
      from: undefined,
      to: undefined,
    });

    await waitFor(() => {
      expect(result.current.wodLoading).toBe(false);
    });
  });

  it("filters the loaded entries by mode without new requests", async () => {
    api.getWodResults.mockResolvedValue([createWodResult(1)]);
    api.getExerciseResults.mockResolvedValue([createExerciseResult(2)]);

    const { result } = renderHook(() => useHistory());

    await waitFor(() => {
      expect(result.current.wodLoading).toBe(false);
      expect(result.current.exerciseLoading).toBe(false);
    });

    act(() => {
      result.current.onModeChange("WODS");
    });

    expect(result.current.mode).toBe("WODS");
    expect(result.current.entries.map((entry) => entry.kind)).toEqual(["WOD"]);

    act(() => {
      result.current.onModeChange("EXERCISES");
    });

    expect(result.current.entries.map((entry) => entry.kind)).toEqual([
      "EXERCISE",
    ]);
    expect(api.getWodResults).toHaveBeenCalledTimes(1);
    expect(api.getExerciseResults).toHaveBeenCalledTimes(1);
  });

  it("ignores a stale history response after the filters change", async () => {
    const firstRequest = deferred<WodResultResponse[]>();
    const secondRequest = deferred<WodResultResponse[]>();

    api.getWodResults
      .mockReturnValueOnce(firstRequest.promise)
      .mockReturnValueOnce(secondRequest.promise);

    const { result } = renderHook(() => useHistory());

    act(() => {
      result.current.onFilterChange("from", "2026-11-01");
    });
    act(() => {
      result.current.onApplyFilters();
    });

    await waitFor(() => {
      expect(api.getWodResults).toHaveBeenCalledTimes(2);
    });

    await act(async () => {
      secondRequest.resolve([
        createWodResult(2, {
          wodName: "Filtered WOD",
          performedAt: "2026-11-15T10:00:00",
        }),
      ]);
    });

    await waitFor(() => {
      expect(
        result.current.entries.some(
          (entry) =>
            entry.kind === "WOD" && entry.result.wodName === "Filtered WOD",
        ),
      ).toBe(true);
    });

    await act(async () => {
      firstRequest.resolve([
        createWodResult(1, {
          wodName: "Stale WOD",
          performedAt: "2026-11-15T10:00:00",
        }),
      ]);
    });

    const wodNames = result.current.entries.flatMap((entry) =>
      entry.kind === "WOD" ? [entry.result.wodName] : [],
    );

    expect(wodNames).toEqual(["Filtered WOD"]);
  });
});

describe("useHistory delete", () => {
  async function renderLoaded() {
    api.getWodResults.mockResolvedValue([createWodResult(1)]);
    api.getExerciseResults.mockResolvedValue([createExerciseResult(2)]);

    const hook = renderHook(() => useHistory());

    await waitFor(() => {
      expect(hook.result.current.wodLoading).toBe(false);
      expect(hook.result.current.exerciseLoading).toBe(false);
    });

    return hook;
  }

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("deletes a WOD result after confirming and removes only that entry", async () => {
    const confirm = vi.spyOn(window, "confirm").mockReturnValue(true);
    api.deleteWodResult.mockResolvedValue(undefined);
    const { result } = await renderLoaded();
    const wodEntry = result.current.entries.find((e) => e.kind === "WOD")!;

    await act(async () => {
      await result.current.onDeleteEntry(wodEntry);
    });

    expect(confirm).toHaveBeenCalledWith("¿Quieres eliminar este resultado?");
    expect(api.deleteWodResult).toHaveBeenCalledWith(1);
    expect(api.deleteExerciseResult).not.toHaveBeenCalled();
    expect(
      result.current.entries.map((entry) => `${entry.kind}-${entry.result.id}`),
    ).toEqual(["EXERCISE-2"]);
    expect(result.current.deleteError).toBeNull();
    expect(result.current.deletingEntryKey).toBeNull();
    expect(api.getWodResults).toHaveBeenCalledTimes(1);
    expect(api.getExerciseResults).toHaveBeenCalledTimes(1);
  });

  it("deletes an exercise result with the exercise API", async () => {
    vi.spyOn(window, "confirm").mockReturnValue(true);
    api.deleteExerciseResult.mockResolvedValue(undefined);
    const { result } = await renderLoaded();
    const exerciseEntry = result.current.entries.find(
      (e) => e.kind === "EXERCISE",
    )!;

    await act(async () => {
      await result.current.onDeleteEntry(exerciseEntry);
    });

    expect(api.deleteExerciseResult).toHaveBeenCalledWith(2);
    expect(api.deleteWodResult).not.toHaveBeenCalled();
    expect(
      result.current.entries.map((entry) => `${entry.kind}-${entry.result.id}`),
    ).toEqual(["WOD-1"]);
  });

  it("does nothing when the confirmation is cancelled", async () => {
    vi.spyOn(window, "confirm").mockReturnValue(false);
    const { result } = await renderLoaded();

    await act(async () => {
      await result.current.onDeleteEntry(result.current.entries[0]);
    });

    expect(api.deleteWodResult).not.toHaveBeenCalled();
    expect(api.deleteExerciseResult).not.toHaveBeenCalled();
    expect(result.current.entries).toHaveLength(2);
    expect(result.current.deletingEntryKey).toBeNull();
  });

  it("keeps the entry and reports the error when the API fails", async () => {
    vi.spyOn(window, "confirm").mockReturnValue(true);
    api.deleteWodResult.mockRejectedValue(new Error("boom"));
    const { result } = await renderLoaded();
    const wodEntry = result.current.entries.find((e) => e.kind === "WOD")!;

    await act(async () => {
      await result.current.onDeleteEntry(wodEntry);
    });

    expect(result.current.deleteError).toBe(
      "No se pudo eliminar el resultado. Inténtalo de nuevo.",
    );
    expect(result.current.entries).toHaveLength(2);
    expect(result.current.deletingEntryKey).toBeNull();
  });

  it("marks the entry as deleting and ignores a second delete meanwhile", async () => {
    vi.spyOn(window, "confirm").mockReturnValue(true);
    const pending = deferred<void>();
    api.deleteWodResult.mockReturnValue(pending.promise);
    const { result } = await renderLoaded();
    const [first, second] = [
      result.current.entries.find((e) => e.kind === "WOD")!,
      result.current.entries.find((e) => e.kind === "EXERCISE")!,
    ];

    let firstDelete!: Promise<void>;
    act(() => {
      firstDelete = result.current.onDeleteEntry(first);
    });

    await waitFor(() => {
      expect(result.current.deletingEntryKey).toBe("WOD-1");
    });

    await act(async () => {
      await result.current.onDeleteEntry(second);
    });

    expect(api.deleteExerciseResult).not.toHaveBeenCalled();

    await act(async () => {
      pending.resolve();
      await firstDelete;
    });

    expect(result.current.deletingEntryKey).toBeNull();
  });

  it("clears a previous delete error on the next attempt", async () => {
    vi.spyOn(window, "confirm").mockReturnValue(true);
    api.deleteWodResult
      .mockRejectedValueOnce(new Error("boom"))
      .mockResolvedValueOnce(undefined);
    const { result } = await renderLoaded();
    const wodEntry = result.current.entries.find((e) => e.kind === "WOD")!;

    await act(async () => {
      await result.current.onDeleteEntry(wodEntry);
    });
    expect(result.current.deleteError).not.toBeNull();

    await act(async () => {
      await result.current.onDeleteEntry(wodEntry);
    });

    expect(result.current.deleteError).toBeNull();
    expect(result.current.entries).toHaveLength(1);
  });
});

describe("useHistory modeCounts", () => {
  it("counts entries by type respecting the applied dates, not the selected type", async () => {
    api.getWodResults.mockResolvedValue([
      createWodResult(1),
      createWodResult(2, { performedAt: "2026-02-10T10:00:00" }),
    ]);
    api.getExerciseResults.mockResolvedValue([
      createExerciseResult(3),
      createExerciseResult(4, { performedAt: "2026-02-11T10:00:00" }),
      createExerciseResult(5, { performedAt: "2026-02-12T10:00:00" }),
    ]);

    const { result } = renderHook(() => useHistory());

    await waitFor(() => {
      expect(result.current.wodLoading).toBe(false);
      expect(result.current.exerciseLoading).toBe(false);
    });

    expect(result.current.modeCounts).toEqual({
      ALL: 5,
      WODS: 2,
      EXERCISES: 3,
    });

    act(() => {
      result.current.onModeChange("WODS");
    });

    expect(result.current.entries).toHaveLength(2);
    expect(result.current.modeCounts).toEqual({
      ALL: 5,
      WODS: 2,
      EXERCISES: 3,
    });
  });

  it("applies the date range to the counters", async () => {
    const wods = [
      createWodResult(1),
      createWodResult(2, { performedAt: "2026-02-10T10:00:00" }),
    ];
    const exercises = [
      createExerciseResult(3),
      createExerciseResult(4, { performedAt: "2026-02-11T10:00:00" }),
      createExerciseResult(5, { performedAt: "2026-02-12T10:00:00" }),
    ];
    api.getWodResults.mockResolvedValue(wods);
    api.getExerciseResults.mockResolvedValue(exercises);

    const { result } = renderHook(() => useHistory());

    await waitFor(() => {
      expect(result.current.wodLoading).toBe(false);
    });

    act(() => {
      result.current.onFilterChange("from", "2026-02-01");
    });
    act(() => {
      result.current.onApplyFilters();
    });

    await waitFor(() => {
      expect(result.current.wodLoading).toBe(false);
      expect(result.current.exerciseLoading).toBe(false);
    });

    // El mock devuelve los mismos datos: el filtro de fechas local descarta
    // los resultados de enero.
    expect(result.current.modeCounts).toEqual({
      ALL: 3,
      WODS: 1,
      EXERCISES: 2,
    });
  });
});

describe("useHistory personal best keys", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("exposes EXERCISE-<id> and WOD-<id> keys from both record APIs", async () => {
    api.getExercisePersonalBests.mockResolvedValue([createExerciseResult(7)]);
    api.getPersonalBests.mockResolvedValue([createWodResult(3)]);

    const { result } = renderHook(() => useHistory());

    await waitFor(() => {
      expect(result.current.personalBestKeys.size).toBe(2);
    });

    expect(result.current.personalBestKeys.has("EXERCISE-7")).toBe(true);
    expect(result.current.personalBestKeys.has("WOD-3")).toBe(true);
  });

  it("leaves the set empty without errors when a record API fails", async () => {
    api.getExercisePersonalBests.mockRejectedValue(new Error("down"));
    api.getPersonalBests.mockResolvedValue([createWodResult(3)]);
    api.getWodResults.mockResolvedValue([createWodResult(3)]);

    const { result } = renderHook(() => useHistory());

    await waitFor(() => {
      expect(result.current.wodLoading).toBe(false);
      expect(api.getExercisePersonalBests).toHaveBeenCalled();
    });

    expect(result.current.personalBestKeys.size).toBe(0);
    expect(result.current.wodError).toBeNull();
    expect(result.current.exerciseError).toBeNull();
    expect(result.current.deleteError).toBeNull();
    expect(result.current.entries).toHaveLength(1);
  });

  it("reloads the records after a successful delete", async () => {
    vi.spyOn(window, "confirm").mockReturnValue(true);
    api.getWodResults.mockResolvedValue([createWodResult(1)]);
    api.deleteWodResult.mockResolvedValue(undefined);
    api.getPersonalBests
      .mockResolvedValueOnce([createWodResult(1)])
      .mockResolvedValueOnce([]);

    const { result } = renderHook(() => useHistory());

    await waitFor(() => {
      expect(result.current.personalBestKeys.has("WOD-1")).toBe(true);
    });

    await act(async () => {
      await result.current.onDeleteEntry(result.current.entries[0]);
    });

    await waitFor(() => {
      expect(api.getPersonalBests).toHaveBeenCalledTimes(2);
      expect(result.current.personalBestKeys.size).toBe(0);
    });
  });

  it("does not reload the records when the delete fails or is cancelled", async () => {
    api.getWodResults.mockResolvedValue([createWodResult(1)]);
    api.deleteWodResult.mockRejectedValue(new Error("boom"));
    const confirm = vi.spyOn(window, "confirm").mockReturnValue(true);

    const { result } = renderHook(() => useHistory());

    await waitFor(() => {
      expect(result.current.wodLoading).toBe(false);
    });

    await act(async () => {
      await result.current.onDeleteEntry(result.current.entries[0]);
    });

    confirm.mockReturnValue(false);

    await act(async () => {
      await result.current.onDeleteEntry(result.current.entries[0]);
    });

    expect(api.getPersonalBests).toHaveBeenCalledTimes(1);
  });
});
