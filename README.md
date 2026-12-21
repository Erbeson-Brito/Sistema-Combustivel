# Combustível+ — Etanol ou gasolina?

Assistente pessoal que compara **etanol** e **gasolina** e diz qual compensa, levando em conta o consumo do seu veículo, os preços da sua região e a temperatura.

> Apesar do nome, **não é** um sistema de gestão de posto: é um app para o motorista decidir o que abastecer.

## Funcionalidades

- **Painel** — resumo da última consulta, preços da região, dica do dia e gráfico relação × limite.
- **Calcular** — local por GPS ou cidade, tipo de veículo (carro/moto/diesel), consumo por garagem, catálogo ampliado de veículos (160 modelos com motor, potência, câmbio, categoria e consumo cidade/estrada) ou manual, preços e temperatura (com ajuste do etanol pelo frio). Mostra recomendação, economia e preço de equilíbrio. Modelos só gasolina/diesel pedem um modelo flex ou consumo manual.
- **Garagem** — cadastro de veículos (até 10) com consumo cidade/estrada (média ponderada 55% cidade / 45% estrada) ou consumo médio.
- **Preços na região** — base local com levantamento ANP da semana de 13 a 19/12/2026 (média, mínimo, máximo por município).
- **Viagem** — origem/destino com autocomplete, mapa, rota rodoviária, margem de segurança e litros/custo por combustível. Inclui navegação ao vivo estilo Waze (rastreio GPS, seta de direção, modo seguir, instruções curva a curva, ETA, velocidade e voz opcional, com fallback offline). O mapa permite arrastar com um dedo, controles de deslocamento/recentralizar/enquadrar/seguir e rota desenhada com setas de sentido da via.
- **Simulador de economia** — projeção mensal e anual, com gráfico de cruzamento de preços.
- **Histórico** — busca, filtro, abrir/excluir consultas e exportar CSV.
- **Perfil e configurações** — edição de dados, backup JSON, exportar CSV e apagar dados.

## Como abrir

Duas opções, **sem instalar nada**:

1. **Arquivo único (recomendado):** abra `index.html` com duplo clique. HTML, CSS, JS e fonte já estão embutidos.

Se quiser servir por HTTP (melhora geolocalização e mapas em alguns navegadores):

```bash
python -m http.server 8080
# depois acesse http://localhost:8080/
```

Não há `npm install`, build ou bundler.

## Estrutura

```
index.html              único arquivo: HTML, CSS, JS e fonte embutidos
css/                    fontes originais separadas (para edição)
  leaflet.min.css       Leaflet 1.9.4 (embutido)
  estilos.css           estilos originais
  design-system.css     tokens, temas claro/escuro e componentes
  mapa-melhorias.css    controles e ajustes do mapa (arrasto, setas de sentido)
  fonts/inter-latin-var.woff2
js/                     scripts originais separados (para edição)
  vendor/leaflet.min.js Leaflet 1.9.4 (embutido)
  app.js                aplicação
  catalogo-veiculos.js  catálogo estendido de veículos (window.CATALOGO_ESTENDIDO), mesclado ao MODELOS
  navegacao-gps.js      navegação ao vivo estilo Waze na aba Viagem
  mapa-melhorias.js     melhorias do mapa (arrasto de um dedo, controles, setas da rota)
  a11y.js               skip link, focus trap, reduced motion
```

`index.html` continua sendo o arquivo único com tudo embutido; os arquivos em `css/` e `js/` são as fontes separadas para edição.

## Dados e privacidade

- Os dados ficam **no próprio navegador** via IndexedDB (veículos, histórico, perfil). Se o navegador bloquear o banco, o app avisa e funciona em memória naquela aba.
- A "conta" é **local e demonstrativa**: a senha é guardada como hash SHA-256 com salt no seu navegador. Não é autenticação de servidor.
- Os **preços da ANP estão congelados** na semana de 13 a 19/12/2026 e o catálogo PBE tem entradas marcadas como "Exemplo".
- Internet é opcional e usada apenas para: temperatura (Open-Meteo), endereços (Nominatim/OSM), rota (OSRM) e tiles do mapa. Sem internet, o app usa os preços semeados e estima a distância em linha reta.

## Interface e acessibilidade

- Temas **escuro e claro** (automático pelo sistema ou manual).
- Identidade visual própria (asfalto/âmbar), tipografia Inter, escala de espaço 4/8 px.
- Skip link, foco visível, foco preso em diálogos (Escape fecha), `aria-live` em avisos e respeito a `prefers-reduced-motion`.
- Responsivo até mobile, com navegação inferior em telas pequenas.

## Regras de cálculo

- `fatorFrio(temp)` — abaixo de 20 °C, o rendimento do etanol cai 0,3% por grau, limitado a 30% de perda.
- `calcular(...)` — custo por km de cada combustível; recomenda o menor; `precoEquilibrio = preçoGasolina × limite`.
- `projetar(calc, kmMes)` — economia mensal e anual para um dado uso mensal.
- Consumo médio do veículo = `(cidade × 0,55) + (estrada × 0,45)`, arredondado a 1 casa.

## Limitações conhecidas

- Sem servidor: não há sincronização entre dispositivos nem login real.
- Preços e catálogo são dados estáticos embutidos.
- A navegação ao vivo depende de permissão de geolocalização e de internet para instruções detalhadas.
- O consumo do catálogo são valores aproximados de referência (PBE/Inmetro).
- O painel de navegação pode cobrir a barra inferior em telas pequenas.
- Nas prévias em iframe sandboxed, formulários e mapas podem ser bloqueados pelo ambiente (não é falha do app).

## Licença e créditos

Código do app: projeto pessoal. Leaflet 1.9.4 (BSD-2-Clause) embutido; dados de preços de referência ANP; mapa © OpenStreetMap contributors.
