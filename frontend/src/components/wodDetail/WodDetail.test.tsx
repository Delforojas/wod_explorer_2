// @vitest-environment jsdom

import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import WodDetailLayout from "./WodDetail";
import PublicWodDetail from "../wodFilter/WodDetail";
import type { WodAggregateResponse } from "../../types/Wod";
import MyWodDetail from "../../views/my-wods/components/MyWodDetail";

const authState = vi.hoisted(() => ({
  isAuthenticated: false,
}));

vi.mock("../../auth/useAuth", () => ({
  useAuth: () => authState,
}));

const wod: WodAggregateResponse = {
  id: 17,
  ownerId: 4,
  name: "Engine Builder",
  origin: "PERSONAL",
  category: "CROSSTRAINING",
  createdAt: "2026-11-02T10:00:00Z",
  version: {
    id: 22,
    wodId: 17,
    wodName: "Engine Builder",
    versionNumber: 3,
    type: "FOR_TIME",
    timeCapSeconds: 600,
    rounds: 5,
    progressionRule: null,
    timeExtension: null,
    createdAt: "2026-11-02T10:00:00Z",
  },
  composition: [
    {
      id: 1,
      wodVersionId: 22,
      exerciseId: 10,
      exerciseName: "Back Squat",
      position: 1,
      reps: 10,
      weightKg: 60,
      distanceM: null,
      durationSeconds: null,
      calories: null,
      prescriptions: [],
    },
    {
      id: 2,
      wodVersionId: 22,
      exerciseId: 20,
      exerciseName: "Run",
      position: 2,
      reps: null,
      weightKg: null,
      distanceM: 400,
      durationSeconds: 120,
      calories: null,
      prescriptions: [],
    },
  ],
};

const publicWod: WodAggregateResponse = {
  ...wod,
  origin: "GENERIC",
};

function toText(markup: string): string {
  return markup.replace(/<[^>]*>/g, "");
}

function renderDetail(element: React.ReactElement): string {
  return renderToStaticMarkup(
    <MemoryRouter>{element}</MemoryRouter>,
  );
}

