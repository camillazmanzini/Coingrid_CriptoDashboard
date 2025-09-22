namespace pmv_ads_2025_2_e4_CriptoGrid_t1.Models
{
    public class CriptoGridDatabaseSettings
    {
        public string ConnectionString { get; set; } = null!;
        public string DataBaseName { get; set; } = null!;
        public string DailyHistoricalDataCollectionName { get; set; } = null!;
        public string CategoriesDataCollectionName { get; set; } = null!;
        public string MarketDataLiveCollectionName { get; set; } = null!;
        public string CoinsCollectionName { get; set; } = null!;
    }
}
