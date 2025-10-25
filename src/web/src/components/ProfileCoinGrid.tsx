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
    
    }

    //os props obvio 
    type CoinListProps = {
      coins: Coin[];    
    }

    export default function ProfileCoinGrid({ coins }: ProfileCoinGridProps) {

    return (
    <div>
      <div className="GridTop">
           <h3>Ordenar por:</h3>
           <button className="btn" onClick={() => {}}> Price </button>
           <button className="btn" onClick={() => {}}> relevance </button>
           <div className="dropDown">
               <button className="btn"> Ordem </button>   
                <div className="dropDownContent">
                   <button  onClick={() => {}}> Alphabetic </button>
                   <button  onClick={() => {}}> Price </button>
                   <button  onClick={() => {}}> Volume </button>
                   <button  onClick={() => {}}> Market cap </button>
                </div>
           </div>
           <div className="addBtn"> 
               <h3> Adicionar Moeda </h3>
               <button>  +  </button> 
           </div>
      </div>

      <div className="Grid">
        {coins.map((coin) => (
          <Link to="/" className="nav-btn home-inline" key={coin.coin_id}>
            <ul>
              <li>
                <img
                  src={coin.image}
                  alt={coin.name}
                  width={24}
                  style={{ verticalAlign: "middle", marginRight: 5 }}
                />
                <strong>{coin.name}</strong> ({coin.symbol}) — $
                {coin.currentPrice.toFixed(2)} — {coin.PriceChange24h}% —{" "}
                {coin.totalVolume.toLocaleString()}
              </li>
            </ul>
          </Link>
        ))}
      </div>

      <aside>
        <div className="GridLeft">
            <button> Filtros </button>
            <button> recomendados </button>
        </div>
      </aside>
    </div>
  );
}