describe("shared WOD detail presentation", () => {
  beforeEach(() => {
    authState.isAuthenticated = false;
  });

  afterEach(() => {
    cleanup();
  });

  describe("coach notes", () => {
    function renderNotes(notes: string | null | undefined) {
      return render(
        <MemoryRouter>
          <WodDetailLayout
            selectedWod={{
              ...publicWod,
              version: { ...publicWod.version, notes },
            }}
            onBack={() => undefined}
            eyebrow="WOD"
            registrationHref="/my-wod-results/new"
          />
        </MemoryRouter>,
      );
    }

    it("shows the coach notes as chalk text without a title, keeping line breaks, before the registration CTA", () => {
      const { container } = renderNotes("Escala a 30/20 kg\nRing rows en vez de pull-ups");

      expect(screen.queryByText("NOTAS DEL COACH")).toBeNull();
      expect(
        container.querySelector('section.wod-detail-notes[aria-label="Notas del coach"]'),
      ).not.toBeNull();

      const text = container.querySelector(".wod-detail-notes-text");

      expect(text?.textContent).toBe(
        "Escala a 30/20 kg\nRing rows en vez de pull-ups",
      );

      const cta = screen.getByText("Registrar resultado");

      expect(
        text!.compareDocumentPosition(cta) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
    });

    it.each([null, undefined, "", "   "])(
      "renders nothing when notes are %j",
      (notes) => {
        const { container } = renderNotes(notes);

        expect(screen.queryByText("NOTAS DEL COACH")).toBeNull();
        expect(container.querySelector(".wod-detail-notes")).toBeNull();
      },
    );
  });

  it("hides the public registration CTA for visitors", () => {
    const markup = renderDetail(
      <PublicWodDetail selectedWod={publicWod} onBack={() => undefined} />,
    );

    expect(markup).toContain("Engine Builder");
    expect(markup).toContain("For Time");
    expect(markup).toContain("Time cap");
    expect(markup).toContain("10 min");
    expect(markup).toContain("5 rondas");
    expect(markup).not.toContain("ciclos");
    expect(markup).not.toContain("límite");
    expect(markup.indexOf("Back Squat")).toBeLessThan(markup.indexOf("Run"));
    expect(markup).toContain('class="wod-detail-primary">10</span>');
    expect(markup).toContain("60 kg");
    expect(markup).toContain('class="wod-detail-primary">400 m</span>');
    expect(markup).toContain("120 s");
    expect(markup).not.toContain("Registrar resultado");
    expect(markup).not.toContain("/my-wod-results/new");
  });

  it("shows the public registration CTA for authenticated users", () => {
    authState.isAuthenticated = true;

    const markup = renderDetail(
      <PublicWodDetail selectedWod={publicWod} onBack={() => undefined} />,
    );

    expect(markup).toContain("Registrar resultado");
    expect(markup).toContain('class="wod-detail-register"');
    expect(markup).toContain('href="/my-wod-results/new?wodId=17"');
  });

  it("keeps the personal registration route and CTA for the owner", () => {
    authState.isAuthenticated = true;

    const markup = renderDetail(
      <MyWodDetail selectedWod={wod} onBack={() => undefined} />,
    );

    expect(markup).toContain("MI ENTRENAMIENTO");
    expect(markup).toContain("Registrar resultado");
    expect(markup).toContain('class="wod-detail-register"');
    expect(markup).toContain('href="/my-wod-results/new?wodId=17"');
  });

  it("makes an AMRAP prescription immediately readable as recurring work", () => {
    const cindy: WodAggregateResponse = {
      ...publicWod,
      name: "Cindy",
      version: {
        ...publicWod.version,
        type: "AMRAP",
        rounds: null,
        timeCapSeconds: 1200,
      },
      composition: [
        {
          ...publicWod.composition[0],
          exerciseName: "Pull-ups",
          reps: 5,
        },
        {
          ...publicWod.composition[1],
          exerciseName: "Push-ups",
          reps: 10,
          distanceM: null,
          durationSeconds: null,
        },
        {
          ...publicWod.composition[1],
          id: 3,
          position: 3,
          exerciseName: "Air Squats",
          reps: 15,
          distanceM: null,
          durationSeconds: null,
        },
      ],
    };

    const markup = renderDetail(
      <PublicWodDetail selectedWod={cindy} onBack={() => undefined} />,
    );

    expect(markup).toContain("Cindy");
    expect(markup).toContain("AMRAP");
    expect(markup).toContain("20 min");
    expect(markup).not.toContain("de trabajo");
    expect(markup).toContain('class="wod-detail-primary">5</span>');
    expect(markup).toContain('class="wod-detail-primary">10</span>');
    expect(markup).toContain('class="wod-detail-primary">15</span>');
    expect(markup.indexOf("Pull-ups")).toBeLessThan(markup.indexOf("Push-ups"));
    expect(markup.indexOf("Push-ups")).toBeLessThan(markup.indexOf("Air Squats"));
  });

  it("keeps non-repetition prescriptions for EMOM without inventing a cycle", () => {
    const emom: WodAggregateResponse = {
      ...publicWod,
      version: {
        ...publicWod.version,
        type: "EMOM",
        rounds: null,
        timeCapSeconds: 600,
      },
      composition: [
        {
          ...publicWod.composition[1],
          reps: null,
          distanceM: 200,
          durationSeconds: 45,
        },
      ],
    };

    const markup = renderDetail(
      <PublicWodDetail selectedWod={emom} onBack={() => undefined} />,
    );

    expect(markup).toContain("EMOM");
    expect(markup).toContain('class="wod-detail-primary">200 m</span>');
    expect(markup).toContain("45 s");
    expect(markup).not.toContain("ciclos");
    expect(markup).not.toContain("rondas");
    expect(markup).toContain("10 min");
    expect(markup).not.toContain("límite");
    expect(markup).not.toContain("Time cap");
  });

  it("uses one highlighted column for distance, calories, duration, and repetitions", () => {
    const mixedWork: WodAggregateResponse = {
      ...publicWod,
      composition: [
        {
          ...publicWod.composition[0],
          exerciseName: "Sled Push",
          reps: null,
          distanceM: 50,
          weightKg: 202,
        },
        {
          ...publicWod.composition[1],
          exerciseName: "Row",
          distanceM: null,
          durationSeconds: null,
          calories: 20,
        },
        {
          ...publicWod.composition[1],
          id: 3,
          exerciseName: "Plank",
          distanceM: null,
          durationSeconds: 60,
          calories: null,
        },
        {
          ...publicWod.composition[0],
          id: 4,
          exerciseName: "Thruster",
          reps: 21,
          weightKg: 43,
          prescriptions: [
            { variant: "MEN", weightKg: 45.359 },
            { variant: "WOMEN", weightKg: 29.484 },
          ],
        },
      ],
    };

    const markup = renderDetail(
      <PublicWodDetail selectedWod={mixedWork} onBack={() => undefined} />,
    );

    expect(markup).toContain('class="wod-detail-primary">50 m</span>');
    expect(markup).toContain('class="wod-detail-primary">20 cal</span>');
    expect(markup).toContain('class="wod-detail-primary">60 s</span>');
    expect(markup).toContain('class="wod-detail-primary">21</span>');
    expect(markup).toContain("202 kg");
    expect(markup).toContain("43 kg");
    expect(markup).toContain("Hombres 45.359 kg");
    expect(markup).toContain("Mujeres 29.484 kg");
    expect(markup.match(/>50 m</g)).toHaveLength(1);
    expect(markup.match(/>20 cal</g)).toHaveLength(1);
    expect(markup.match(/>60 s</g)).toHaveLength(1);
  });

  describe("blackboard rep scheme", () => {
    const item = (
      id: number,
      exerciseName: string,
      reps: number,
      extra: Partial<WodAggregateResponse["composition"][number]> = {},
    ): WodAggregateResponse["composition"][number] => ({
      id,
      wodVersionId: 22,
      exerciseId: id,
      exerciseName,
      position: id,
      reps,
      weightKg: null,
      distanceM: null,
      durationSeconds: null,
      calories: null,
      prescriptions: [],
      ...extra,
    });

    const withComposition = (
      composition: WodAggregateResponse["composition"],
      version: Partial<WodAggregateResponse["version"]> = {},
    ): WodAggregateResponse => ({
      ...publicWod,
      version: { ...publicWod.version, ...version },
      composition,
    });

    it("writes an Annie-style WOD as one rep line and each movement once", () => {
      const annie = withComposition(
        [50, 40, 30, 20, 10].flatMap((reps, block) => [
          item(block * 2 + 1, "Double Under", reps),
          item(block * 2 + 2, "Sit-up", reps),
        ]),
      );

      const markup = renderDetail(
        <PublicWodDetail selectedWod={annie} onBack={() => undefined} />,
      );

      expect(toText(markup)).toContain("50 - 40 - 30 - 20 - 10");
      expect(markup.match(/Double Under/g)).toHaveLength(1);
      expect(markup.match(/Sit-up/g)).toHaveLength(1);
      expect(markup.indexOf("Double Under")).toBeLessThan(
        markup.indexOf("Sit-up"),
      );
      expect(markup).not.toContain("wod-detail-primary");
    });

    it("shows the weight next to the movement in a Fran-style WOD", () => {
      const fran = withComposition(
        [21, 15, 9].flatMap((reps, block) => [
          item(block * 2 + 1, "Thruster", reps, {
            weightKg: 43,
            prescriptions: [
              { variant: "MEN", weightKg: 43.09 },
              { variant: "WOMEN", weightKg: 29.48 },
            ],
          }),
          item(block * 2 + 2, "Pull-up", reps),
        ]),
      );

      const markup = renderDetail(
        <PublicWodDetail selectedWod={fran} onBack={() => undefined} />,
      );

      expect(toText(markup)).toContain("21 - 15 - 9");
      expect(markup).toMatch(/Thruster<\/span><span[^>]*>43 \/ 29 kg/);
      expect(markup.match(/Thruster/g)).toHaveLength(1);
    });

    it("falls back to the plain list when blocks differ in order or reps", () => {
      const differentOrder = withComposition([
        item(1, "Double Under", 50),
        item(2, "Sit-up", 50),
        item(3, "Sit-up", 40),
        item(4, "Double Under", 40),
      ]);
      const differentReps = withComposition([
        item(1, "Double Under", 50),
        item(2, "Sit-up", 40),
        item(3, "Double Under", 30),
        item(4, "Sit-up", 30),
      ]);

      for (const wodToRender of [differentOrder, differentReps]) {
        const markup = renderDetail(
          <PublicWodDetail selectedWod={wodToRender} onBack={() => undefined} />,
        );

        expect(markup).toContain("wod-detail-primary");
        expect(markup).not.toContain("wod-detail-scheme");
      }
    });

    it("uses the singular for a single round", () => {
      const markup = renderDetail(
        <PublicWodDetail
          selectedWod={withComposition(wod.composition, { rounds: 1 })}
          onBack={() => undefined}
        />,
      );

      expect(markup).toContain("1 ronda");
      expect(markup).not.toContain("1 rondas");
    });

    it("shows no structure text when there is neither duration nor rounds", () => {
      for (const type of ["FOR_TIME", "AMRAP"] as const) {
        const markup = renderDetail(
          <PublicWodDetail
            selectedWod={withComposition(wod.composition, {
              type,
              timeCapSeconds: null,
              rounds: null,
            })}
            onBack={() => undefined}
          />,
        );

        expect(markup).not.toContain("wod-detail-structure");
        expect(markup).not.toContain("Time cap");
      }
    });

    it("does not show a Time cap — placeholder", () => {
      const markup = renderDetail(
        <PublicWodDetail
          selectedWod={withComposition(wod.composition, {
            timeCapSeconds: null,
            rounds: null,
          })}
          onBack={() => undefined}
        />,
      );

      expect(markup).not.toContain("Time cap —");
    });

    it("renders one span per rep number with a full aria-label", () => {
      const annie = withComposition(
        [50, 40, 30, 20, 10].flatMap((reps, block) => [
          item(block * 2 + 1, "Double Under", reps),
          item(block * 2 + 2, "Sit-up", reps),
        ]),
        { timeCapSeconds: null, rounds: null },
      );

      const markup = renderDetail(
        <PublicWodDetail selectedWod={annie} onBack={() => undefined} />,
      );
      const scheme = markup.match(
        /<p class="wod-detail-scheme"[^>]*>.*?<\/p>/,
      )?.[0];

      expect(scheme).toContain('aria-label="50-40-30-20-10"');
      expect(scheme?.match(/<span aria-hidden="true">/g)).toHaveLength(5);
      expect(scheme).toContain('<span aria-hidden="true">10</span>');
    });

    describe("copied text", () => {
      async function copiedText(wodToCopy: WodAggregateResponse) {
        const writeText = vi.fn().mockResolvedValue(undefined);

        Object.defineProperty(navigator, "clipboard", {
          configurable: true,
          value: { writeText },
        });

        render(
          <WodDetailLayout
            selectedWod={wodToCopy}
            onBack={() => undefined}
            eyebrow="WOD"
          />,
        );

        fireEvent.click(screen.getByRole("button", { name: "Copiar WOD" }));
        await screen.findByText("WOD copiado");

        return writeText.mock.calls[0][0] as string;
      }

      it("copies an Annie-style WOD with its rep scheme", async () => {
        const annie = withComposition(
          [50, 40, 30, 20, 10].flatMap((reps, block) => [
            item(block * 2 + 1, "Double Under", reps),
            item(block * 2 + 2, "Sit-up", reps),
          ]),
          { timeCapSeconds: null, rounds: null },
        );

        expect(await copiedText({ ...annie, name: "Annie" })).toBe(
          [
            "Annie",
            "FOR TIME",
            "50-40-30-20-10",
            "- Double Under",
            "- Sit-up",
          ].join("\n"),
        );
      });

      it("copies a Cindy-style AMRAP one line per element", async () => {
        const cindy = withComposition(
          [
            item(1, "Pull-ups", 5),
            item(2, "Push-ups", 10),
            item(3, "Air Squats", 15),
          ],
          { type: "AMRAP", timeCapSeconds: 1200, rounds: null },
        );

        expect(await copiedText({ ...cindy, name: "Cindy" })).toBe(
          [
            "Cindy",
            "AMRAP · 20 min",
            "5 Pull-ups",
            "10 Push-ups",
            "15 Air Squats",
          ].join("\n"),
        );
      });

      it("ends the copied text with the coach notes, keeping their line breaks", async () => {
        const text = await copiedText(
          withComposition(publicWod.composition, {
            notes: "Escala a 30/20 kg\nRing rows en vez de pull-ups",
          }),
        );

        expect(text.endsWith(
          [
            "400 m Run (120 s)",
            "Notas del coach:",
            "Escala a 30/20 kg",
            "Ring rows en vez de pull-ups",
          ].join("\n"),
        )).toBe(true);
      });

      it.each([null, undefined, "", "   "])(
        "does not add coach notes to the copied text when notes are %j",
        async (notes) => {
          const text = await copiedText(
            withComposition(publicWod.composition, { notes }),
          );

          expect(text).not.toContain("Notas del coach");
          expect(text.endsWith("400 m Run (120 s)")).toBe(true);
        },
      );

      it("puts the weight in parentheses next to a scheme movement", async () => {
        const fran = withComposition(
          [21, 15, 9].flatMap((reps, block) => [
            item(block * 2 + 1, "Thruster", reps, {
              prescriptions: [
                { variant: "MEN", weightKg: 43.09 },
                { variant: "WOMEN", weightKg: 29.48 },
              ],
            }),
            item(block * 2 + 2, "Pull-up", reps),
          ]),
          { timeCapSeconds: null, rounds: null },
        );

        expect(await copiedText(fran)).toContain("- Thruster (43 / 29 kg)");
      });
    });
  });

  it("copies the complete WOD as plain text and confirms after the operation completes", async () => {
    let resolveCopy: (() => void) | undefined;
    const writeText = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          resolveCopy = resolve;
        }),
    );

    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });

    render(
      <WodDetailLayout
        selectedWod={publicWod}
        onBack={() => undefined}
        eyebrow="WOD"
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Copiar WOD" }));

    expect(writeText).toHaveBeenCalledWith(
      [
        "Engine Builder",
        "FOR TIME · Time cap 10 min · 5 rondas",
        "10 Back Squat (60 kg)",
        "400 m Run (120 s)",
      ].join("\n"),
    );
    expect(screen.queryByText("WOD copiado")).toBeNull();

    resolveCopy?.();

    expect((await screen.findByText("WOD copiado")).getAttribute("role")).toBe("status");
  });

  it("shows a failure message when copying the WOD is rejected", async () => {
    const writeText = vi.fn().mockRejectedValue(new Error("Denied"));

    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });

    render(
      <WodDetailLayout
        selectedWod={publicWod}
        onBack={() => undefined}
        eyebrow="WOD"
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Copiar WOD" }));

    const feedback = await screen.findByText("No se pudo copiar el WOD.");

    expect(feedback.getAttribute("role")).toBe("status");
    expect(screen.queryByText("WOD copiado")).toBeNull();

    await waitFor(() => {
      expect(writeText).toHaveBeenCalled();
    });
  });

  describe("share WOD", () => {
    const expectedUrl = () =>
      `${window.location.origin}${window.location.pathname}?wodId=${publicWod.id}`;

    function setShare(share: unknown) {
      Object.defineProperty(navigator, "share", {
        configurable: true,
        value: share,
      });
    }

    function setClipboard(writeText: unknown) {
      Object.defineProperty(navigator, "clipboard", {
        configurable: true,
        value: writeText === undefined ? undefined : { writeText },
      });
    }

    function renderShareable() {
      render(
        <WodDetailLayout
          selectedWod={publicWod}
          onBack={() => undefined}
          eyebrow="WOD"
        />,
      );

      fireEvent.click(screen.getByRole("button", { name: "Compartir WOD" }));
    }

    afterEach(() => {
      setShare(undefined);
      setClipboard(undefined);
    });

    it("shows the share button next to the copy button", () => {
      render(
        <WodDetailLayout
          selectedWod={publicWod}
          onBack={() => undefined}
          eyebrow="WOD"
        />,
      );

      const share = screen.getByRole("button", { name: "Compartir WOD" });
      const copy = screen.getByRole("button", { name: "Copiar WOD" });

      expect(
        share.compareDocumentPosition(copy) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
    });

    it("opens the native share menu with the WOD link when it exists", async () => {
      const share = vi.fn().mockResolvedValue(undefined);
      const writeText = vi.fn();
      setShare(share);
      setClipboard(writeText);

      renderShareable();

      await waitFor(() => {
        expect(share).toHaveBeenCalledWith({
          title: "Engine Builder",
          text: "Engine Builder · WOD Explorer",
          url: expectedUrl(),
        });
      });
      expect(share.mock.calls[0][0].url.endsWith("?wodId=17")).toBe(true);
      expect(writeText).not.toHaveBeenCalled();
      expect(screen.queryByRole("status")).toBeNull();
    });

    it("copies the link and confirms it when the native menu does not exist", async () => {
      const writeText = vi.fn().mockResolvedValue(undefined);
      setClipboard(writeText);

      renderShareable();

      expect((await screen.findByText("Enlace copiado")).getAttribute("role")).toBe(
        "status",
      );
      expect(writeText).toHaveBeenCalledWith(expectedUrl());
    });

    it("shows no message when the user closes the native menu", async () => {
      const share = vi
        .fn()
        .mockRejectedValue(new DOMException("Cancelled", "AbortError"));
      const writeText = vi.fn();
      setShare(share);
      setClipboard(writeText);

      renderShareable();

      await waitFor(() => {
        expect(share).toHaveBeenCalled();
      });
      await Promise.resolve();

      expect(writeText).not.toHaveBeenCalled();
      expect(screen.queryByRole("status")).toBeNull();
    });

    it("falls back to copying the link when the native menu fails", async () => {
      setShare(vi.fn().mockRejectedValue(new Error("NotAllowedError")));
      const writeText = vi.fn().mockResolvedValue(undefined);
      setClipboard(writeText);

      renderShareable();

      expect(await screen.findByText("Enlace copiado")).toBeTruthy();
      expect(writeText).toHaveBeenCalledWith(expectedUrl());
    });

    it("reports when the link cannot be copied", async () => {
      renderShareable();

      expect(await screen.findByText("No se pudo copiar el enlace.")).toBeTruthy();

      cleanup();
      setClipboard(vi.fn().mockRejectedValue(new Error("Denied")));

      renderShareable();

      expect(await screen.findByText("No se pudo copiar el enlace.")).toBeTruthy();
    });
  });
});
