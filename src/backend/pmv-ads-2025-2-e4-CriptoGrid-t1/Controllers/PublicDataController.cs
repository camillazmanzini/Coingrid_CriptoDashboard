using pmv_ads_2025_2_e4_CriptoGrid_t1.Models;
using pmv_ads_2025_2_e4_CriptoGrid_t1.Services;
using Microsoft.AspNetCore.Mvc;

namespace pmv_ads_2025_2_e4_CriptoGrid_t1.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PublicDataController : Controller
    {
        private readonly PublicDataService _publicDataService;
        public PublicDataController(PublicDataService publicDataService)
        {
            _publicDataService = publicDataService;
        }

        [HttpGet("{id:length(24)}")]
        public async Task<ActionResult<CoinData>> Get(string id)
        {
            var coin = _publicDataService.GetAsync(id);
            if(coin is null) return NotFound( new {Message = "Algo deu errado"});
            return coin;
        }

        [HttpPost]
        public async Task<IActionResult> Post(CoinData newCoinData)
        {
            await _publicDataService.CreateAsync(newCoinData);
            return CreatedAtAction(nameof(Post), new {Id = newCoinData.Id}, newCoinData);
        }

        [HttpDelete("{id:lenght(24)}")]
        public async Task<IActionResult> Delete(string id)
        {
            var coin = _publicDataService.GetAsync(id);
            if (coin is null)
                return NotFound(new {Message = "Algo deu errado aqui tmb"});
        }

        [HttpPut("{Id:length(24)}")]
        public async Task<IActionResult> Update(string id, CoinData UpdateCoinData)
        {
            var coinData = await _publicDataService.GetAsync(id);
            if (coinData == null)
                return NotFound(new { Message = "Algo deu errado" });

            UpdateCoinData.Id = coinData.Id;

            await _publicDataService.UpdateAsync(id, UpdateCoinData);
            return NoContent();
        }

    }
}
