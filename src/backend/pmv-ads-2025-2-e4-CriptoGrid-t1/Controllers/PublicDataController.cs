using pmv_ads_2025_2_e4_CriptoGrid_t1.Models;
using pmv_ads_2025_2_e4_CriptoGrid_t1.Services;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace pmv_ads_2025_2_e4_CriptoGrid_t1.Controllers
{
    [ApiController]
    [Route("api/[controller]")] // Rota base: /api/PublicData
    public class PublicDataController : Controller
    {
        private readonly PublicDataService _publicDataService;

        public PublicDataController(PublicDataService publicDataService)
        {
            _publicDataService = publicDataService;
        }

        // Método Existente (GET por _id)
        [HttpGet("{id:length(24)}")]
        public async Task<ActionResult<CoinData>> Get(string id)
        {
            var coin = await _publicDataService.GetAsync(id);
            if (coin is null) return NotFound(new { Message = "Algo deu errado" });
            return Ok(coin);
        }

  
        [HttpGet("{CoinGeckoId}")]
        public async Task<ActionResult<CoinData>> GetByCoinGeckoId([FromRoute] string CoinGeckoId)
        {
            var coin = await _publicDataService.GetCoinGeckoAsync(CoinGeckoId);
            if (coin is null) return NotFound(new { Message = "Algo deu errado" });
            return Ok(coin);
        }

        // INÍCIO DO RF05

        [HttpGet("{coinId}/history")]
        public async Task<IActionResult> GetHistoricalData(string coinId, [FromQuery] string timeframe)
        {
            if (string.IsNullOrWhiteSpace(timeframe))
            {
                return BadRequest("O parâmetro 'timeframe' é obrigatório para buscar dados históricos.");
            }

            try
            {
                List<CoinData> data = await _publicDataService.GetHistoryByTimeframeAsync(coinId, timeframe);

                if (data == null || data.Count == 0)
                {
                    return NotFound($"Dados históricos não encontrados para '{coinId}' no período '{timeframe}'.");
                }

                return Ok(data);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(ex.Message);
            }
            catch (Exception)
            {
                return StatusCode(500, "Erro interno ao processar a requisição de histórico.");
            }
        }

        // FIM DA RF05

        [HttpPost]
        public async Task<IActionResult> Post(CoinData newCoinData)
        {
            await _publicDataService.CreateAsync(newCoinData);
            return CreatedAtAction(nameof(Get), new { Id = newCoinData.CoinGeckoId }, newCoinData);
        }

        [HttpDelete("{id:length(24)}")]
        public async Task<IActionResult> Delete(string id)
        {
            var coin = await _publicDataService.GetAsync(id);
            if (coin is null)
                return NotFound(new { Message = "Algo deu errado aqui tmb" });

            return NoContent(); 
        }

        [HttpPut("{Id:length(24)}")]
        public async Task<IActionResult> Update(string id, CoinData UpdateCoinData)
        {
            var coinData = await _publicDataService.GetAsync(id);
            if (coinData == null)
                return NotFound(new { Message = "Algo deu errado" });

            UpdateCoinData.CoinGeckoId = coinData.CoinGeckoId;

            await _publicDataService.UpdateAsync(id, UpdateCoinData);
            return NoContent();
        }
    }
}