import React from "react";
import type { OHLCData } from "../types/Coin";

/**
 * Chart.tsx
 * Recebe os dados históricos e mostra um preview.
 * Substituir futuramente com o grafico certo
 */

interface ChartProps {
  data: OHLCData[];
}

const Chart: React.FC<ChartProps> = ({ data }) => {
  return (
    <div className="border rounded-md bg-gray-50 p-4 text-gray-800 text-sm text-center">
      <p className="mb-2 font-semibold">📊 Gráfico de velas (placeholder)</p>
      {data && data.length > 0 ? (
        <>
          <p>{data.length} pontos de dados recebidos</p>
          <pre className="bg-gray-900 text-green-300 text-xs text-left p-2 mt-2 rounded overflow-x-auto">
            {JSON.stringify(data.slice(0, 2), null, 2)}
          </pre>
        </>
      ) : (
        <p>Nenhum dado carregado ainda.</p>
      )}
    </div>
  );
};

export default Chart;