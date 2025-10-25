import Footer from "@/components/Footer";
import Header from "../components/Header";
import HomeCoinTable from "../components/Home_Table_Relevantes.tsx";
import HomeTrendTable from "../components/Home_Table_Tendencia";
import React, { useState } from "react";

export default function Home() {

   const [activeTab, setActiveTab] = useState<"relevancia" | "tendencia">("relevancia");

  const coins = [
    {
      coin_id: "1",
      image: "https://coin-images.coingecko.com/coins/images/1/large/bitcoin.png?169…",
      name: "Bitcoin",
      symbol: "BTC",
      currentPrice: 67345.21,
      PriceChange24h: 2.34,
      totalVolume: 984000000,
      marketCap: 2194925940894,
      marketCapRank: 1,
    },
    {
      coin_id: "2",
      image: "https://coin-images.coingecko.com/coins/images/279/large/ethereum.png?…",
      name: "Ethereum",
      symbol: "ETH",
      currentPrice: 2431.12,
      PriceChange24h: -1.12,
      totalVolume: 340000000,
      marketCap: 2194925946973,
      marketCapRank: 2,
    },
  ];

  return (
    <>
      <Header />
        <div className="tab-buttons">
          <button
            className={activeTab === "relevancia" ? "tab active" : "tab"}
            onClick={() => {setActiveTab("relevancia"); console.log("mudou pra relevantes ")}}
          >
            Relevancia
          </button>

          <button
            className={activeTab === "tendencia" ? "tab active" : "tab"}
            onClick={() => {setActiveTab("tendencia"); console.log("mudou pra tendencia")}}
          >
            Tendencia
          </button>
        </div>

        {/* aqui vai renderizar de acordo com a condição */}
        {activeTab === "relevancia" ? (
          <HomeCoinTable coins={coins} />
        ) : (
          <HomeTrendTable coins={coins} />
        )}
      
      <Footer />
    </>
  );
}