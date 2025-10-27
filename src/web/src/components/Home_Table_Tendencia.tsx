import Footer from "@/components/Footer"; 
import Header from "../components/Header";
import HomeCoinTable from "../components/Home_Table_Relevantes";
import HomeTrendTable from "../components/Home_Table_Tendencia";
import React, { useState } from "react";
import "@/styles/global.css";

export default function Home() {
  // 🔹 Inicia em "tendencia" para já carregar dados ao abrir
  const [activeTab, setActiveTab] = useState<"relevancia" | "tendencia">("tendencia");

  return (
    <>
      <Header />

      <div className="tab-buttons text-white text-center mt-6 mb-6">
        <button
          className={`mx-2 px-4 py-2 rounded-md font-semibold uppercase tracking-wide transition-all duration-200 ${
            activeTab === "relevancia"
              ? "bg-[var(--accent-pink)] text-white shadow-lg scale-105"
              : "bg-[var(--panel)] text-gray-300 hover:bg-[var(--accent-pink)] hover:text-white"
          }`}
                  onClick={() => {
                      setActiveTab("relevancia");
                      console.log(" Mudando para aba Relevância");
                  }}
        >
          Relevância
        </button>

        <button
                  className={`mx-2 px-4 py-2 rounded-md font-semibold uppercase tracking-wide transition-all duration-200 ${activeTab === "tendencia"
                          ? "bg-[var(--accent-pink)] text-white shadow-lg scale-105"
                          : "bg-[var(--panel)] text-gray-300 hover:bg-[var(--accent-pink)] hover:text-white"
                      }`}
                  onClick={() => {
                      setActiveTab("tendencia");
                      console.log(" Mudando para aba Tendência");
                  }}
        >
          Tendência
        </button>
      </div>

      <main className="min-h-screen px-6 flex flex-col items-center">
        {activeTab === "relevancia" ? <HomeCoinTable /> : <HomeTrendTable />}
      </main>

      <Footer />
    </>
  );
}