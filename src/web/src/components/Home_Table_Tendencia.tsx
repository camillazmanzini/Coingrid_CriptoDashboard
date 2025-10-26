import "../styles/global.css";
import "../styles/Header.css";
import "../styles/Profile.css";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getCoins } from "@/api/api";
import type { CoinData } from "@/types/coin";

export default function HomeTrendTable() {
  const [coins, setCoins] = useState<CoinData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCoins = async () => {
      try {
        const data = await getCoins();

        // 🔹 Ordena por maior variação 24h (tendência)
        const sorted = [...data].sort(
          (a, b) =>
            (b.price_change_percentage_24h ?? 0) -
            (a.price_change_percentage_24h ?? 0)
        );

        setCoins(sorted);
      } catch (error) {
        console.error("❌ Erro ao carregar moedas (tendência):", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCoins();
  }, []);

  if (loading) {
    return (
      <p className="text-center text-gray-400 animate-pulse mt-10">
        ⏳ Carregando tendências...
      </p>
    );
  }

  // 🔹 Filtra apenas moedas com identificador válido
  const validCoins = coins.filter(
    (c) => (c as any).coin_id || c.id || (c as any)._id
  );

  return (
    <div className="Grid text-white font-[var(--font-body)]">
      {validCoins.map((coin) => {
        // ✅ Sempre prioriza coin_id (backend usa esse campo)
        const coinId = (coin as any).coin_id ?? coin.id ?? "";
        if (!coinId) return null;

        console.log("➡️ Navegando para /coin/", coinId);

        return (
          <Link
            to={`/coin/${coinId}`}
            className="nav-btn home-inline"
            key={coinId}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <ul>
              <li>
                <strong>{coin.market_cap_rank}</strong>{" "}
                <img
                  src={coin.image}
                  alt={coin.name}
                  width={24}
                  style={{ verticalAlign: "middle", marginRight: 5 }}
                />
                <strong>{coin.name}</strong>{" "}
                ({coin.symbol?.toUpperCase()}) • $
                {coin.current_price?.toFixed(2)} •{" "}
                <span
                  className={
                    coin.price_change_percentage_24h >= 0
                      ? "text-pos"
                      : "text-neg"
                  }
                >
                  {coin.price_change_percentage_24h?.toFixed(2)}%
                </span>{" "}
                • {coin.market_cap?.toLocaleString("en-US")}
              </li>
            </ul>
          </Link>
        );
      })}
    </div>
  );
}