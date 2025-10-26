import "../styles/global.css";
import "../styles/Header.css";
import "../styles/Profile.css";
import React from "react";
import { Link } from "react-router-dom";

//obj da coin aqui
type Coin = {
   image: string;
   coin_id: string;
   name: string;
   symbol: string;
   currentPrice: number;
   PriceChange24h: number;
   totalVolume: number;
   marketCap: number;
   marketCapRank: number;
    
}

type CoinListProps = {
      coins: Coin[];    
}

export default function HomeTrendTable({ coins }: CoinListProps) { 
    return(
    <div className="Grid">
        {coins.map((coin) => (
          <Link to="/" className="nav-btn home-inline" key={coin.coin_id}>
            <ul>
              <li>
                <strong> {coin.marketCapRank} </strong>
                <img
                  src={coin.image}
                  alt={coin.name}
                  width={24}
                  style={{ verticalAlign: "middle", marginRight: 5 }}
                />
                <strong>{coin.name}</strong> ({coin.symbol}) — $
                {coin.currentPrice.toFixed(2)} — {coin.PriceChange24h}% —{" "}
                {coin.marketCap.toLocaleString()}
              </li>
            </ul>
          </Link>
        ))}
      </div>
    );
}