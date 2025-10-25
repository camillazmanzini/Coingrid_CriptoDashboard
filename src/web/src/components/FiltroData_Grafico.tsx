import React, { useState } from "react";
import Chart from "@components/Chart";
import { getCoinHistory } from "@/api/api";
import type { OHLCData } from "@/types/coin";

interface FiltroDataGraficoProps {
  coinId: string;
}

const FiltroData_Grafico: React.FC<FiltroDataGraficoProps> = ({ coinId }) => {
  const [timeframe, setTimeframe] = useState("7d");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<OHLCData[]>([]);

  const timeframes = ["1d", "7d", "30d", "3m", "1y"];

  const handleSelect = async (selected: string) => {
    setTimeframe(selected);
    setLoading(true);

    try {
      const result = await getCoinHistory(coinId, selected);
      setData(result.flatMap((coin: any) => coin.ohlc || [])); 
    } catch (error) {
      console.error("Erro ao buscar histórico:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full p-4 bg-white rounded-md shadow-md text-gray-900">
      <h2 className="text-lg font-semibold mb-3 text-center">
        Histórico da moeda: {coinId.toUpperCase()}
      </h2>

      <div className="flex flex-row justify-center gap-3 mb-4">
        {timeframes.map((tf) => (
          <button
            key={tf}
            onClick={() => handleSelect(tf)}
            className={`px-3 py-1 rounded-md border text-sm font-semibold transition-all duration-150
              ${timeframe === tf ? "bg-blue-600 text-white" : "bg-gray-100 hover:bg-gray-200"}
              ${loading && timeframe === tf ? "opacity-50 cursor-not-allowed" : ""}
            `}
            disabled={loading}
          >
            {tf.toUpperCase()}
          </button>
        ))}
      </div>

      {loading && <p className="text-center text-gray-500">⏳ Carregando dados...</p>}

      {!loading && <Chart data={data} />}
    </div>
  );
};

export default FiltroData_Grafico;