## 🧪 Relatório de Testes Unitários – Backend CriptoGrid

### Ambiente de Testes
- **Framework:** .NET 8.0  
- **Biblioteca de testes:** xUnit  
- **Ferramentas auxiliares:** Moq, MongoDB.Driver, Microsoft.Extensions.Options  
- **Projeto de Testes:** `CoinGrid_Teste`  
- **Projeto Principal:** `pmv-ads-2025-2-e4-CriptoGrid-t1`

---

### Escopo dos Testes
Os testes unitários foram aplicados sobre a classe `PublicDataService`, responsável pela manipulação e consulta de dados públicos das criptomoedas no banco MongoDB.

Foram criados dois casos principais, validando o comportamento interno do método `CalculateStartDate`, utilizado para cálculo de janelas de tempo nos históricos de preço e volume.

---

### Casos de Teste

#### 🧩 Teste 1 — `CalculateStartDate_DeveRetornarDataCorretaPara7d`
- **Objetivo:** Validar se o cálculo da data inicial para o timeframe de sete dias (`7d`) retorna o valor correto.  
- **Critério de Sucesso:** O valor retornado deve ser aproximadamente 7 dias antes da data atual (tolerância < 1 hora).  
- **Resultado:** ✅ Sucesso — Data retornada dentro do intervalo esperado.  

#### ⚠️ Teste 2 — `CalculateStartDate_DeveLancarErroParaTimeframeInvalido`
- **Objetivo:** Verificar se um timeframe inválido dispara a exceção `ArgumentException`.  
- **Critério de Sucesso:** O método deve lançar exceção com a mensagem *"Timeframe inválido"*.  
- **Resultado:** ✅ Sucesso — Exceção lançada conforme esperado.  

---

### Resultados da Execução

PS C:\Users\camil\Downloads\Repositorios\pmv-ads-2025-2-e4-infra-t1-pmv-ads-2025-2-e4-infra-t1\src\backend\CoinGrid_Teste> dotnet test
Restauração concluída (0,3s)
  pmv-ads-2025-2-e4-CriptoGrid-t1 êxito(s) com 3 aviso(s) (1,1s) → C:\Users\camil\Downloads\Repositorios\pmv-ads-2025-2-e4-infra-t1-pmv-ads-2025-2-e4-infra-t1\src\backend\pmv-ads-2025-2-e4-CriptoGrid-t1\bin\Debug\net8.0\pmv-ads-2025-2-e4-CriptoGrid-t1.dll
    C:\Users\camil\Downloads\Repositorios\pmv-ads-2025-2-e4-infra-t1-pmv-ads-2025-2-e4-infra-t1\src\backend\pmv-ads-2025-2-e4-CriptoGrid-t1\Models\UserAuthData.cs(12,23): warning CS8618: O propriedade não anulável 'Email' precisa conter um valor não nulo ao sair do construtor. Considere adicionar o modificador "obrigatório" ou declarar o propriedade como anulável.
    C:\Users\camil\Downloads\Repositorios\pmv-ads-2025-2-e4-infra-t1-pmv-ads-2025-2-e4-infra-t1\src\backend\pmv-ads-2025-2-e4-CriptoGrid-t1\Models\UserAuthData.cs(13,23): warning CS8618: O propriedade não anulável 'Password' precisa conter um valor não nulo ao sair do construtor. Considere adicionar o modificador "obrigatório" ou declarar o propriedade como anulável.
    C:\Users\camil\Downloads\Repositorios\pmv-ads-2025-2-e4-infra-t1-pmv-ads-2025-2-e4-infra-t1\src\backend\pmv-ads-2025-2-e4-CriptoGrid-t1\Models\UserAuthData.cs(14,23): warning CS8618: O propriedade não anulável 'Name' precisa conter um valor não nulo ao sair do construtor. Considere adicionar o modificador "obrigatório" ou declarar o propriedade como anulável.
  CoinGrid_Teste êxito (0,4s) → bin\Debug\net8.0\CoinGrid_Teste.dll
[xUnit.net 00:00:00.00] xUnit.net VSTest Adapter v3.1.5+1b188a7b0a (64-bit .NET 8.0.13)
[xUnit.net 00:00:00.07]   Discovering: CoinGrid_Teste
[xUnit.net 00:00:00.10]   Discovered:  CoinGrid_Teste
[xUnit.net 00:00:00.11]   Starting:    CoinGrid_Teste
[xUnit.net 00:00:00.39]   Finished:    CoinGrid_Teste
  CoinGrid_Teste teste êxito (1,0s)

Resumo do teste: total: 2; falhou: 0; bem-sucedido: 2; ignorado: 0; duração: 1,0s
Construir êxito(s) com 3 aviso(s) em 3,4s

As atualizações de carga de trabalho estão disponíveis. Execute `dotnet workload list` para obter mais informações.

Os testes unitários executados no backend do projeto **CriptoGrid** validaram com sucesso o comportamento interno do serviço `PublicDataService`.  
Ambos os cenários passaram sem falhas, confirmando a estabilidade das funções de cálculo de janelas de tempo utilizadas nas consultas de histórico de dados.