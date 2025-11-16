import Footer from "../components/Footer";
import Header from "../components/Header";
import HomeCoinTable from "../components/Home_Table_Relevantes";
import HomeTrendTable from "../components/Home_Table_Tendencia";
import React, { useEffect, useState } from "react";
import { Filters } from "../types/Filter";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import SearchBar from "../components/SearchBar";
import Checkbox from "expo-checkbox";
import { getCoins } from "../api/api";
import { CoinData } from "@/types/Coin";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"relevancia" | "tendencia">("relevancia");

  const [data, setData] = useState<CoinData[]>([]);
  const [sortedData, setSortedData] = useState<CoinData[]>([]);
  const [order, setOrder] = useState<"asc" | "desc">("desc");
    const [sortField, setSortField] = useState<"default" | "price" | "alpha" | "volume" | "change24h">("default");

  const [filters, setFilters] = useState<Filters>({
        name: "",
        minPrice: "",
        maxPrice: "",
        min24h: "",
        max24h: "",
        sortOrder: "asc",
  });

    const filteredData = data.filter((coin) => {
        const nameMatch = coin.name.toLowerCase().includes(filters.name.toLowerCase());

        const price = coin.current_price ?? 0;
        const change24h = coin.price_change_percentage_24h ?? 0;

        const priceMatch =
            (!filters.minPrice || price >= parseFloat(filters.minPrice)) &&
            (!filters.maxPrice || price <= parseFloat(filters.maxPrice));

        const changeMatch =
            (!filters.min24h || change24h >= parseFloat(filters.min24h)) &&
            (!filters.max24h || change24h <= parseFloat(filters.max24h));

        return nameMatch && priceMatch && changeMatch;
    });

    useEffect(() => {
        const load = async () => {
            try {
                const list = await getCoins();
                setData(list);
                setSortedData(list);
            } catch (err) {
                console.error("Erro ao carregar moedas:", err);
            }
        };
        load();
    }, []);


    function toggleOrder() {
        setOrder(order === "asc" ? "desc" : "asc");
    }

    function sortBy(field: keyof CoinData) {
        const sorted = [...filteredData].sort((a, b) => {
            const aVal = a[field];
            const bVal = b[field];

            if (typeof aVal === "string" && typeof bVal === "string") {
                return order === "asc"
                    ? aVal.localeCompare(bVal)
                    : bVal.localeCompare(aVal);
            }

            if (typeof aVal === "number" && typeof bVal === "number") {
                return order === "asc" ? aVal - bVal : bVal - aVal;
            }

            return 0;
        });

        setSortedData(sorted);
    }


  return (
    <View style={styles.container}>

      
      <Header />

      
      <SearchBar />

          
      {/* TABS */}
      <View style={styles.tabButtons}>
              <TouchableOpacity onPress={() => {
                  setActiveTab("relevancia");
                  setSortField("default");
              }}>
          <Text style={styles.tabText}>Relevância</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setActiveTab("tendencia")}>
          <Text style={styles.tabText}>Tendência</Text>
        </TouchableOpacity>
      </View>
          <Text style={styles.filterText}>Ordenar por:</Text>
          <View style={styles.filterGroup}>
             

              <TouchableOpacity style={styles.btn} onPress={() => { setSortField("price"); sortBy("current_price"); }}>
                  <Text style={styles.btnText}>Preço</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.btn} onPress={() => { setSortField("alpha"); sortBy("name"); }}>
                  <Text style={styles.btnText}>A-Z</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.btn} onPress={() => { setSortField("volume"); sortBy("total_volume"); }}>
                  <Text style={styles.btnText}>Volume</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.btn} onPress={() => { setSortField("change24h"); sortBy("price_change_percentage_24h"); }}>
                  <Text style={styles.btnText}>24h %</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.btn} onPress={toggleOrder}>
                  <Text style={styles.btnText}>{order === "asc" ? "⬆️" : "⬇️"}</Text>
              </TouchableOpacity>
          </View>


      {/* TABELA PRINCIPAL */}
      <View style={styles.content}>
        {activeTab === "relevancia" ? (
                  <HomeCoinTable coins={sortedData} />
        ) : (
                  <HomeTrendTable coins={sortedData} sortField={sortField} />
        )}
      </View>

      <Footer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "0D1C3A",
  },
  tabButtons: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 20,
  },
  tabText: {
    color: "#fff",
    fontSize: 18,
  },
  filterText: {
      color: "#fff",
      fontSize: 14,
      marginLeft: 10,
  },
  content: {
    flex: 1,
    alignItems: "center",
  },
  filterGroup: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 10,
        padding: 10,
      justifyContent: "space-between",
    },
    btn: {
        backgroundColor: "#222",
        paddingVertical: 6,
        paddingHorizontal: 10,
        borderRadius: 6,
        borderColor: "#FF2BD1",
    },
  btnText: {
      color: "#fff",
      opacity: 0.8,
      padding: 4,
  }
});