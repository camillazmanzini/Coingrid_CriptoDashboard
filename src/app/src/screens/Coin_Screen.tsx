import React, { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, ScrollView, StyleSheet, Button } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { getCoinHistory } from "../api/api";
import type { CoinData } from "../types/Coin";
import Footer from "../components/Footer";
// import CoinScreenPlaceholder from "../components/CoinScreenPlaceholder"; // se quiser adaptar este também

export default function CoinDetailsScreen() {
    const route = useRoute<any>();
    const navigation = useNavigation<any>();
    const { id } = route.params || {};

    const [coin, setCoin] = useState<CoinData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCoin = async () => {
            if (!id) return;
            try {
                const history = await getCoinHistory(id, "7d");

                if (!history || !history.length) {
                    console.warn("⚠️ Nenhum histórico retornado.");
                    navigation.navigate("NotFound");
                    return;
                }

                setCoin(history[0]);
            } catch (error) {
                console.error("❌ Erro ao buscar histórico:", error);
                navigation.navigate("NotFound");
            } finally {
                setLoading(false);
            }
        };

        fetchCoin();
    }, [id]);

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#fff" />
                <Text style={styles.loadingText}>Carregando dados...</Text>
            </View>
        );
    }

    if (!coin) {
        return (
            <View style={styles.center}>
                <Text style={styles.text}>Moeda não encontrada.</Text>
                <Button title="Voltar" onPress={() => navigation.goBack()} />
            </View>
        );
    }

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>{coin.name}</Text>
            <Text style={styles.subtitle}>{coin.symbol?.toUpperCase()}</Text>

            <Text style={styles.price}>
                💰 Preço atual: ${coin.current_price?.toLocaleString("en-US")}
            </Text>

            {/* Aqui você pode adicionar o gráfico ou outros dados */}
            {/* <CoinScreenPlaceholder coin={coin} /> */}

            <Footer />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        backgroundColor: "#000",
        padding: 20,
        alignItems: "center",
    },
    center: {
        flex: 1,
        backgroundColor: "#000",
        alignItems: "center",
        justifyContent: "center",
    },
    title: {
        color: "#fff",
        fontSize: 28,
        fontWeight: "bold",
        marginBottom: 8,
    },
    subtitle: {
        color: "#aaa",
        textTransform: "uppercase",
        marginBottom: 16,
    },
    price: {
        color: "#ccc",
        fontSize: 16,
        marginBottom: 20,
    },
    text: {
        color: "#fff",
    },
    loadingText: {
        color: "#aaa",
        marginTop: 10,
    },
});
