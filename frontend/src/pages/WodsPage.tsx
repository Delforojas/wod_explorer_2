import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import type { WodAggregateResponse } from "../types/Wod";
import { getWods, getWodById } from "../api/wodsApi";
import WodsView from "../views/wods/WodsView";
import { isLatestRequest } from "../utils/asyncRequest";

const WOD_LOAD_ERROR = "No se pudo cargar el WOD";

// Un id válido es un entero positivo escrito solo con dígitos.
function parseWodId(param: string | null): number | null {
  if (param === null || !/^\d+$/.test(param)) {
    return null;
  }

  const id = Number(param);

  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

function WodsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [wods, setWods] = useState<WodAggregateResponse[]>([]);
  const [loadedWod, setLoadedWod] = useState<WodAggregateResponse | null>(null);
  const [failedWodId, setFailedWodId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const selectionRequest = useRef(0);
  const mounted = useRef(true);

  // La URL (`?wodId=`) es la fuente del WOD abierto: el detalle, el error y
  // los botones Atrás/Adelante del navegador se derivan de ella.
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

  useEffect(() => {
    let active = true;
    mounted.current = true;

    getWods()
      .then((data) => {
        if (active) {
          setWods(data);
        }
      })
      .catch(() => {
        if (active) {
          setError("No se pudieron cargar los WODs");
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

  // Abrir o cerrar un WOD solo cambia `wodId`; el resto de parámetros se conserva.
  function handleSelectWod(id: number) {
    setSearchParams((current) => {
      const next = new URLSearchParams(current);

      next.set("wodId", String(id));

      return next;
    });
  }

  function handleBack() {
    setSearchParams((current) => {
      const next = new URLSearchParams(current);

      next.delete("wodId");

      return next;
    });
  }

  return (
    <WodsView
      wods={wods}
      selectedWod={selectedWod}
      loading={loading}
      error={error ?? wodError}
      onSelectWod={handleSelectWod}
      onBack={handleBack}
    />
  );
}

export default WodsPage;
