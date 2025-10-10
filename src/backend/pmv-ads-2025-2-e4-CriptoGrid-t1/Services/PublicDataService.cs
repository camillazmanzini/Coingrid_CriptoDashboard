using pmv_ads_2025_2_e4_CriptoGrid_t1.Models;
using MongoDB.Driver;
using Microsoft.Extensions.Options;
using System.Collections.Generic;
using System.Threading.Tasks;
using System;
using System.Linq;

namespace pmv_ads_2025_2_e4_CriptoGrid_t1.Services
{
    public class PublicDataService
    {
        private readonly IMongoCollection<CoinData> _coinDataCollection;

        public PublicDataService(IMongoDatabase database)
        {
            _coinDataCollection = database.GetCollection<CoinData>("CoinData");
        }

        // --- MÉTODOS CRUD (AJUSTADOS PARA USAR 'MongoId') ---
        public async Task<CoinData> GetAsync(string id)
        {
            return await _coinDataCollection.Find(c => c.MongoId == id).FirstOrDefaultAsync();
        }

        public async Task CreateAsync(CoinData newCoinData)
        {
            await _coinDataCollection.InsertOneAsync(newCoinData);
        }

        public async Task UpdateAsync(string id, CoinData updatedCoinData)
        {
            await _coinDataCollection.ReplaceOneAsync(c => c.MongoId == id, updatedCoinData);
        }

        public async Task DeleteAsync(string id)
        {
            await _coinDataCollection.DeleteOneAsync(c => c.MongoId == id);
        }

        private DateTime CalculateStartDate(string timeframe)
        {
            DateTime startDate = DateTime.UtcNow;

            switch (timeframe.ToLower())
            {
                case "1d":
                    startDate = startDate.AddDays(-1);
                    break;
                case "7d":
                    startDate = startDate.AddDays(-7);
                    break;
                case "30d":
                    startDate = startDate.AddDays(-30);
                    break;
                case "3m":
                    startDate = startDate.AddMonths(-3);
                    break;
                case "1y":
                    startDate = startDate.AddYears(-1);
                    break;
                default:
                    throw new ArgumentException($"Timeframe inválido. Use 1d, 7d, 30d, 3m ou 1y.");
            }
            return startDate;
        }

        public async Task<List<CoinData>> GetHistoryByTimeframeAsync(string coinId, string timeframe)
        {
            DateTime startDate;

            try
            {
                startDate = CalculateStartDate(timeframe);
            }
            catch (ArgumentException)
            {
                throw;
            }
            var filter = Builders<CoinData>.Filter.And(
                Builders<CoinData>.Filter.Eq(c => c.CoinGeckoId, coinId),
                Builders<CoinData>.Filter.Gte(c => c.IngestionDate, startDate)
            );
            var historicalData = await _coinDataCollection
                .Find(filter)
                .SortBy(c => c.IngestionDate)
                .ToListAsync();
            return historicalData;
        }
        public async Task EnsureIndexesExistAsync()
        {
            var indexKeys = Builders<CoinData>.IndexKeys.Combine(
                Builders<CoinData>.IndexKeys.Ascending(c => c.CoinGeckoId),
                Builders<CoinData>.IndexKeys.Ascending(c => c.IngestionDate)
            );

            var indexModel = new CreateIndexModel<CoinData>(
                indexKeys,
                new CreateIndexOptions { Name = "rf05_coinId_ingestionDate_idx" }
            );

            await _coinDataCollection.Indexes.CreateOneAsync(indexModel);
        }
    }
}