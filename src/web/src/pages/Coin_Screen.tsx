import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Header from "@components/Header";
import Footer from "@components/Footer";
import CoinScreenPlaceholder from "@components/CoinScreenPlaceholder"; 
import { getCoinById } from "@/api/api";
import type { CoinData } from "@/types/coin";

export default function CoinScreen() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [coin, setCoin] = useState<CoinData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCoin = async () => {
      try {
        const data: CoinData = await getCoinById(id!);
        if (!data) navigate("/notfound");
        else setCoin(data);
      } catch (error) {
        console.error("Erro ao buscar coin:", error);
        navigate("/notfound");
      } finally {
        setLoading(false);
      }
    };

    fetchCoin();
  }, [id]);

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

            <CoinScreenPlaceholder coin={coin} />
          </>
        ) : (
          <p>Coin não encontrada.</p>
        )}
      </main>

      <Footer />
    </>
  );
}