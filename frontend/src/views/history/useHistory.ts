import { useEffect, useState } from "react";

import {
  deleteExerciseResult,
  getExercisePersonalBests,
  getExerciseResults,
} from "../../api/exerciseResultsApi";
import {
  deleteWodResult,
  getPersonalBests,
  getWodResults,
} from "../../api/wodsResultsApi";
import { createSubmissionGuard } from "../../utils/submissionGuard";

import type { ExerciseResultResponse } from "../../types/ExerciseResult";
import type { WodResultResponse } from "../../types/WodResult";
import {
  filterHistoryEntries,
  normalizeHistoryResults,
} from "../history/historyPresentation";
import type {
  HistoryEntry,
  HistoryFilterValues,
  HistoryMode,
} from "../history/HistoryView.Types";

const initialFilters: HistoryFilterValues = {
  from: "",
  to: "",
};

interface ResourceState<T> {
  data: T;
  loading: boolean;
  error: string | null;
}

const initialWodState: ResourceState<WodResultResponse[]> = {
  data: [],
  loading: true,
  error: null,
};

const initialExerciseState: ResourceState<ExerciseResultResponse[]> = {
  data: [],
  loading: true,
  error: null,
};

function toApiFilters(filters: HistoryFilterValues) {
  return {
    from: filters.from ? `${filters.from}T00:00:00` : undefined,
    to: filters.to ? `${filters.to}T23:59:59` : undefined,
  };
}

function getErrorMessage(cause: unknown): string {
  return cause instanceof Error
    ? cause.message
    : "No se pudo cargar el historial";
}

