import { describe, it, expect } from "vitest";
import { formatBRL, displayPreco } from "../src/lib/precos";
import type { Produto } from "../src/lib/types";

describe("formatBRL", () => {
  it("formats integers", () => {
    expect(formatBRL(30)).toBe("R$ 30,00");
  });

  it("formats decimals with comma", () => {
    expect(formatBRL(5.9)).toBe("R$ 5,90");
  });

  it("pads two decimal places", () => {
    expect(formatBRL(17.9)).toBe("R$ 17,90");
  });
});

describe("displayPreco", () => {
  it("formats single price", () => {
    const p: Produto = { id: "x", nome: "x", preco: 12, imagens: [] };
    expect(displayPreco(p)).toBe("R$ 12,00");
  });

  it("shows range for variantes", () => {
    const p: Produto = {
      id: "biscoitos",
      nome: "Biscoitos",
      variantes: [
        { tamanho: "P", preco: 15 },
        { tamanho: "M", preco: 20 },
        { tamanho: "G", preco: 25 },
      ],
      imagens: [],
    };
    expect(displayPreco(p)).toBe("a partir de R$ 15,00");
  });

  it("returns empty string when no price is available", () => {
    const p: Produto = { id: "x", nome: "x", imagens: [] };
    expect(displayPreco(p)).toBe("");
  });
});
