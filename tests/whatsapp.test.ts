import { describe, it, expect } from "vitest";
import { buildWhatsAppUrl, buildMensagemProduto } from "../src/lib/whatsapp";

describe("buildWhatsAppUrl", () => {
  it("builds wa.me link with encoded message", () => {
    const url = buildWhatsAppUrl("5511999998888", "Olá Dri!");
    expect(url).toBe("https://wa.me/5511999998888?text=Ol%C3%A1%20Dri!");
  });

  it("strips non-digit characters from the phone number", () => {
    const url = buildWhatsAppUrl("+55 (11) 99999-8888", "oi");
    expect(url).toBe("https://wa.me/5511999998888?text=oi");
  });

  it("falls back to a default message when none is provided", () => {
    const url = buildWhatsAppUrl("5511999998888", "");
    expect(url).toBe("https://wa.me/5511999998888");
  });
});

describe("buildMensagemProduto", () => {
  it("includes product name and formatted price", () => {
    const msg = buildMensagemProduto("Trufinha 3D", 12);
    expect(msg).toBe(
      'Olá Dri! Vi o "Trufinha 3D" (R$ 12,00) no site e gostaria de um orçamento.'
    );
  });

  it("omits price when product has variantes (price not fixed)", () => {
    const msg = buildMensagemProduto("Biscoitos", undefined);
    expect(msg).toBe(
      'Olá Dri! Vi o "Biscoitos" no site e gostaria de um orçamento.'
    );
  });
});
