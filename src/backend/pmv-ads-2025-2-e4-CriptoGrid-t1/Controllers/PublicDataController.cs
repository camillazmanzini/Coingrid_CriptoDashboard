using pmv_ads_2025_2_e4_CriptoGrid_t1.Models;
using pmv_ads_2025_2_e4_CriptoGrid_t1.Services;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;

namespace pmv_ads_2025_2_e4_CriptoGrid_t1.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PublicDataController : ControllerBase
    {
        private readonly PublicDataService _publicDataService;

        public PublicDataController(PublicDataService publicDataService)
        {
            _publicDataService = publicDataService;
        }

        [HttpGet("{id:length(24)}")]
        public async Task<ActionResult<CoinData>> Get(string id)
        {
            var coin = await _publicDataService.GetAsync(id);
            if (coin == null)
                return NotFound(new { Message = "Moeda não encontrada." });

            return Ok(coin);
        }

        [HttpPost]
        public async Task<IActionResult> Post(CoinData newCoinData)
        {
            await _publicDataService.CreateAsync(newCoinData);
            return CreatedAtAction(nameof(Get), new { id = newCoinData.MongoId }, newCoinData);
        }

        [HttpDelete("{id:length(24)}")]
        public async Task<IActionResult> Delete(string id)
        {
            var coin = await _publicDataService.GetAsync(id);
            if (coin == null)
                return NotFound(new { Message = "Moeda não encontrada." });

            await _publicDataService.DeleteAsync(id);
            return NoContent();
        }

        [HttpPut("{id:length(24)}")]
        public async Task<IActionResult> Update(string id, CoinData updatedCoinData)
        {
            var coinData = await _publicDataService.GetAsync(id);
            if (coinData == null)
                return NotFound(new { Message = "Moeda não encontrada." });

            updatedCoinData.MongoId = coinData.MongoId;
            await _publicDataService.UpdateAsync(id, updatedCoinData);
            return NoContent();
        }
    }
}
