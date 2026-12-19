# Combustível+: etanol ou gasolina?

Aplicativo web em um único arquivo (`index.html`) que ajuda o motorista a decidir entre etanol e gasolina, planejar quantos litros de combustível são necessários para uma viagem e consultar preços reais de combustíveis por município no Brasil.

O projeto roda 100% no navegador, sem servidor próprio. Os dados do usuário ficam salvos no IndexedDB do dispositivo e o núcleo do aplicativo funciona offline depois dos dados de preços carregados.

![Painel](previas/final-espacamento/desktop1440/painel.png)

## Telas e recursos

### Painel

- Resumo da última recomendação, relação etanol/gasolina e ponto de equilíbrio
- Preços da cidade padrão
- Dica do dia sobre consumo
- Consultas recentes
- Gráfico de relação de preços por limite do veículo após duas consultas

### Calcular

- Cidade da base local (381 municípios pesquisados pela ANP na semana de referência)
- Temperatura automática pelo serviço Open-Meteo, com cache local de 60 minutos
- Ajuste manual de temperatura quando não houver internet
- Fator de frio aplicado ao consumo de etanol abaixo de 20 °C
- Veículo maior usa o ramo diesel, com preços de diesel comum e diesel S10

O veículo pode ser definido de três formas exclusivas:

1. **Na garagem:** veículo já cadastrado
2. **Escolher modelo:** cascata obrigatória Marca, depois Modelo, depois Ano. O consumo é preenchido automaticamente
3. **Informar manualmente:** marca/modelo livres e consumo em km/L

O catálogo tem 44 modelos flex de referência. Os valores são aproximados e podem ser substituídos pelos valores reais do manual ou do PBE do Inmetro.

### Resultado

- Veredito etanol, gasolina ou empate prático
- Custo para rodar 100 km em cada combustível
- Medidor relação de preços por limite do veículo
- Preço de equilíbrio do etanol
- Consumo, temperatura e fonte dos dados usados no cálculo
- A consulta é salva automaticamente no histórico

### Meus veículos

- Cadastro, edição e exclusão de veículos
- Escolha do veículo principal
- Cadastro pelo catálogo Marca, depois Modelo, depois Ano
- Cadastro manual do próprio veículo com marca, modelo e ano
- Consumo manual por média ou detalhado por cidade e estrada (gasolina e etanol), convertido pela média ponderada 55/45
- Motos usam consumo manual, pois o catálogo PBE não cobre motos

### Preços na região

- Média, mínimo, máximo e quantidade de postos por município e produto
- Gasolina comum, etanol, diesel S10 e diesel comum
- Relação etanol/gasolina do município
- Postos mais baratos das capitais no levantamento semanal
- Se o município não tiver coleta na semana, é usada a média estadual ponderada, com aviso na tela

### Simulador de economia

- Preços, consumos, quilometragem mensal e temperatura ajustáveis
- Custo mensal e anual de etanol e gasolina
- Economia estimada da melhor opção
- Gráfico de sensibilidade: custo mensal do etanol conforme o preço em que ele empata com a gasolina
- Temperatura automática da cidade do perfil, com ajuste manual disponível

### Viagem

Nova sessão para responder: **quantos litros de combustível são necessários para chegar ao destino?**

- Origem e destino por cidade, município do interior, bairro, rua e número
- Autocomplete de endereços específicos do OpenStreetMap/Nominatim
- Mapa clicável para marcar o ponto exato de origem ou destino
- GPS como origem e como destino, com endereço reverso
- Alternância rápida entre origem e destino
- Rota rodoviária real pela OSRM, com distância e tempo estimado
- Litros necessários de gasolina e de etanol, com e sem margem de segurança ajustável
- Custo estimado de cada combustível com os preços da origem
- Recomendação do combustível de menor custo para a viagem
- Opção de salvar a viagem no histórico
- Sem internet, a distância usa estimativa em linha reta corrigida e a tela sinaliza essa fonte

### Histórico

- Consultas e viagens salvas no dispositivo
- Busca por cidade ou veículo
- Filtro por resultado
- Abertura do detalhe, exclusão individual e limpeza total
- Exportação do histórico em CSV

### Meu perfil

- Nome, cidade padrão e quilometragem mensal de referência
- Resumo de veículos, consultas, data de criação e status do PIN
- PIN opcional de 4 a 6 números, salvo como hash neste dispositivo
- **Encerrar sessão:** bloqueia o aplicativo. O bloqueio persiste ao recarregar a página e pede o PIN, quando definido
- **Excluir conta:** exige digitar EXCLUIR e confirmação. Apaga perfil, veículos, histórico, preços e clima salvos neste navegador e recria a base inicial

### Configurações

- Exportação do histórico em CSV
- Backup completo em JSON
- Apagar todos os dados locais e restaurar a base inicial

## Regras de cálculo

### Etanol ou gasolina

```text
custo por km = preço do litro / consumo em km/L
relação de preços = preço do etanol / preço da gasolina
limite do veículo = consumo de etanol ajustado / consumo de gasolina
```

O etanol compensa quando a relação de preços é menor que o limite do veículo, ou seja, quando o custo por km do etanol é menor que o da gasolina.

Abaixo de 20 °C, o consumo estimado do etanol recebe redução de 0,3% por grau, limitada a 30%. Esse fator é uma estimativa configurável e deve ser calibrado com dados reais antes de uso profissional.

Diferença menor que 1% entre os custos é tratada como empate prático.

### Consumo do catálogo

Os consumos de cidade e estrada do catálogo são convertidos pela média ponderada:

