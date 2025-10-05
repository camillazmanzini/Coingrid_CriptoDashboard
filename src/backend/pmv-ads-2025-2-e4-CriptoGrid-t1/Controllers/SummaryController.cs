using Microsoft.AspNetCore.Mvc;
using pmv_ads_2025_2_e4_CriptoGrid_t1.Services;
using System.Threading.Tasks;

namespace pmv_ads_2025_2_e4_CriptoGrid_t1.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class SummaryController : ControllerBase
    {
        private readonly PublicDataService _publicDataService;

        public SummaryController(PublicDataService publicDataService)
        {
            _publicDataService = publicDataService;
        }

        // ✅ RF-08 - Painel resumido por moeda
        [HttpGet("coin-summary/{coinId}")]
        public async Task<IActionResult> GetCoinSummary(string coinId)
        {
            var summary = await _publicDataService.GetSummaryAsync(coinId);

            if (summary == null)
                return NotFound($"Nenhum dado encontrado para a moeda '{coinId}'.");

            return Ok(summary);
        }
    }
}