import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { useSearchParams } from "react-router-dom";

import { deleteWod, getMyWods, getWodById, updateWod } from "../../api/wodsApi";

import { getExercises } from "../../api/exercisesApi";

import type { ExerciseResponse } from "../../types/Exercise";

import type {
  WodAggregateResponse,
  WodCompositionItemRequest,
  WodDefinitionRequest,
  WodType,
} from "../../types/Wod";

import { isLatestRequest } from "../../utils/asyncRequest";
import { createSubmissionGuard } from "../../utils/submissionGuard";
import { validateWodDefinition } from "../../utils/wodDefinitionValidation";

const WOD_LOAD_ERROR = "No se pudo cargar el WOD";

// Un id válido es un entero positivo escrito solo con dígitos.
function parseWodId(param: string | null): number | null {
  if (param === null || !/^\d+$/.test(param)) {
    return null;
  }

  const id = Number(param);

  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

export function useMyWods() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [wods, setWods] = useState<WodAggregateResponse[]>([]);
  const [exercises, setExercises] = useState<ExerciseResponse[]>([]);

  const [loadedWod, setLoadedWod] = useState<WodAggregateResponse | null>(null);
  const [failedWodId, setFailedWodId] = useState<number | null>(null);

  const [editingWod, setEditingWod] = useState<WodAggregateResponse | null>(
    null,
  );

  const [editName, setEditName] = useState("");
  const [editType, setEditType] = useState<WodType>("FOR_TIME");
  const [editRounds, setEditRounds] = useState<number | undefined>();
  const [editTimeCapSeconds, setEditTimeCapSeconds] = useState<
    number | undefined
  >();
  const [editNotes, setEditNotes] = useState("");

  const [editItems, setEditItems] = useState<WodCompositionItemRequest[]>([]);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [submitGuard] = useState(createSubmissionGuard);
  const [deleteGuard] = useState(createSubmissionGuard);
  const [error, setError] = useState<string | null>(null);
  const selectionRequest = useRef(0);
  const mounted = useRef(true);

  // La URL (`?wodId=`) es la fuente del detalle abierto: el WOD mostrado, el
  // error y los botones Atrás/Adelante del navegador se derivan de ella.
  const wodIdParam = searchParams.get("wodId");
  const requestedWodId = parseWodId(wodIdParam);
  const hasInvalidWodId = Boolean(wodIdParam) && requestedWodId === null;
  const selectedWod =
    requestedWodId !== null && loadedWod?.id === requestedWodId
      ? loadedWod
      : null;
  const wodError =
    hasInvalidWodId ||
    (requestedWodId !== null && failedWodId === requestedWodId)
      ? WOD_LOAD_ERROR
      : null;

  // Cargar WODs y ejercicios

  useEffect(() => {
    let active = true;
    mounted.current = true;

    Promise.all([getMyWods(), getExercises()])
      .then(([wodsData, exercisesData]) => {
        if (!active) return;

        setWods(wodsData);
        setExercises(exercisesData);
      })
      .catch(() => {
        if (active) {
          setError("No se pudieron cargar los datos");
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
      mounted.current = false;
    };
  }, []);

  // Obtener ejercicio

  function getExercise(exerciseId: number) {
    return exercises.find((exercise) => exercise.id === exerciseId);
  }

  // Cargar el WOD indicado en la URL (al montar, al abrir uno y con Atrás/Adelante)

  useEffect(() => {
    // Cada cambio de URL invalida la carga anterior (también al quitar `wodId`).
    const requestId = ++selectionRequest.current;

    if (requestedWodId === null) {
      return;
    }

    getWodById(requestedWodId).then(
      (wod) => {
        if (
          mounted.current &&
          isLatestRequest(requestId, selectionRequest.current)
        ) {
          setLoadedWod(wod);
          setFailedWodId(null);
        }
      },
      () => {
        if (
          mounted.current &&
          isLatestRequest(requestId, selectionRequest.current)
        ) {
          setFailedWodId(requestedWodId);
        }
      },
    );
  }, [requestedWodId]);

  // Abrir un WOD solo escribe `wodId`; el resto de parámetros se conserva.

  function handleSelectWod(id: number) {
    setSearchParams((current) => {
      const next = new URLSearchParams(current);

      next.set("wodId", String(id));

      return next;
    });
  }

  function removeWodIdFromUrl(replace: boolean) {
    if (!searchParams.has("wodId")) {
      return;
    }

    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current);

        next.delete("wodId");

        return next;
      },
      { replace },
    );
  }

  // Preparar edición

  function handleEditWod(wod: WodAggregateResponse) {
    // La URL no cambia mientras se edita: solo se oculta el detalle.
    selectionRequest.current += 1;
    setLoadedWod(null);
    setEditingWod(wod);

    setEditName(wod.name);
    setEditType(wod.version.type);
    setEditRounds(wod.version.rounds ?? undefined);
    setEditTimeCapSeconds(wod.version.timeCapSeconds ?? undefined);
    setEditNotes(wod.version.notes ?? "");

    setEditItems(
      wod.composition.map((item) => ({
        exerciseId: item.exerciseId,
        reps: item.reps ?? undefined,
        weightKg: item.weightKg ?? undefined,
        distanceM: item.distanceM ?? undefined,
        durationSeconds: item.durationSeconds ?? undefined,
      })),
    );
  }

  function handleCancelEdit() {
    selectionRequest.current += 1;
    setEditingWod(null);
    setEditNotes("");
    setEditItems([]);
    removeWodIdFromUrl(true);
  }

  function handleEditTypeChange(newType: WodType) {
    setEditType(newType);

    if (newType !== "FOR_TIME") {
      setEditRounds(undefined);
    }
  }

  // Modificar ejercicios del WOD

  function handleEditExerciseChange(index: number, exerciseId: number) {
    setEditItems((currentItems) =>
      currentItems.map((item, itemIndex) =>
        itemIndex === index ? { exerciseId } : item,
      ),
    );
  }

  function handleEditRepsChange(index: number, reps: number | undefined) {
    setEditItems((currentItems) =>
      currentItems.map((item, itemIndex) =>
        itemIndex === index ? { ...item, reps } : item,
      ),
    );
  }

  function handleEditWeightChange(index: number, weightKg: number | undefined) {
    setEditItems((currentItems) =>
      currentItems.map((item, itemIndex) =>
        itemIndex === index ? { ...item, weightKg } : item,
      ),
    );
  }

  function handleEditDistanceChange(
    index: number,
    distanceM: number | undefined,
  ) {
    setEditItems((currentItems) =>
      currentItems.map((item, itemIndex) =>
        itemIndex === index ? { ...item, distanceM } : item,
      ),
    );
  }

  function handleEditDurationChange(
    index: number,
    durationSeconds: number | undefined,
  ) {
    setEditItems((currentItems) =>
      currentItems.map((item, itemIndex) =>
        itemIndex === index ? { ...item, durationSeconds } : item,
      ),
    );
  }

  function handleAddEditExercise() {
    if (exercises.length === 0) {
      return;
    }

    setEditItems((currentItems) => [
      ...currentItems,
      { exerciseId: exercises[0].id },
    ]);
  }

  function handleRemoveEditExercise(index: number) {
    setEditItems((currentItems) =>
      currentItems.filter((_, itemIndex) => itemIndex !== index),
    );
  }

  // Guardar cambios

  async function handleUpdateWod(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!editingWod) {
      return;
    }

    setError(null);

    const request: WodDefinitionRequest = {
      name: editName.trim(),
      type: editType,
      timeCapSeconds: editTimeCapSeconds,
      rounds: editType === "FOR_TIME" ? editRounds : undefined,
      notes: editNotes.trim() || undefined,
      items: editItems,
    };

    const validationErrors = validateWodDefinition(request, exercises);

    if (validationErrors.length > 0) {
      setError(validationErrors.map(({ message }) => message).join(" "));
      return;
    }

    if (!submitGuard.tryAcquire()) {
      return;
    }

    try {
      setSubmitting(true);

      const updatedWod = await updateWod(editingWod.id, request);

      setWods((currentWods) =>
        currentWods.map((wod) => (wod.id === updatedWod.id ? updatedWod : wod)),
      );

      setEditingWod(null);
      setEditNotes("");
      setEditItems([]);
      removeWodIdFromUrl(true);
    } catch {
      setError("No se pudo actualizar el WOD");
    } finally {
      submitGuard.release();
      setSubmitting(false);
    }
  }

  // Eliminar WOD

  async function handleDeleteWod(id: number) {
    if (deletingId !== null) {
      return;
    }

    if (!deleteGuard.tryAcquire()) {
      return;
    }

    if (!window.confirm("¿Quieres eliminar este WOD?")) {
      deleteGuard.release();
      return;
    }

    try {
      setError(null);
      setDeletingId(id);

      await deleteWod(id);

      setWods((currentWods) => currentWods.filter((wod) => wod.id !== id));

      if (selectedWod?.id === id) {
        removeWodIdFromUrl(true);
      }
    } catch {
      setError("No se pudo eliminar el WOD");
    } finally {
      deleteGuard.release();
      setDeletingId(null);
    }
  }

  // Volver al listado

  function handleBack() {
    removeWodIdFromUrl(false);
  }

  return {
    wods,
    exercises,
    selectedWod,
    editingWod,
    editName,
    editType,
    editRounds,
    editTimeCapSeconds,
    editNotes,
    editItems,
    loading,
    submitting,
    deletingId,
    error: error ?? wodError,
    getExercise,
    onSelectWod: handleSelectWod,
    onEditWod: handleEditWod,
    onDeleteWod: handleDeleteWod,
    onCancelEdit: handleCancelEdit,
    onEditNameChange: setEditName,
    onEditTypeChange: handleEditTypeChange,
    onEditRoundsChange: setEditRounds,
    onEditTimeCapChange: setEditTimeCapSeconds,
    onEditNotesChange: setEditNotes,
    onEditExerciseChange: handleEditExerciseChange,
    onEditRepsChange: handleEditRepsChange,
    onEditWeightChange: handleEditWeightChange,
    onEditDistanceChange: handleEditDistanceChange,
    onEditDurationChange: handleEditDurationChange,
    onAddEditExercise: handleAddEditExercise,
    onRemoveEditExercise: handleRemoveEditExercise,
    onUpdateWod: handleUpdateWod,
    onBack: handleBack,
  };
}
