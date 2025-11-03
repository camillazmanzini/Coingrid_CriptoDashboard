import "../styles/global.css";
import "../styles/Header.css";
import "../styles/Profile.css";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { CoinData } from "@/types/coin";
import { getCoins } from "@/api/api";

type CoinListProps = {
    
    coins?: CoinData[];
};

export default function ProfileCoinGrid({ coins: initialCoins }: CoinListProps) {
    const [coins, setCoins] = useState<CoinData[]>(initialCoins ?? []);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [order, setOrder] = useState<"asc" | "desc">("desc");
    const [sortField, setSortField] = useState<string>("price");
    const [dropdownOpen, setDropdownOpen] = useState(false);


    const itemsPerPage = 7; 
    const [currentPage, setCurrentPage] = useState(1);

    const totalPages = Math.ceil(coins.length / itemsPerPage);

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const visibleCoins = coins.slice(startIndex, endIndex);

    const handlePageChange = (page: number) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    }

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

    function sortCoins(field: string, direction = order) {
        const sorted = [...coins].sort((a, b) => {
            let aValue: number | string = 0;
            let bValue: number | string = 0;

            switch (field) {
                case "name":
                    aValue = a.name;
                    bValue = b.name;
                    break;
                case "volume":
                    aValue = a.total_volume ?? 0;
                    bValue = b.total_volume ?? 0;
                    break;
                case "marketCap":
                    aValue = a.market_cap ?? 0;
                    bValue = b.market_cap ?? 0;
                    break;
                case "price":
                default:
                    aValue = a.current_price ?? 0;
                    bValue = b.current_price ?? 0;
            }

            if (typeof aValue === "string" && typeof bValue === "string") {
                return direction === "asc"
                    ? aValue.localeCompare(bValue)
                    : bValue.localeCompare(aValue);
            } else {
                return direction === "asc"
                    ? (aValue as number) - (bValue as number)
                    : (bValue as number) - (aValue as number);
            }
        });

        setCoins(sorted);
        setSortField(field);
    }

    function changeOrder(newOrder: "asc" | "desc") {
        setOrder(newOrder);
        sortCoins(sortField, newOrder);
        setDropdownOpen(false);
    }

    if (loading) return <p>Carregando moedas...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div>
            <h3>Ordenar por:</h3>
            <div className="GridTop">
                
                <button className="btn" onClick={() => sortCoins("price")}> Price </button>
                <button className="btn" onClick={() => sortCoins("name")}> Alphabetic </button>
                <button className="btn" onClick={() => sortCoins("volume")}> Volume </button>
                <button className="btn" onClick={() => sortCoins("MarketCap")}> Market cap </button>
                <div className="dropDown">
                    <button
                        className="btn"
                        onClick={() => setDropdownOpen(!dropdownOpen)}
                    >
                        Order:  {order === "asc" ? "⬆️ Crescente" : "⬇️ Decrescente"}
                    </button>

                    {dropdownOpen && (
                        <div className="dropDownContent">
                            <button
                                className="btn"
                                onClick={() => changeOrder("asc")}
                            >
                                ⬆️ Crescente
                            </button>
                            <button
                                className="btn"
                                onClick={() => changeOrder("desc")}
                            >
                                ⬇️ Decrescente
                            </button>
                        </div>
                    )}
                </div>

                
                <div className="addBtnDiv">
                    <h3> Adicionar moeda: </h3>
                    <button className="addBtn"> <span className="plus"> + </span> </button>
                </div>
            </div>

            <div className="Grid">
                {visibleCoins.map((coin) => {
                    const coinId = (coin as any).coin_id ?? coin.id ?? "";
                    if (!coinId) return null;

                    return (
                        <Link to={`/coin/${coinId}`} className="nav-btn home-inline" key={coinId}>
                            <ul>
                                <li className="gridItem">
                                    <img
                                        src={coin.image}
                                        alt={coin.name}
                                        width={24}
                                        style={{ verticalAlign: "middle", marginRight: 5 }}
                                    />
                                    <strong>{coin.name}</strong> <span> ({coin.symbol}) </span>
                                    <span> $
                                        {coin.current_price?.toFixed(2)}
                                    </span>
                                    <span>
                                        {coin.price_change_percentage_24h}%
                                    </span>
                                    <span>
                                        {coin.total_volume?.toLocaleString()} 
                                    </span>
                                    
                                </li>
                            </ul>
                        </Link>
                    );
                })}
            </div>

            <div className="pagination">
                <button
                    disabled={currentPage === 1}
                    onClick={() => handlePageChange(currentPage - 1)}
                >
                    ◀
                </button>

                {Array.from({ length: totalPages }, (_, i) => (
                    <button
                        key={i + 1}
                        className={currentPage === i + 1 ? "active" : ""}
                        onClick={() => handlePageChange(i + 1)}
                    >
                        {i + 1}
                    </button>
                ))}

                <button
                    disabled={currentPage === totalPages}
                    onClick={() => handlePageChange(currentPage + 1)}
                >
                    ▶
                </button>
            </div>

            <aside>
                <div className="GridLeft">
                    <button className="side-btn"> Filtros </button>
                    <button className="side-btn"> Recomendados </button>
                </div>
            </aside>
        </div>
    );
}