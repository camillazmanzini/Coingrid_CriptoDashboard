using Microsoft.AspNetCore.Mvc;
using pmv_ads_2025_2_e4_CriptoGrid_t1.Services;
using System.Text;
using System.Threading.Tasks;

namespace pmv_ads_2025_2_e4_CriptoGrid_t1.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ExportController : ControllerBase
    {
        private readonly PublicDataService _publicDataService;

        public ExportController(PublicDataService publicDataService)
        {
            _publicDataService = publicDataService;
        }

        //  GET: api/Export/CoinData
        [HttpGet("CoinData")]
        public async Task<IActionResult> ExportCoinData()
        {
            var coins = await _publicDataService.GetAllAsync();

            if (coins == null || coins.Count == 0)
                return NotFound("Nenhum dado encontrado para exportação.");

            var csv = new StringBuilder();
            csv.AppendLine("Symbol,Name,CurrentPrice,MarketCap,MarketCapRank,TotalVolume,PriceChangePercentage24h,LastUpdated,IngestionDate");

            foreach (var coin in coins)
            {
                csv.AppendLine($"{coin.Symbol},{coin.Name},{coin.CurrentPrice},{coin.MarketCap},{coin.MarketCapRank},{coin.TotalVolume},{coin.PriceChangePercentage24h},{coin.LastUpdated:yyyy-MM-dd HH:mm:ss},{coin.IngestionDate:yyyy-MM-dd HH:mm:ss}");
            }

            byte[] buffer = Encoding.UTF8.GetBytes(csv.ToString());
            return File(buffer, "text/csv", "coin_data.csv");
        }
    }
}