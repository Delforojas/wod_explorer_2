import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { MemoryRouter } from "react-router-dom";
import Footer from "../components/layout/Footer";

function renderFooter() {
  return renderToStaticMarkup(
    <MemoryRouter>
      <Footer isAuthenticated={false} />
    </MemoryRouter>,
  );
}

describe("footer social links", () => {
  it("preserves the social link destinations", () => {
    const markup = renderFooter();

    expect(markup).toContain('href="https://www.linkedin.com/in/delfinrojas/"');
    expect(markup).toContain('href="https://github.com/Delforojas"');
    expect(markup).toContain('href="https://delforojas.es"');
    expect(markup).toContain('href="mailto:delfinrojasespina@email.com"');
  });

  it("links to the public information pages without rendering unrelated legal placeholders", () => {
    const markup = renderFooter();

    expect(markup).toContain('href="/about"');
    expect(markup).toContain("Sobre WOD Explorer");
    expect(markup).toContain('href="/privacy"');
    expect(markup).toContain("Privacidad");
    expect(markup).toContain('href="/legal"');
    expect(markup).toContain("Aviso legal");
    expect(markup).not.toContain("Política de cookies");
  });

  it("renders the tagline with an accent, the cookies button and the social band", () => {
    const markup = renderFooter();

    expect(markup).toContain("Entrena. Registra. <span>Supérate.</span>");
    expect(markup).toContain("Configurar cookies");
    expect(markup).toMatch(/<button[^>]*>.*Configurar cookies<\/button>/);
    expect(markup).toContain('aria-label="Redes de Delfín Rojas"');
    expect(markup).toContain('aria-label="Información de WOD Explorer"');
  });

  it("keeps the four networks in every marquee copy, in the same order", () => {
    const markup = renderFooter();
    const groups = markup.split('class="delfo-footer__band-group"').slice(1);

    expect(groups.length).toBeGreaterThan(1);

    for (const group of groups) {
      const labels = [
        ...group.matchAll(/<span class="delfo-footer__social-label">(\w+)</g),
      ]
        .map((match) => match[1])
        .slice(0, 4);

      expect(labels).toEqual(["LINKEDIN", "GITHUB", "PORTFOLIO", "CONTACTO"]);
    }
  });

  it("exposes only the first marquee copy to assistive tech and Tab", () => {
    const markup = renderFooter();
    const [firstGroup, ...copies] = markup
      .split("</nav>")[0]
      .split('class="delfo-footer__band-group"')
      .slice(1);

    expect(firstGroup).toContain('href="https://delforojas.es"');
    expect(firstGroup).not.toMatch(/^ aria-hidden/);
    expect(firstGroup).not.toContain('tabindex="-1"');

    expect(copies.length).toBeGreaterThan(0);

    for (const copy of copies) {
      expect(copy).toMatch(/^ aria-hidden="true"/);
      expect(copy.match(/<a /g)).toHaveLength(4);
      expect(copy.match(/tabindex="-1"/g)).toHaveLength(4);
    }
  });
});
