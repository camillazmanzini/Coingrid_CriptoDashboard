import { useEffect /* useState */ } from 'react'
//import { getCoins } from './api/api';
import { Client } from './apiClient'


function App() {
   // const [coins, setCoins] = useState([])
     const api = new Client(import.meta.env.VITE_API_BASE_URL);

    useEffect(() => {
     /*   const base = import.meta.env.VITE_API_BASE_URL;
        getCoins().then(setCoins);

        fetch(`${base}/Coins`)  // endpoint da sua API .NET
            .then(r => r.json())
            .then(data => setCoins(data))
            .catch(err => console.error("Erro ao buscar moedas:", err))
    */
   api.getCoins().then(console.log);
    }, [])

    return (
     /*
        <div style={{ padding: "2rem" }}>
            <h1>Lista de Criptomoedas</h1>
            <ul>
                {coins.map((coin, i) => (
                    <li key={i}>{coin.nome} - {coin.valor}</li>
                ))}
            </ul>
        </div>
    */
   <h1>Integração API .NET + React feita com sucesso </h1>
    )
}

export default App