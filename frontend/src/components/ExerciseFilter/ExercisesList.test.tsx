// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";

import { AuthContext } from "../../auth/sessionContext";
import type { ExerciseResponse } from "../../types/Exercise";
import ExercisesList from "./ExercisesList";

const exercises: ExerciseResponse[] = [
  {
    id: 6,
    name: "Arrastre de trineo",
    category: "STRONGMAN",
    measurementType: "DISTANCE",
    active: true,
  },
  {
    id: 7,
    name: "Sentadilla",
    category: "GYMNASTICS",
    measurementType: "REPS",
    active: true,
  },
  {
    id: 8,
    name: "Peso muerto",
    category: "WEIGHTLIFTING",
    measurementType: "WEIGHT",
    active: true,
  },
];

function renderExercisesList(isAuthenticated: boolean) {
  return renderToStaticMarkup(
    <AuthContext.Provider
      value={{
        isAuthenticated,
        username: isAuthenticated ? "Rogue" : null,
        signIn: () => undefined,
        signOut: () => undefined,
      }}
    >
      <MemoryRouter>
        <ExercisesList exercises={exercises} />
      </MemoryRouter>
    </AuthContext.Provider>,
  );
}

function renderInteractiveExercisesList() {
  return render(
    <AuthContext.Provider
      value={{
        isAuthenticated: false,
        username: null,
        signIn: () => undefined,
        signOut: () => undefined,
      }}
    >
      <MemoryRouter>
        <ExercisesList exercises={exercises} />
      </MemoryRouter>
    </AuthContext.Provider>,
  );
}

describe("ExercisesList", () => {
  afterEach(cleanup);

  it("does not expose exercise details to visitors", () => {
    const markup = renderExercisesList(false);

    expect(markup).not.toContain("Ver detalle");
    expect(markup).not.toContain("exercise-detail");
    expect(markup).not.toContain("/exercise-results/new");
    expect(markup).toContain("exercise-catalog-card");
    expect(markup).not.toContain("my-wod-row");
    expect(markup).not.toContain("resource-list");
    expect(markup).toContain("Gimnásticos");
    expect(markup).toContain("Repeticiones");
    expect(markup).toContain("Halterofilia");
    expect(markup).toContain("Peso");
    expect(markup).not.toContain("GYMNASTICS");
    expect(markup).not.toContain("WEIGHTLIFTING");
    expect(markup).not.toContain("Ordenar por");
    expect(markup).not.toContain("exercise-sort");
  });

  it("preserves result registration for authenticated users without details", () => {
    const markup = renderExercisesList(true);

    expect(markup).not.toContain("Ver detalle");
    expect(markup).not.toContain("exercise-detail");
    expect(markup).toContain('href="/exercise-results/new?exerciseId=7"');
    expect(markup).toContain("catalog-register-action");
    expect(markup).toContain("catalog-register-icon");
    expect(markup).toContain(">Registrar</span>");
    expect(markup).not.toContain("→");
    expect(markup).toContain("exercise-catalog-search-icon");
  });

  it("clears a search with Escape without moving focus", () => {
    renderInteractiveExercisesList();

    const search = screen.getByLabelText("Buscar ejercicios");
    search.focus();
    fireEvent.change(search, { target: { value: "sentadilla" } });

    expect(screen.getByText("Sentadilla")).toBeTruthy();
    expect(screen.queryByText("Peso muerto")).toBeNull();

    fireEvent.keyDown(search, { key: "Escape" });

    expect(search).toHaveProperty("value", "");
    expect(document.activeElement).toBe(search);
    expect(screen.getByText("Sentadilla")).toBeTruthy();
    expect(screen.getByText("Peso muerto")).toBeTruthy();
    expect(screen.queryByText(/carácter/)).toBeNull();

    fireEvent.keyDown(search, { key: "Escape" });

    expect(search).toHaveProperty("value", "");
    expect(document.activeElement).toBe(search);
  });

  it("updates the character count while searching, deleting, and clearing", () => {
    renderInteractiveExercisesList();

    const search = screen.getByLabelText("Buscar ejercicios");

    expect(screen.queryByText(/carácter/)).toBeNull();

    fireEvent.change(search, { target: { value: "sentadilla" } });

    expect(screen.getByText("10 caracteres")).toBeTruthy();
    expect(screen.getByText("Sentadilla")).toBeTruthy();
    expect(screen.queryByText("Peso muerto")).toBeNull();

    fireEvent.change(search, { target: { value: "sent" } });

    expect(screen.getByText("4 caracteres")).toBeTruthy();

    fireEvent.click(screen.getByLabelText("Limpiar búsqueda de ejercicios"));

    expect(search).toHaveProperty("value", "");
    expect(screen.queryByText(/carácter/)).toBeNull();
    expect(screen.getByText("Peso muerto")).toBeTruthy();
  });

  it("ignores leading and trailing spaces in the search without altering the typed text", () => {
    renderInteractiveExercisesList();

    const search = screen.getByLabelText("Buscar ejercicios");

    fireEvent.change(search, { target: { value: "  sentadilla  " } });

    expect(search).toHaveProperty("value", "  sentadilla  ");
    expect(screen.getByText("Sentadilla")).toBeTruthy();
    expect(screen.queryByText("Peso muerto")).toBeNull();
  });

  it("treats a search made only of spaces as an empty search", () => {
    renderInteractiveExercisesList();

    const search = screen.getByLabelText("Buscar ejercicios");

    fireEvent.change(search, { target: { value: "   " } });

    expect(search).toHaveProperty("value", "   ");
    expect(screen.getByText("Sentadilla")).toBeTruthy();
    expect(screen.getByText("Peso muerto")).toBeTruthy();
  });

  it("does not offer a sort control and keeps the order received from the API", () => {
    renderInteractiveExercisesList();

    expect(screen.queryByLabelText("Ordenar por")).toBeNull();
    expect(screen.queryByText("Ordenar por")).toBeNull();
    expect(
      screen
        .getAllByRole("heading", { level: 2 })
        .map((heading) => heading.textContent),
    ).toEqual(["Arrastre de trineo", "Sentadilla", "Peso muerto"]);
  });

  it("shows readable Spanish labels and falls back to unknown values as received", () => {
    const markup = renderToStaticMarkup(
      <AuthContext.Provider
        value={{
          isAuthenticated: false,
          username: null,
          signIn: () => undefined,
          signOut: () => undefined,
        }}
      >
        <MemoryRouter>
          <ExercisesList
            exercises={
              [
                ...exercises,
                {
                  id: 9,
                  name: "Remo",
                  category: "CARDIO",
                  measurementType: "DISTANCE_TIME",
                  active: true,
                },
                {
                  id: 10,
                  name: "Raro",
                  category: "MYSTERY",
                  measurementType: "ODD",
                  active: true,
                },
              ] as ExerciseResponse[]
            }
          />
        </MemoryRouter>
      </AuthContext.Provider>,
    );

    expect(markup).toContain("Strongman");
    expect(markup).toContain("Distancia y tiempo");
    expect(markup).toContain("Cardio");
    expect(markup).toContain("MYSTERY");
    expect(markup).toContain("ODD");
  });

  it("keeps the result counter for screen readers only", () => {
    const markup = renderExercisesList(false);

    expect(markup).toContain(
      '<p class="exercise-catalog-count" role="status" aria-live="polite">3 ejercicios disponibles</p>',
    );
    expect(markup).not.toContain("exercise-catalog-char-count");
  });
});
