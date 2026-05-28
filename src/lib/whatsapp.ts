export function buildWhatsAppUrl(phone: string, message: string): string {
  const digits = phone.replace(/\D/g, "");
  if (!message) return `https://wa.me/${digits}`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildMensagemProduto(nome: string, preco?: number): string {
  const precoStr =
    preco !== undefined
      ? ` (R$ ${preco.toFixed(2).replace(".", ",")})`
      : "";
  return `Olá Dri! Vi o "${nome}"${precoStr} no site e gostaria de um orçamento.`;
}
