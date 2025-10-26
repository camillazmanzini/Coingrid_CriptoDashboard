import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Header from "@components/Header";
import Footer from "@components/Footer";
import CoinScreenPlaceholder from "@components/CoinScreenPlaceholder";
import FiltroData_Grafico from "@components/FiltroData_Grafico";
// 🔹 Importa o getCoinHistory (faltava)
import { getCoinHistory } from "@/api/api";
import type { CoinData } from "@/types/coin";
import "@/styles/global.css";

export default function CoinScreen() {
  const { id } = useParams<{ id?: string }>();
  const navigate = useNavigate();
  const [coin, setCoin] = useState<CoinData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 🔹 Busca o histórico da moeda (já que /api/PublicData/{id} ainda não existe)
    const fetchCoin = async () => {
      if (!id) return;
      try {
        console.log(`📡 Buscando histórico para ${id}`);
        const history = await getCoinHistory(id, "7d");

        if (!history || !history.length) {
          console.warn("⚠️ Nenhum histórico retornado.");
          navigate("/notfound");
          return;
        }

        // 🔹 Usa o primeiro documento (contém info geral + OHLC)
        const latest = history[0];
        console.log("✅ Histórico retornado:", latest);

        setCoin(latest);
      } catch (error) {
        console.error("❌ Erro ao buscar histórico:", error);
        navigate("/notfound");
      } finally {
        setLoading(false);
      }
    };

    fetchCoin();
  }, [id, navigate]);

  return (
    <>
      <Header />
      <main className="min-h-screen text-white p-6 flex flex-col items-center">
        {loading ? (
          <p className="mt-32 text-gray-400 animate-pulse">
            Carregando dados...
          </p>
        ) : coin ? (
          <>
            <h1 className="text-4xl font-bold mb-2">{coin.name}</h1>
            <p className="text-gray-400 uppercase mb-8">{coin.symbol}</p>
            <p className="text-gray-300 text-sm mb-4">
              💰 Preço atual: ${coin.current_price?.toLocaleString("en-US")}
            </p>

            <CoinScreenPlaceholder coin={coin} />

            {/* Filtro + Gráfico */}
            <div className="w-full max-w-5xl mt-10">
              <FiltroData_Grafico coinId={coin.coin_id ?? coin.id ?? ""} />
            </div>
          </>
        ) : (
          <p>Coin não encontrada.</p>
        )}
      </main>
      <Footer />
    </>
  );
}