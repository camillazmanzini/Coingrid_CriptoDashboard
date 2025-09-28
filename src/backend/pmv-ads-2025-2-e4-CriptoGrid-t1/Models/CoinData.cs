using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace pmv_ads_2025_2_e4_CriptoGrid_t1.Models
{
    public class CoinData
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string? Id { get; set; }
        public string Symbol { get; set; }
        public string Name { get; set; }
        public string Image { get; set; }
        public string Description { get; set; }
        public int CategoriesId { get; set; }
        public string AssetPlatformId { get; set; }
        public object MarketData { get; set; }
    }
}
