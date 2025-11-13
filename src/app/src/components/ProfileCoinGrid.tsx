import "../styles/global.css";
import "../styles/Header.css";
import "../styles/Profile.css";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { CoinData } from "../types/Coin";
import { getCoins } from "../api/api";

type CoinListProps = {
    
    coins?: CoinData[];
};

export default function ProfileCoinGrid({ coins: initialCoins }: CoinListProps) {
    const [coins, setCoins] = useState<CoinData[]>(initialCoins ?? []);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [order, setOrder] = useState<"asc" | "desc">("desc");

    //chama a api
    useEffect(() => {
        async function fetchCoins() {
            try {
                const data = await getCoins();
                setCoins(data);
            } catch (err) {
                console.error("Erro ao carregar moedas:", err);
                setError("Erro ao carregar moedas.");
            } finally {
                setLoading(false);
            }
        }

        fetchCoins();
    }, []);

    function toggleOrder() {
        setOrder(order === "asc" ? "desc" : "asc");
    }

    function sortByName() {
        const sorted = [...coins].sort((a, b) => {
            return order === "asc"
                ? a.name.localeCompare(b.name)
                : b.name.localeCompare(a.name);
        });
        setCoins(sorted);
    }

    function sortByPrice() {
        const sorted = [...coins].sort((a, b) => {
            const priceA = a.current_price ?? 0;
            const priceB = b.current_price ?? 0;
            return order === "asc" ? priceA - priceB : priceB - priceA;
        });
        setCoins(sorted);
    }

    function sortByVolume() {
        const sorted = [...coins].sort((a, b) => {
            const volA = a.total_volume ?? 0;
            const volB = b.total_volume ?? 0;
            return order === "asc" ? volA - volB : volB - volA;
        });
        setCoins(sorted);
    }

    function sortByChange24h() {
        const sorted = [...coins].sort((a, b) => {
            const changeA = a.price_change_percentage_24h ?? 0;
            const changeB = b.price_change_percentage_24h ?? 0;
            return order === "asc" ? changeA - changeB : changeB - changeA;
        });
        setCoins(sorted);
    }


    if (loading) return <p>Carregando moedas...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div>
            <div className="GridTop">
                <h3>Ordenar por:</h3>
                <button className="btn" onClick={ sortByPrice }> Price </button>
                <button className="btn" onClick={sortByName}> Alphabetic </button>
                <button className="btn" onClick={sortByVolume}> Volume </button>
                <button className="btn" onClick={sortByChange24h}> Market cap </button>
                <button className="btn" onClick={toggleOrder}> Ordem </button>
                   <div className="dropDownContent">
                        Ordem: {order === "asc" ? "⬆️ Crescente" : "⬇️ Decrescente"}
                   </div>
                
                <div className="addBtn">
                    <h3> Adicionar Moeda </h3>
                    <button> + </button>
                </div>
            </div>

            <div className="Grid">
                {coins.map((coin) => {
                    const coinId = (coin as any).coin_id ?? coin.id ?? "";
                    if (!coinId) return null;

                    return (
                        <Link to={`/coin/${coinId}`} className="nav-btn home-inline" key={coinId}>
                            <ul>
                                <li>
                                    <img
                                        src={coin.image}
                                        alt={coin.name}
                                        width={24}
                                        style={{ verticalAlign: "middle", marginRight: 5 }}
                                    />
                                    <strong>{coin.name}</strong> ({coin.symbol}) — $
                                    {coin.current_price?.toFixed(2)} — {coin.price_change_percentage_24h}% —{" "}
                                    {coin.total_volume?.toLocaleString()}
                                </li>
                            </ul>
                        </Link>
                    );
                })}
            </div>

            <aside>
                <div className="GridLeft">
                    <button> Filtros </button>
                    <button> Recomendados </button>
                </div>
            </aside>
        </div>
    );
}