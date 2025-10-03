using System.Net.Http.Json;
using MongoDB.Driver;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Configuration; 

public class Worker : BackgroundService
{
    private readonly ILogger<Worker> _logger;
    private readonly IHttpClientFactory _httpClientFactory;
    private readonly IMongoCollection<CoinData> _coinCollection;
    private readonly IConfiguration _configuration; 

    private const string ApiUrlBase = "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=4000&page=1&sparkline=false&price_change_percentage=24h";

    public Worker(
        ILogger<Worker> logger,
        IHttpClientFactory httpClientFactory,
        IMongoCollection<CoinData> coinCollection,
        IConfiguration configuration)
    {
        _logger = logger;
        _httpClientFactory = httpClientFactory;
        _coinCollection = coinCollection;
        _configuration = configuration;
    }

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        var interval = TimeSpan.FromHours(4);

        var apiKey = _configuration.GetValue<string>("ApiKeys:CoinGecko");
        if (string.IsNullOrEmpty(apiKey))
        {
            _logger.LogError("Chave da API CoinGecko não encontrada. A requisição pode falhar com 403.");
        }

        var finalApiUrl = $"{ApiUrlBase}&x_cg_demo_api_key={apiKey}";

        var httpClient = _httpClientFactory.CreateClient();
        httpClient.DefaultRequestHeaders.UserAgent.ParseAdd("Mozilla/5.0 (compatible; CriptoGridWorker/1.0; +camillapzatz@gmail.com)");

        _logger.LogInformation("Worker CoinGecko iniciado. Intervalo de execução: {interval}", interval);

        while (!stoppingToken.IsCancellationRequested)
        {
            _logger.LogInformation("Worker rodando em: {time}", DateTimeOffset.Now);

            try
            {
                _logger.LogInformation("Chamando API: {url}", finalApiUrl);

                var coins = await httpClient.GetFromJsonAsync<List<CoinData>>(finalApiUrl, stoppingToken);

                if (coins != null && coins.Any())
                {
                    coins.ForEach(c => c.IngestionDate = DateTime.UtcNow);

                    _logger.LogInformation("Salvando {count} moedas no MongoDB.", coins.Count);

                    await _coinCollection.InsertManyAsync(coins, cancellationToken: stoppingToken);

                    _logger.LogInformation("Dados salvos com sucesso na coleção 'CoinData'.");
                }
                else
                {
                    _logger.LogWarning("Nenhum dado recebido da API.");
                }
            }
            catch (OperationCanceledException)
            {
                break;
            }
            catch (HttpRequestException ex)
            {
                _logger.LogError(ex, "Erro HTTP ao chamar a API. Status: {status}", ex.StatusCode);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Ocorreu um erro inesperado ao buscar ou salvar os dados.");
            }

            _logger.LogInformation("Próxima execução em 4 horas.");
            await Task.Delay(interval, stoppingToken);
        }
    }
}