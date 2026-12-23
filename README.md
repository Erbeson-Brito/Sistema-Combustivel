# Combustível+ — O combustível certo para o seu carro

Assistente pessoal para o motorista decidir o que abastecer: compara **etanol, gasolina, diesel e GNV** pelo custo real por quilômetro, considerando o veículo, os preços da região e a temperatura. Também planeja a viagem (rota, litros, custo, paradas) e acompanha o trajeto por GPS.

## Conteúdo do pacote

```
index.html              página do site
css/style.css           estilos (tema claro/escuro, responsivo)
css/leaflet.min.css     estilos do mapa
js/main.js              aplicação completa
js/vendor/leaflet.min.js biblioteca de mapas (Leaflet)
robots.txt              regras para buscadores
```

## Como abrir

Duas opções, sem instalar nada:

1. Abra `index.html` com duplo clique (funciona direto do disco).
2. Ou sirva por HTTP (melhora geolocalização e mapas em alguns navegadores):

```bash
python -m http.server 8080
# depois acesse http://localhost:8080/
```

Não há `npm install`, build ou bundler.

## Funcionalidades

- **Calculadora** — veículo (base local de 75 modelos ou catálogo FIPE completo), região e temperatura; mostra o melhor combustível, custo por km, consumo combinado e autonomia.
- **Viagem** — origem e destino com endereço estruturado: **CEP, estado, cidade, bairro, rua, número e local/ponto de referência** (ex.: escola, hospital, shopping). CEP preenche o endereço automaticamente; a distância usa rota rodoviária real e o resumo mostra litros, custo, comparativo entre combustíveis, margem de segurança, ida e volta e paradas de abastecimento conforme o tanque.
- **GPS** — mapa da rota, velocidade, distância restante/percorrida, tempo estimado e instruções curva a curva (com fallback por bússola quando o mapa/rota não está disponível).

## APIs e fontes de dados

- **FIPE** (parallelum / BrasilAPI) — marcas, modelos, anos e preços de veículos.
- **BrasilAPI / ViaCEP** — dados de CEP.
- **IBGE** — estados e municípios.
- **Photon (Komoot) e Nominatim (OpenStreetMap)** — geocodificação de endereços e locais; o Nominatim é usado com no máximo uma chamada a cada 1,1 s, seguindo a política de uso do serviço.
- **OSRM** — rota rodoviária entre origem e destino.
- **Open-Meteo** — temperatura atual da cidade.
- **ANP (espelho comunitário) / CombustivelAPI** — preços médios de combustíveis quando disponíveis.

Internet é opcional: sem conexão o app usa os preços de referência embutidos, a base local de veículos e estima a distância em linha reta (× 1,3).

## Privacidade

Todos os dados ficam no seu navegador. Nenhuma conta é criada e nada é enviado para servidores próprios: as chamadas externas são apenas as das APIs públicas listadas acima.

## Limitações conhecidas

- Preços e consumos do catálogo são referências aproximadas (PBE/Inmetro e ANP); confira o preço do posto e o manual do fabricante.
- Geocodificação depende do OpenStreetMap: locais que não existem na base não são encontrados.
- A navegação GPS depende de permissão de localização do navegador.

## Créditos

Código do app: projeto pessoal. Leaflet 1.9.4 (BSD-2-Clause) embutido; mapa © OpenStreetMap contributors; dados de preços de referência ANP.