export function useHistory() {
  const [wodState, setWodState] =
    useState<ResourceState<WodResultResponse[]>>(initialWodState);
  const [exerciseState, setExerciseState] =
    useState<ResourceState<ExerciseResultResponse[]>>(initialExerciseState);
  const [mode, setMode] = useState<HistoryMode>("ALL");
  const [filters, setFilters] = useState<HistoryFilterValues>(initialFilters);
  const [appliedFilters, setAppliedFilters] =
    useState<HistoryFilterValues>(initialFilters);
  const [dateFiltersOpen, setDateFiltersOpen] = useState(false);
  const [dateFiltersMounted, setDateFiltersMounted] = useState(false);
  const [deletingEntryKey, setDeletingEntryKey] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [deleteGuard] = useState(createSubmissionGuard);
  const [personalBestKeys, setPersonalBestKeys] = useState<ReadonlySet<string>>(
    () => new Set(),
  );
  const [personalBestsReloadKey, setPersonalBestsReloadKey] = useState(0);

  // Récords vigentes para la insignia PR. Es información extra: si falla,
  // el conjunto queda vacío y el Diario no muestra ningún error.
  useEffect(() => {
    let active = true;

    Promise.all([getExercisePersonalBests(), getPersonalBests()])
      .then(([exerciseBests, wodBests]) => {
        if (!active) {
          return;
        }

        setPersonalBestKeys(
          new Set([
            ...exerciseBests.map((result) => `EXERCISE-${result.id}`),
            ...wodBests.map((result) => `WOD-${result.id}`),
          ]),
        );
      })
      .catch(() => {
        if (active) {
          setPersonalBestKeys(new Set());
        }
      });

    return () => {
      active = false;
    };
  }, [personalBestsReloadKey]);

  useEffect(() => {
    let active = true;
    const apiFilters = toApiFilters(appliedFilters);

    getWodResults(apiFilters)
      .then((data) => {
        if (!active) {
          return;
        }

        setWodState({ data, loading: false, error: null });
      })
      .catch((cause: unknown) => {
        if (active) {
          setWodState({ data: [], loading: false, error: getErrorMessage(cause) });
        }
      });

    getExerciseResults()
      .then((data) => {
        if (active) {
          setExerciseState({ data, loading: false, error: null });
        }
      })
      .catch((cause: unknown) => {
        if (active) {
          setExerciseState({
            data: [],
            loading: false,
            error: getErrorMessage(cause),
          });
        }
      });

    return () => {
      active = false;
    };
  }, [appliedFilters]);

  function retryWods() {
    setWodState({ data: [], loading: true, error: null });

    getWodResults(toApiFilters(appliedFilters))
      .then((data) => {
        setWodState({ data, loading: false, error: null });
      })
      .catch((cause: unknown) => {
        setWodState({ data: [], loading: false, error: getErrorMessage(cause) });
      });
  }

  function retryExercises() {
    setExerciseState({ data: [], loading: true, error: null });

    getExerciseResults()
      .then((data) => {
        setExerciseState({ data, loading: false, error: null });
      })
      .catch((cause: unknown) => {
        setExerciseState({
          data: [],
          loading: false,
          error: getErrorMessage(cause),
        });
      });
  }

  async function handleDeleteEntry(entry: HistoryEntry) {
    if (deletingEntryKey !== null) {
      return;
    }

    if (!deleteGuard.tryAcquire()) {
      return;
    }

    if (!window.confirm("¿Quieres eliminar este resultado?")) {
      deleteGuard.release();
      return;
    }

    const { id } = entry.result;

    setDeleteError(null);
    setDeletingEntryKey(`${entry.kind}-${id}`);

    try {
      if (entry.kind === "WOD") {
        await deleteWodResult(id);
        setWodState((current) => ({
          ...current,
          data: current.data.filter((result) => result.id !== id),
        }));
      } else {
        await deleteExerciseResult(id);
        setExerciseState((current) => ({
          ...current,
          data: current.data.filter((result) => result.id !== id),
        }));
      }

      // El siguiente mejor resultado puede pasar a ser el récord vigente.
      setPersonalBestsReloadKey((current) => current + 1);
    } catch {
      setDeleteError("No se pudo eliminar el resultado. Inténtalo de nuevo.");
    } finally {
      deleteGuard.release();
      setDeletingEntryKey(null);
    }
  }

  function handleModeChange(nextMode: HistoryMode) {
    setMode(nextMode);
  }

  function toggleDateFilters() {
    if (dateFiltersOpen) {
      setDateFiltersOpen(false);
      return;
    }

    setDateFiltersMounted(true);
    setDateFiltersOpen(true);
  }

  function handleDateFiltersAnimationEnd() {
    if (!dateFiltersOpen) {
      setDateFiltersMounted(false);
    }
  }

  function handleFilterChange(
    field: keyof HistoryFilterValues,
    value: string,
  ) {
    setFilters((current) => ({ ...current, [field]: value }));
  }

  function applyFilters() {
    setWodState({ data: [], loading: true, error: null });
    setExerciseState({ data: [], loading: true, error: null });
    setAppliedFilters({ ...filters });
    setDateFiltersOpen(false);
  }

  function clearFilters() {
    setWodState({ data: [], loading: true, error: null });
    setExerciseState({ data: [], loading: true, error: null });
    setFilters(initialFilters);
    setAppliedFilters({ ...initialFilters });
    setDateFiltersOpen(false);
  }

  const allEntries = normalizeHistoryResults(wodState.data, exerciseState.data);
  const entries = filterHistoryEntries(allEntries, mode, appliedFilters);

  // Recuentos por tipo: respetan las fechas aplicadas, no el tipo elegido.
  const datedEntries = filterHistoryEntries(allEntries, "ALL", appliedFilters);
  const wodCount = datedEntries.filter((entry) => entry.kind === "WOD").length;
  const modeCounts: Record<HistoryMode, number> = {
    ALL: datedEntries.length,
    WODS: wodCount,
    EXERCISES: datedEntries.length - wodCount,
  };

  return {
    entries,
    modeCounts,
    personalBestKeys,
    mode,
    filters,
    appliedFilters,
    dateFiltersOpen,
    dateFiltersMounted,
    wodLoading: wodState.loading,
    exerciseLoading: exerciseState.loading,
    wodError: wodState.error,
    exerciseError: exerciseState.error,
    deletingEntryKey,
    deleteError,
    onDeleteEntry: handleDeleteEntry,
    onFilterChange: handleFilterChange,
    onModeChange: handleModeChange,
    onToggleDateFilters: toggleDateFilters,
    onDateFiltersAnimationEnd: handleDateFiltersAnimationEnd,
    onApplyFilters: applyFilters,
    onClearFilters: clearFilters,
    onRetryWods: retryWods,
    onRetryExercises: retryExercises,
  };
}
