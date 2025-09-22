using Microsoft.AspNetCore.Routing.Constraints;
using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace pmv_ads_2025_2_e4_CriptoGrid_t1.Models
{
    public class MarketDataLive
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string? Id { get; set; }
        public float CurrentPrice { get; set; }
        public float MarketCap { get; set; }
        public int MarketCapRank { get; set; }
        public float High24h { get; set; }
        public float Low24h { get; set; }
        public int PriceChangePercentage24h { get; set; }
        public int PriceChangePercentage7dInCurrency {  get; set; }
        public float TotalVolume { get; set; }
        public DateTime LastUpdated { get; set; }
    }
}
