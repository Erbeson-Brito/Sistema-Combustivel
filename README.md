# meus-sites

Projeto web estático, sem build e sem dependências.

```
meus-sites/
└── combustivel-mais/   inteligência de combustível · HTML, CSS e JavaScript puro
```

## Combustivel+

Assistente de combustível que cruza o veículo do usuário com os preços e a temperatura da cidade para indicar o combustível de menor custo por quilômetro.

- 75 veículos na base primária — motos, carros e veículos grandes (van, caminhão, ônibus) — com marca, modelo, faixa de anos, motor, potência, torque, câmbio, tração, carroceria, lugares, peso, tanque e consumo por combustível.
- Catálogo completo de marcas, modelos e anos via API pública da Tabela FIPE (`parallelum.com.br/fipe`), com fallback automático para a base local quando não há conexão.
- Ao escolher uma versão da FIPE, o site tenta casar com um modelo da base e mostra a versão e o valor FIPE na ficha; se não encontrar consumo/tanque, abre o cadastro manual já preenchido.
- Cadastro manual de veículo (marca/modelo, ano, tanque e consumo por combustível) para qualquer modelo que não esteja na base.
- Seletor de tipo de veículo (moto / carro / veículo grande) que filtra marcas e modelos, com ficha técnica do modelo e ano escolhidos.
- 16 cidades com preços de referência editáveis e temperatura buscada via Open-Meteo, com fallback para a média da cidade ou valor informado manualmente.
- Comparação entre etanol, gasolina, diesel S10 e GNV pelo custo por km, ajustada pela temperatura.
- Seção de viagem com origem e destino por cidade, bairro, rua ou CEP (BrasilAPI para CEP e Photon/OpenStreetMap para texto livre), com fallback aproximado para a cidade quando não há conexão.
- Resumo da viagem: distância estimada por estrada, litros necessários, custo, porcentagem do tanque e número de abastecimentos.
- Comparativo de combustíveis da viagem (litros e custo de cada um), com a melhor opção destacada. A viagem funciona assim que veículo, cidade e endereços estão definidos, mesmo sem clicar em “Calcular” na calculadora.
- GPS ao vivo com bússola, rumo, velocidade, distância restante/percorrida, ETA e link para o Google Maps.
- Sem login e sem cadastro.

### Como abrir

Não há provedor local: o site é só os arquivos. Abra `combustivel-mais/index.html` no navegador (duplo clique) ou no seu editor com preview.

Comportamento sem servidor:
- As fontes vêm do Google Fonts; sem internet, o navegador usa as fontes de fallback do sistema.
- A busca de temperatura pode ser bloqueada pelo navegador ao abrir via `file://`; nesse caso o site usa a média da cidade (ou o valor que você digitar).
- A geolocalização (cidade atual e GPS) depende da permissão do navegador; se for negada, o site mostra uma mensagem clara e permite escolher a cidade manualmente.
- Endereço por CEP ou texto livre usa serviços públicos (BrasilAPI, Photon/OpenStreetMap) e exige internet; sem conexão, o site tenta a cidade digitada como aproximação.
- O catálogo de veículos usa a API pública da Tabela FIPE; sem internet, o site cai automaticamente na base local e no cadastro manual.

## Especificações dos veículos

Além dos dados básicos (marca, modelo, ano), a ficha mostra motor, potência, torque, câmbio, tração, carroceria, lugares, peso, tanque e a faixa de anos de referência.

O consumo cidade/estrada é estimado a partir do consumo médio de referência do modelo, aplicando um perfil por tipo de veículo (carro, moto ou veículo grande). A comparação entre combustíveis usa a média ponderada (55% cidade / 45% estrada) e a viagem usa o consumo de estrada.

## Importante

Textos, nomes, consumos, preços, cidades, marcas e números são **dados fictícios de demonstração**. Substitua por informações reais antes de publicar. O site não substitui o manual do fabricante.
