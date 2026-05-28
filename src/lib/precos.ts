import type { Produto } from "./types";

export function formatBRL(value: number): string {
  return `R$ ${value.toFixed(2).replace(".", ",")}`;
}

export function displayPreco(p: Produto): string {
  if (p.preco !== undefined) return formatBRL(p.preco);
  if (p.variantes && p.variantes.length > 0) {
    const min = Math.min(...p.variantes.map((v) => v.preco));
    return `a partir de ${formatBRL(min)}`;
  }
  return "";
}
