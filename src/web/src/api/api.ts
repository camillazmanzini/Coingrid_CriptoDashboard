const base = import.meta.env.VITE_API_BASE_URL;
console.log("Base URL =", base);

export async function getCoins() {
  const url = `${base}/PublicData`;
  console.log("Chamando:", url);

  const res = await fetch(url);
  console.log("Status da resposta:", res.status, res.statusText);

  const text = await res.text();
  console.log("Conteúdo bruto:", text.slice(0, 200));

  try {
    return JSON.parse(text);
  } catch {
    throw new Error("Resposta não é JSON! Veja o conteúdo no log acima.");
  }
}

export async function getCoinById(id: string) {
  const url = `${base}/PublicData/${id}`;
  console.log("Chamando:", url);

  const res = await fetch(url);
  if (!res.ok) throw new Error(`Erro HTTP ${res.status}`);

  return res.json();
}