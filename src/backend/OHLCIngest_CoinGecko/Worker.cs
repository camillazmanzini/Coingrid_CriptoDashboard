using System.Text.Json;
using System.Linq;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;
using MongoDB.Bson;
using MongoDB.Driver;

namespace OHLCIngest_CoinGecko
{
    public class Worker : BackgroundService
    {
        private readonly HttpClient _httpClient;
        private readonly IMongoCollection<BsonDocument> _collection;
        private readonly ILogger<Worker> _logger;

        public Worker(ILogger<Worker> logger)
        {
            _logger = logger;
            _httpClient = new HttpClient();

            var client = new MongoClient("mongodb+srv://giovanniShintaku:SafELvsGbcJytMYz@criptogrid.f3nni5d.mongodb.net/?retryWrites=true&w=majority");
            var database = client.GetDatabase("CriptoGrid");
            _collection = database.GetCollection<BsonDocument>("CoinData");
        }

        protected override async Task ExecuteAsync(CancellationToken stoppingToken)
        {
            _logger.LogInformation("OHLCIngest_CoinGecko iniciado...");

            string[] coins = new[]
            {
                "bitcoin", "ethereum", "tether", "solana", "binancecoin"
            };

            foreach (var coin in coins)
            {
                if (stoppingToken.IsCancellationRequested) break;
                try
                {
                    await ProcessCoinAsync(coin);
                }
                catch (Exception ex)
                {
                    _logger.LogError(ex, $"Erro ao processar {coin}");
                }
            }

            _logger.LogInformation("Finalizado ingest OHLC.");
        }

        private async Task ProcessCoinAsync(string coinId)
        {
            _logger.LogInformation($"Buscando OHLC para {coinId}...");

            string url = $"https://api.coingecko.com/api/v3/coins/{coinId}/ohlc?vs_currency=usd&days=1";

            var response = await _httpClient.GetAsync(url);
            response.EnsureSuccessStatusCode();

            var json = await response.Content.ReadAsStringAsync();
            var ohlcData = JsonSerializer.Deserialize<List<List<decimal>>>(json);

            if (ohlcData == null || ohlcData.Count == 0)
            {
                _logger.LogWarning($"Sem dados OHLC para {coinId}");
                return;
            }

            var formatted = ohlcData.Select(item => new
            {
                timestamp = DateTimeOffset.FromUnixTimeMilliseconds((long)item[0]).UtcDateTime,
                open = item[1],
                high = item[2],
                low = item[3],
                close = item[4]
            }).ToList();

            var update = Builders<BsonDocument>.Update.Set("ohlc", formatted);
            await _collection.UpdateOneAsync(
                Builders<BsonDocument>.Filter.Eq("coin_id", coinId),
                update);

            _logger.LogInformation($"OHLC atualizado para {coinId}");
        }
    }
}