using MongoDB.Driver;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection; 

var builder = Host.CreateApplicationBuilder(args);

builder.Configuration.AddUserSecrets<Worker>();
builder.Services.AddHttpClient();

builder.Services.AddSingleton<IMongoClient>(s =>
{
    var config = s.GetRequiredService<IConfiguration>();

    var uriTemplate = config.GetValue<string>("MongoDB:ConnectionStringTemplate");
    var username = config.GetValue<string>("MongoDBCredentials:Username");
    var password = config.GetValue<string>("MongoDBCredentials:Password");

    if (string.IsNullOrEmpty(username) || string.IsNullOrEmpty(password))
    {
        throw new InvalidOperationException("Credenciais do MongoDB não encontradas.");
    }

    var finalConnectionString = uriTemplate;
        //!
       // .Replace("{user}", username)
       // .Replace("{pass}", password);

    return new MongoClient(finalConnectionString);
});

builder.Services.AddSingleton(s =>
{
    var client = s.GetRequiredService<IMongoClient>(); // Pega o cliente registrado acima
    var config = s.GetRequiredService<IConfiguration>();

    // Leitura do nome da BD
    var databaseName = config.GetValue<string>("MongoDB:DatabaseName") ?? "CriptoGrid";

    return client.GetDatabase(databaseName);
});


// 4. REGISTRO 3: IMongoCollection<CoinData>
// Depende do IMongoDatabase. Agora ele está DISPONÍVEL!
builder.Services.AddSingleton(s =>
{
    var database = s.GetRequiredService<IMongoDatabase>(); // Pega o database registrado acima
    var config = s.GetRequiredService<IConfiguration>();

    var collectionName = config.GetValue<string>("MongoDB:CollectionName") ?? "CoinData";

    return database.GetCollection<CoinData>(collectionName);
});


// 5. Adiciona o Worker
builder.Services.AddHostedService<Worker>();

var host = builder.Build();
host.Run();