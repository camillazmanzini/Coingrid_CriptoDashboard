import React, { useEffect, useState, useMemo } from "react";
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet, ActivityIndicator } from "react-native";
import { getCoins } from "../api/api";
import type { CoinData } from "../types/Coin";
import type { Filters } from "../types/Filter";

interface Props {
    filters: Filters;
}

export default function HomeCoinTable({ filters }: Props) {
    const [coins, setCoins] = useState<CoinData[]>([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;


    //pegando as moedas da api e aplicando um filtro para relevância
    useEffect(() => {
        const fetchCoins = async () => {
            try {
                const data = await getCoins();

                const sorted = [...data].sort(
                    (a, b) => (a.market_cap_rank ?? 9999) - (b.market_cap_rank ?? 9999)
                );

                setCoins(sorted);
            } catch (error) {
                console.error("? Erro ao carregar moedas:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchCoins();
    }, []);

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#FFD700" />
                <Text style={styles.loadingText}>Carregando moedas...</Text>
            </View>
        );
    }

    //filtro aqui

    const filteredCoins = coins
        .filter((coin) => {
            const nameMatch = coin.name
                .toLowerCase()
                .includes(filters.name?.toLowerCase() ?? "");

            const price = coin.current_price ?? 0;
            const change24h = coin.price_change_percentage_24h ?? 0;

            const priceMatch =
                (!filters.minPrice || price >= parseFloat(filters.minPrice)) &&
                (!filters.maxPrice || price <= parseFloat(filters.maxPrice));

            const change24hMatch =
                (!filters.min24h || change24h >= parseFloat(filters.min24h)) &&
                (!filters.max24h || change24h <= parseFloat(filters.max24h));

            return nameMatch && priceMatch && change24hMatch;
        })
        .sort((a, b) => {
            const mult = filters.sortOrder === "asc" ? 1 : -1;
            return mult * ((a.current_price ?? 0) - (b.current_price ?? 0));
        });

    const visibleCoins = filteredCoins.filter(
        (c) => (c as any).coin_id || c.id || (c as any)._id
    );

    const totalPages = Math.ceil(visibleCoins.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentCoins = visibleCoins.slice(startIndex, startIndex + itemsPerPage);

    //renderizar a moeda 
    const renderCoin = ({ item }: { item: CoinData }) => {
        const coinId = (item as any).coin_id ?? item.id ?? "";
        if (!coinId) return null;


        return (

            <TouchableOpacity
                style={styles.coinContainer}
                onPress={() => console.log("?? Navegando para", coinId)}
            >
                <View style={styles.coinRow}>
                    <Text style={styles.rank}>{item.market_cap_rank}</Text>
                    <Image
                        source={{ uri: item.image }}
                        style={styles.coinImage}
                        resizeMode="contain"
                    />
                    <Text style={styles.name}>{item.name}</Text>
                    <Text style={styles.symbol}>({item.symbol?.toUpperCase()})</Text>
                </View>

                <View style={styles.coinInfo}>
                    <Text style={styles.price}>${item.current_price?.toFixed(2)}</Text>
                    <Text
                        style={[
                            styles.change,
                            {
                                color:
                                    (item.price_change_percentage_24h ?? 0) >= 0
                                        ? "#4CAF50"
                                        : "#F44336",
                            },
                        ]}
                    >
                        {item.price_change_percentage_24h?.toFixed(2)}%
                    </Text>
                    <Text style={styles.marketCap}>
                        MCap: {item.market_cap?.toLocaleString("en-US")}
                    </Text>
                </View>
            </TouchableOpacity>
        );
    };

    //paginação
    return (
        <View style={styles.container}>
            <FlatList
                data={currentCoins}
                renderItem={renderCoin}
                keyExtractor={(item, index) => (item.id ?? index).toString()}
            />

            <View style={styles.pagination}>
                <TouchableOpacity
                    onPress={() => currentPage > 1 && setCurrentPage(currentPage - 1)}
                    style={[styles.pageButton, currentPage === 1 && styles.disabled]}
                >
                    <Text style={styles.pageText}>Anterior</Text>
                </TouchableOpacity>

                <Text style={styles.pageIndicator}>
                    Página {currentPage} / {totalPages}
                </Text>

                <TouchableOpacity
                    onPress={() => currentPage < totalPages && setCurrentPage(currentPage + 1)}
                    style={[styles.pageButton, currentPage === totalPages && styles.disabled]}
                >
                    <Text style={styles.pageText}>Próxima</Text>
                </TouchableOpacity>
            </View>
        </View>
    );

}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#000",
        padding: 16,
    },
    loadingContainer: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    loadingText: {
        color: "#fff",
        marginTop: 10,
    },
    coinContainer: {
        backgroundColor: "#1E1E1E",
        borderRadius: 10,
        padding: 12,
        marginVertical: 6,
    },
    coinRow: {
        flexDirection: "row",
        alignItems: "center",
    },
    coinInfo: {
        marginTop: 8,
        flexDirection: "row",
        justifyContent: "space-between",
    },
    coinImage: {
        width: 24,
        height: 24,
        marginHorizontal: 6,
    },
    rank: {
        color: "#999",
        width: 30,
        textAlign: "right",
    },
    name: {
        color: "#fff",
        fontWeight: "bold",
    },
    symbol: {
        color: "#888",
        marginLeft: 4,
    },
    price: {
        color: "#fff",
    },
    change: {
        fontWeight: "bold",
    },
    marketCap: {
        color: "#aaa",
        fontSize: 12,
    },
    pagination: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 16,
    },
    pageButton: {
        paddingVertical: 6,
        paddingHorizontal: 12,
        backgroundColor: "#333",
        borderRadius: 6,
    },
    pageText: {
        color: "#fff",
    },
    disabled: {
        opacity: 0.4,
    },
    pageIndicator: {
        color: "#fff",
    },
});