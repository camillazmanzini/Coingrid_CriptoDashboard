import React, { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, StyleSheet, Image, TouchableOpacity } from "react-native";
import { RouteProp, useRoute, useNavigation } from "@react-navigation/native";
import type { RootStackParamList } from "../Navigation/AppNavigator";
import { getCoins } from "../api/api";
import Header from "../components/Header";

type CoinScreenRouteProp = RouteProp<RootStackParamList, "Coin_Screen">;

export default function Coin_Screen() {
  const route = useRoute<CoinScreenRouteProp>();
  const navigation = useNavigation();
  const { coinId } = route.params;

  const [coin, setCoin] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const [selectedRange, setSelectedRange] = useState("30d");

  useEffect(() => {
    const load = async () => {
      try {
        const list = await getCoins();
        const found = list.find((c) => c.id === coinId);
        setCoin(found);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [coinId]);

  if (loading || !coin)
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#00FFB2" />
      </View>
    );

  return (
    <View style={styles.container}>
      <Header />

      <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()}>
        <Text style={{ color: "#00FFB2", fontSize: 18 }}>← Voltar</Text>
      </TouchableOpacity>

      <View style={styles.coinHeader}>
        <Image source={{ uri: coin.image }} style={styles.image} />
        <Text style={styles.title}>{coin.name}</Text>
        <Text style={styles.symbol}>{coin.symbol.toUpperCase()}</Text>
      </View>

      <Text style={styles.price}>${coin.current_price?.toFixed(2)}</Text>

      <View style={styles.rangeContainer}>
        {["1d", "7d", "30d", "90d", "1y"].map((r) => (
          <TouchableOpacity
            key={r}
            onPress={() => setSelectedRange(r)}
            style={[styles.rangeButton, selectedRange === r && styles.rangeActive]}
          >
            <Text style={styles.rangeText}>{r}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.chartBox}>
        <Text style={styles.chartText}>Gráfico ({selectedRange}) será carregado aqui…</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  loadingContainer: { flex: 1, justifyContent: "center", alignItems: "center" },

  back: { padding: 16 },

  coinHeader: { alignItems: "center", marginTop: 10 },
  image: { width: 60, height: 60 },
  title: { color: "#fff", fontSize: 22, fontWeight: "bold", marginTop: 8 },
  symbol: { color: "#aaa", fontSize: 16 },

  price: {
    color: "#00FFB2",
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 20,
  },

  rangeContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 12,
    marginTop: 20,
  },
  rangeButton: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: "#1E1E1E",
  },
  rangeActive: {
    backgroundColor: "#00FFB2",
  },
  rangeText: { color: "#fff" },

  chartBox: {
    marginTop: 30,
    padding: 20,
    backgroundColor: "#1a1a1a",
    marginHorizontal: 20,
    borderRadius: 12,
  },
  chartText: { color: "#aaa", textAlign: "center" },
});