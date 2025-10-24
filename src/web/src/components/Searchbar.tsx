import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getCoins } from "@/api/api";

interface Coin {
  id: string;
  name: string;
  symbol: string;
}

export function SearchBar() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<Coin[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
      console.log("useEffect rodou. query =", query);
    if (!query) {
      setSuggestions([]);
      setShowDropdown(false);
      return;
    }

    const fetchSuggestions = async () => {
      try {
        console.log("🔍 Buscando moedas...");
        const allCoins = await getCoins();
        console.log("Resposta da API:", allCoins);

        const filtered = allCoins.filter((coin: Coin) =>
          coin.name.toLowerCase().includes(query.toLowerCase())
        );

        console.log("🧩 Filtradas:", filtered);
        setSuggestions(filtered);
        setShowDropdown(true);
      } catch (err) {
        console.error("❌ Erro ao buscar moedas:", err);
      }
    };

    const delay = setTimeout(fetchSuggestions, 400);
    return () => clearTimeout(delay);
  }, [query]);

  const handleSelect = (coinId: string) => {
    console.log(`Navegando para coin ${coinId}`);
    setShowDropdown(false);
    setQuery("");
    navigate(`/coin/${coinId}`);
  };

  return (
    <div style={{ position: "relative", width: "100%", maxWidth: "400px" }}>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Buscar moeda..."
        style={{
          width: "100%",
          padding: "8px 12px",
          borderRadius: "8px",
          border: "1px solid #ccc",
        }}
      />

      {showDropdown && suggestions.length > 0 && (
        <ul
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            background: "#fff",
            border: "1px solid #ddd",
            borderRadius: "8px",
            listStyle: "none",
            margin: 0,
            padding: 0,
            maxHeight: "200px",
            overflowY: "auto",
            zIndex: 10,
          }}
        >
          {suggestions.map((coin) => (
            <li
              key={coin.id}
              onClick={() => handleSelect(coin.id)}
              style={{
                padding: "8px 12px",
                cursor: "pointer",
              }}
            >
              {coin.name} ({coin.symbol.toUpperCase()})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}