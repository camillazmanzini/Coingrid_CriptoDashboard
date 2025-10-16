const base = import.meta.env.VITE_API_BASE_URL;

export async function getCoins() {
    const res = await fetch(`${base}/Coins`);
    return res.json();
}