```text
consumo médio = cidade × 0,55 + estrada × 0,45
```

### Viagem

```text
litros = distância da rota / consumo em km/L
litros com margem = litros × (1 + margem de segurança)
```

A margem padrão é de 10% e pode variar de 0% a 30%.

## Banco de dados local

O banco é o **IndexedDB** `combustivel-mais`, versão 2, com as seguintes lojas:

| Loja | Conteúdo |
|---|---|
| `perfil` | Nome, cidade padrão, km/mês, PIN em hash, sessão ativa e versão da base de preços |
| `veiculos` | Garagem do usuário |
| `consultas` | Histórico de cálculos e viagens |
| `precos` | Médias ANP por município e produto, com mínimo, máximo, quantidade de postos e data |
| `postos` | Postos mais baratos das capitais no levantamento semanal |
| `clima` | Cache de temperatura por cidade, válido por 60 minutos |

Características:

- Sem conta em servidor e sem envio de dados do usuário
- Cada navegador/perfil guarda um banco separado
- Limpar os dados do navegador apaga perfil, garagem e histórico
- A base de preços tem controle de versão. Ao atualizar o arquivo do site com uma base mais nova, os preços antigos são substituídos preservando perfil, garagem, histórico e PIN

## Fontes de dados

- **Preços:** ANP, Levantamento de Preços de Combustíveis, arquivo oficial por posto da semana de **13 a 19/12/2026**. Foram processados 19.390 registros, agregados em 381 municípios e 1.479 médias por município/produto. Preço de posto é média/min/máx de postos pesquisados na semana: confirme o valor no posto antes de abastecer
- **Temperatura e geocoding de cidades:** Open-Meteo
- **Endereços específicos, bairros e ruas:** OpenStreetMap/Nominatim
- **Rota rodoviária:** OSRM público
- **Mapa:** Leaflet com tiles do OpenStreetMap
- **Consumo do catálogo:** valores flexíveis de referência por cidade/estrada, editáveis pelo usuário. Não substitui a tabela oficial vigente do PBE Veicular do Inmetro

## Como executar

Opção simples: abra o arquivo `index.html` diretamente no Chrome ou Edge.

Opção recomendada para testar como site local: na pasta do projeto, execute:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Depois acesse `http://127.0.0.1:8000`.

Internet é necessária na primeira abertura para serviços externos usados sob demanda: temperatura automática, autocomplete de endereços, mapa, rota rodoviária e GPS reverso. O cálculo etanol/gasolina, garagem, preços já salvos, simulador e histórico continuam disponíveis offline.

## Estrutura do projeto

```text
sistema-combustivel-html/
  index.html            Aplicativo completo (HTML, CSS e JavaScript)
  README.md             Este documento
  previas/
    final/              Capturas do site inicial
    final-espacamento/  Capturas após ajustes de layout, perfil, clima, modelos e viagem
    corrigido/          Capturas das correções de layout em várias larguras
    locais/             Capturas dos testes de locais específicos
  previa.html           Prévia interativa anterior ao site final
```

Cópia compacta para distribuir: `Downloads/SistemaCombustivel-Plus.zip`, contendo apenas `index.html`.

## Identidade visual

Paleta aplicada em todo o site:

- Primária: `#17181B`
- Secundária: `#CDCFCC`
- Cor de impacto: `#FF8C1A`

A cor de impacto é reservada para ações principais, recomendação de etanol, economia, navegação ativa e marcadores importantes. Tons intermediários são derivados apenas dessas três cores.

## Privacidade e segurança

- Nenhum dado do usuário é enviado para um servidor próprio
- O PIN é uma proteção local de reabertura da interface neste dispositivo. Ele não criptografa o banco inteiro e não substitui senha de conta online
- Geolocalização só é usada quando o usuário toca nos botões de GPS
- Temperaturas, endereços digitados, consultas de rota e coordenadas são enviados aos serviços externos correspondentes quando esses recursos são usados
- Excluir a conta apaga somente os dados salvos neste navegador/perfil

## Limitações conhecidas

- Os preços são uma fotografia semanal da ANP. Para atualizar, baixe o `revendas_lpc` da nova semana no site da ANP, recalcule `PRECOS_SEED` e `POSTOS_SEED`, substitua as constantes no `index.html` e atualize `BASE_PRECO_VERSAO`
- O catálogo de modelos usa valores de referência aproximados e a mesma base de consumo para os anos listados de cada modelo. Para valores oficiais por ano/modelo, importe a tabela vigente do PBE do Inmetro
- A rota real e a busca de endereços dependem de serviços públicos. Limites de uso e indisponibilidade desses serviços podem exigir revisão
- O tempo de viagem é estimativa da rota, sem trânsito ao vivo
- O consumo real varia com trânsito, carga, velocidade, pneus, manutenção e clima
- O mapa usa Leaflet por CDN. Sem internet, o mapa não carrega, mas digitar o endereço e usar o GPS continuam disponíveis conforme a rede permitir

## Validação realizada

O site foi testado em navegador com fluxos automatizados e reais, incluindo:

- Cálculo etanol/gasolina e salvamento no histórico
- Persistência após recarregar a página
- Cadastro de veículo pelo catálogo e cadastro manual detalhado
- Perfil, PIN, encerramento de sessão e exclusão de conta
- Temperatura automática real e fallback sem rede
- Preços reais de São Paulo versus arquivo oficial da ANP
- Viagem por cidade e por endereço específico, com autocomplete, mapa, GPS e rota OSRM reais
- Layout em larguras de 390px, 1024px, 1440px e 1920px sem estouro horizontal da página
