# Combustível+ (etanol ou gasolina)

Aplicativo web que indica se compensa abastecer com etanol ou gasolina, com base no seu veículo, nos preços da sua região e na temperatura da cidade.

## Como usar

1. Abra o arquivo `index.html` em qualquer navegador moderno (Chrome, Edge, Firefox ou Safari).
2. A página inicial abre direto, sem login.
3. Escolha sua região (cidade e UF), ou use a localização do aparelho para encontrar a cidade mais próxima.
4. Clique em **Entrar ou criar conta** para salvar sua garagem, suas consultas e seu perfil.

## Recursos

- **Página inicial:** resumo dos preços da sua região, veículos da garagem e histórico de consultas.
- **Cálculo:** informe o veículo e os preços e veja qual combustível compensa.
- **Simulador:** teste cenários de consumo e preço.
- **Viagem:** calcula rota e custo de combustível com mapa (Leaflet, incluso no arquivo).
- **Perfil:** edite nome, cidade e distância, finalize a sessão ou apague a conta.
- **Conta:** menu no canto superior direito com "Meu perfil" e "Finalizar sessão".
- **Backup:** exporta seus dados em arquivo para guardar ou transferir.

## Funciona sem internet?

Sim, com limitações:

- Os preços da região, os cálculos e a sua conta funcionam offline.
- A temperatura usa a última leitura salva da cidade, e o app avisa quando o dado é antigo.
- O mapa e o cálculo de rota precisam de internet.

## Onde ficam os dados

Tudo fica salvo **no próprio navegador**, em IndexedDB:

- Não há servidor: a conta vale só naquele navegador e naquele aparelho.
- Não existe recuperação de senha. Se você esquecer a senha, a conta precisa ser recriada.
- Limpar os dados do navegador apaga as contas e o histórico.

## Limitações conhecidas

- Os preços de combustível são dados de demonstração (referência ANP), não cotações ao vivo.
- Não há login entre aparelhos.
- Os testes automatizados foram feitos no Chromium, com respostas simuladas para as APIs de clima e rota.

## Arquivos

- `index.html`: o aplicativo completo, em um único arquivo.
- `README.md`: este guia.

## Tecnologias

HTML, CSS e JavaScript puros, sem frameworks. Mapa com Leaflet 1.9.4 (embutido). Clima pela Open-Meteo, rotas pela OSRM e busca de endereços pela Nominatim.
