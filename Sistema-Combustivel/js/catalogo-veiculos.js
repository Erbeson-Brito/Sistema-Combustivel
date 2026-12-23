/* Catálogo estendido de veículos (carros, motos e diesel).
   Valores APROXIMADOS de referência para consumo (cidade/estrada, km/L).
   NÃO são medições oficiais: confira sempre o consumo real no manual do
   proprietário ou no PBE do Inmetro (pbe.inmetro.gov.br).
   Contrato: cada item tem {marca, modelo, ano, tipo, categoria, motor,
   potenciaCv, cambio, combustivel, gc, ge, ec, ee}. Para motos, diesel e
   veículos só gasolina, ec/ee são null.
   Autossuficiente: depende apenas de window. */
window.CATALOGO_ESTENDIDO = [
  /* ---------- Chevrolet ---------- */
  {marca:"Chevrolet", modelo:"Onix 1.0 turbo", ano:2024, tipo:"carro", categoria:"Hatch", motor:"1.0 turbo flex", potenciaCv:116, cambio:"Automático", combustivel:"flex", gc:13.9, ge:17.4, ec:9.7, ee:12.1},
  {marca:"Chevrolet", modelo:"Onix 1.0 turbo", ano:2025, tipo:"carro", categoria:"Hatch", motor:"1.0 turbo flex", potenciaCv:116, cambio:"Automático", combustivel:"flex", gc:14.0, ge:17.5, ec:9.8, ee:12.2},
  {marca:"Chevrolet", modelo:"Onix 1.0 turbo", ano:2022, tipo:"carro", categoria:"Hatch", motor:"1.0 turbo flex", potenciaCv:116, cambio:"Automático", combustivel:"flex", gc:13.6, ge:17.0, ec:9.5, ee:11.8},
  {marca:"Chevrolet", modelo:"Onix 1.0", ano:2020, tipo:"carro", categoria:"Hatch", motor:"1.0 flex", potenciaCv:78, cambio:"Manual", combustivel:"flex", gc:12.9, ge:15.6, ec:9.0, ee:10.8},
  {marca:"Chevrolet", modelo:"Onix Plus 1.0 turbo", ano:2024, tipo:"carro", categoria:"Sedã", motor:"1.0 turbo flex", potenciaCv:116, cambio:"Automático", combustivel:"flex", gc:14.3, ge:17.6, ec:10.0, ee:12.4},
  {marca:"Chevrolet", modelo:"Onix Plus 1.0 turbo", ano:2021, tipo:"carro", categoria:"Sedã", motor:"1.0 turbo flex", potenciaCv:116, cambio:"Automático", combustivel:"flex", gc:14.0, ge:17.2, ec:9.8, ee:12.1},
  {marca:"Chevrolet", modelo:"Tracker 1.2 turbo", ano:2024, tipo:"carro", categoria:"SUV", motor:"1.2 turbo flex", potenciaCv:133, cambio:"Automático", combustivel:"flex", gc:11.8, ge:14.1, ec:8.2, ee:9.8},
  {marca:"Chevrolet", modelo:"Tracker 1.2 turbo", ano:2022, tipo:"carro", categoria:"SUV", motor:"1.2 turbo flex", potenciaCv:133, cambio:"Automático", combustivel:"flex", gc:11.6, ge:13.9, ec:8.1, ee:9.7},
  {marca:"Chevrolet", modelo:"Montana 1.2 turbo", ano:2024, tipo:"carro", categoria:"Picape", motor:"1.2 turbo flex", potenciaCv:133, cambio:"Automático", combustivel:"flex", gc:11.8, ge:14.2, ec:8.2, ee:9.9},
  {marca:"Chevrolet", modelo:"Spin 1.8", ano:2023, tipo:"carro", categoria:"Utilitário", motor:"1.8 flex", potenciaCv:111, cambio:"Automático", combustivel:"flex", gc:11.1, ge:13.7, ec:7.8, ee:9.5},
  {marca:"Chevrolet", modelo:"Cruze 1.4 turbo", ano:2019, tipo:"carro", categoria:"Sedã", motor:"1.4 turbo flex", potenciaCv:153, cambio:"Automático", combustivel:"flex", gc:11.3, ge:13.6, ec:7.9, ee:9.5},
  {marca:"Chevrolet", modelo:"Equinox 1.5 turbo", ano:2023, tipo:"carro", categoria:"SUV", motor:"1.5 turbo gasolina", potenciaCv:172, cambio:"Automático", combustivel:"gasolina", gc:9.8, ge:12.0, ec:null, ee:null},
  {marca:"Chevrolet", modelo:"Prisma 1.4", ano:2019, tipo:"carro", categoria:"Sedã", motor:"1.4 flex", potenciaCv:106, cambio:"Manual", combustivel:"flex", gc:12.2, ge:14.6, ec:8.5, ee:10.2},
  {marca:"Chevrolet", modelo:"Camaro 6.2 V8", ano:2020, tipo:"carro", categoria:"Esportivo", motor:"6.2 V8 gasolina", potenciaCv:461, cambio:"Automático", combustivel:"gasolina", gc:6.5, ge:9.0, ec:null, ee:null},
  {marca:"Chevrolet", modelo:"S10 2.8 diesel", ano:2024, tipo:"diesel", categoria:"Picape", motor:"2.8 turbodiesel", potenciaCv:200, cambio:"Automático", combustivel:"diesel", gc:10.2, ge:12.8, ec:null, ee:null},

  /* ---------- Volkswagen ---------- */
  {marca:"Volkswagen", modelo:"Polo Track 1.0", ano:2024, tipo:"carro", categoria:"Hatch", motor:"1.0 flex", potenciaCv:84, cambio:"Manual", combustivel:"flex", gc:13.5, ge:15.2, ec:9.5, ee:10.6},
  {marca:"Volkswagen", modelo:"Polo 1.0 TSI", ano:2024, tipo:"carro", categoria:"Hatch", motor:"1.0 turbo flex", potenciaCv:116, cambio:"Automático", combustivel:"flex", gc:12.8, ge:15.5, ec:9.0, ee:10.9},
  {marca:"Volkswagen", modelo:"Gol 1.0", ano:2022, tipo:"carro", categoria:"Hatch", motor:"1.0 flex", potenciaCv:71, cambio:"Manual", combustivel:"flex", gc:12.4, ge:14.0, ec:8.8, ee:9.7},
  {marca:"Volkswagen", modelo:"T-Cross 200TSI", ano:2024, tipo:"carro", categoria:"SUV", motor:"1.0 turbo flex", potenciaCv:128, cambio:"Automático", combustivel:"flex", gc:11.5, ge:13.5, ec:8.0, ee:9.5},
  {marca:"Volkswagen", modelo:"Nivus 200TSI", ano:2024, tipo:"carro", categoria:"SUV", motor:"1.0 turbo flex", potenciaCv:128, cambio:"Automático", combustivel:"flex", gc:12.0, ge:14.0, ec:8.4, ee:9.8},
  {marca:"Volkswagen", modelo:"Saveiro 1.6", ano:2023, tipo:"carro", categoria:"Picape", motor:"1.6 flex", potenciaCv:104, cambio:"Manual", combustivel:"flex", gc:11.8, ge:13.5, ec:8.2, ee:9.4},
  {marca:"Volkswagen", modelo:"Virtus 170TSI", ano:2024, tipo:"carro", categoria:"Sedã", motor:"1.0 turbo flex", potenciaCv:116, cambio:"Automático", combustivel:"flex", gc:12.0, ge:14.7, ec:8.4, ee:10.3},
  {marca:"Volkswagen", modelo:"Taos 1.4 TSI", ano:2023, tipo:"carro", categoria:"SUV", motor:"1.4 turbo flex", potenciaCv:150, cambio:"Automático", combustivel:"flex", gc:11.2, ge:13.8, ec:7.8, ee:9.6},
  {marca:"Volkswagen", modelo:"Jetta 1.4 TSI", ano:2020, tipo:"carro", categoria:"Sedã", motor:"1.4 turbo flex", potenciaCv:150, cambio:"Automático", combustivel:"flex", gc:11.5, ge:14.0, ec:8.0, ee:9.8},
  {marca:"Volkswagen", modelo:"Polo GTS 1.4 TSI", ano:2021, tipo:"carro", categoria:"Hatch", motor:"1.4 turbo flex", potenciaCv:150, cambio:"Automático", combustivel:"flex", gc:11.0, ge:13.2, ec:7.7, ee:9.2},
  {marca:"Volkswagen", modelo:"Up 1.0", ano:2018, tipo:"carro", categoria:"Hatch", motor:"1.0 flex", potenciaCv:82, cambio:"Manual", combustivel:"flex", gc:13.2, ge:15.0, ec:9.2, ee:10.5},
  {marca:"Volkswagen", modelo:"T-Cross 1.0 TSI", ano:2021, tipo:"carro", categoria:"SUV", motor:"1.0 turbo flex", potenciaCv:128, cambio:"Automático", combustivel:"flex", gc:11.4, ge:13.4, ec:8.0, ee:9.4},
  {marca:"Volkswagen", modelo:"Amarok 2.0 diesel", ano:2019, tipo:"diesel", categoria:"Picape", motor:"2.0 turbodiesel", potenciaCv:180, cambio:"Automático", combustivel:"diesel", gc:9.8, ge:12.0, ec:null, ee:null},

  /* ---------- Fiat ---------- */
  {marca:"Fiat", modelo:"Mobi 1.0", ano:2024, tipo:"carro", categoria:"Hatch", motor:"1.0 flex", potenciaCv:71, cambio:"Manual", combustivel:"flex", gc:13.8, ge:15.7, ec:9.7, ee:11.0},
  {marca:"Fiat", modelo:"Argo 1.0", ano:2024, tipo:"carro", categoria:"Hatch", motor:"1.0 flex", potenciaCv:75, cambio:"Manual", combustivel:"flex", gc:13.4, ge:15.3, ec:9.4, ee:10.6},
  {marca:"Fiat", modelo:"Argo 1.3", ano:2023, tipo:"carro", categoria:"Hatch", motor:"1.3 flex", potenciaCv:107, cambio:"Automático", combustivel:"flex", gc:12.6, ge:14.8, ec:8.8, ee:10.3},
  {marca:"Fiat", modelo:"Strada 1.3", ano:2024, tipo:"carro", categoria:"Picape", motor:"1.3 flex", potenciaCv:107, cambio:"Manual", combustivel:"flex", gc:11.6, ge:13.4, ec:8.1, ee:9.2},
  {marca:"Fiat", modelo:"Toro 1.3 turbo", ano:2024, tipo:"carro", categoria:"Picape", motor:"1.3 turbo flex", potenciaCv:185, cambio:"Automático", combustivel:"flex", gc:10.5, ge:12.3, ec:7.3, ee:8.6},
  {marca:"Fiat", modelo:"Uno 1.0", ano:2021, tipo:"carro", categoria:"Hatch", motor:"1.0 flex", potenciaCv:77, cambio:"Manual", combustivel:"flex", gc:13.7, ge:15.5, ec:9.6, ee:10.8},
  {marca:"Fiat", modelo:"Pulse 1.3", ano:2024, tipo:"carro", categoria:"SUV", motor:"1.3 flex", potenciaCv:107, cambio:"Automático", combustivel:"flex", gc:11.5, ge:13.8, ec:8.0, ee:9.6},
  {marca:"Fiat", modelo:"Fastback 1.3 turbo", ano:2024, tipo:"carro", categoria:"SUV", motor:"1.3 turbo flex", potenciaCv:185, cambio:"Automático", combustivel:"flex", gc:10.8, ge:13.0, ec:7.5, ee:9.0},
  {marca:"Fiat", modelo:"Cronos 1.3", ano:2023, tipo:"carro", categoria:"Sedã", motor:"1.3 flex", potenciaCv:107, cambio:"Automático", combustivel:"flex", gc:12.0, ge:14.2, ec:8.4, ee:9.9},
  {marca:"Fiat", modelo:"Mobi 1.0", ano:2019, tipo:"carro", categoria:"Hatch", motor:"1.0 flex", potenciaCv:72, cambio:"Manual", combustivel:"flex", gc:13.0, ge:15.0, ec:9.1, ee:10.5},
  {marca:"Fiat", modelo:"Punto 1.6", ano:2017, tipo:"carro", categoria:"Hatch", motor:"1.6 flex", potenciaCv:117, cambio:"Manual", combustivel:"flex", gc:11.0, ge:13.2, ec:7.7, ee:9.2},
  {marca:"Fiat", modelo:"Palio 1.4", ano:2016, tipo:"carro", categoria:"Hatch", motor:"1.4 flex", potenciaCv:85, cambio:"Manual", combustivel:"flex", gc:11.8, ge:13.8, ec:8.2, ee:9.6},
  {marca:"Fiat", modelo:"Toro 2.0 diesel", ano:2022, tipo:"diesel", categoria:"Picape", motor:"2.0 turbodiesel", potenciaCv:170, cambio:"Automático", combustivel:"diesel", gc:9.2, ge:11.5, ec:null, ee:null},
  {marca:"Fiat", modelo:"Ducato 2.3 diesel", ano:2021, tipo:"diesel", categoria:"Utilitário", motor:"2.3 turbodiesel", potenciaCv:127, cambio:"Manual", combustivel:"diesel", gc:7.5, ge:9.0, ec:null, ee:null},

  /* ---------- Hyundai ---------- */
  {marca:"Hyundai", modelo:"HB20 1.0", ano:2024, tipo:"carro", categoria:"Hatch", motor:"1.0 flex", potenciaCv:80, cambio:"Manual", combustivel:"flex", gc:13.2, ge:15.5, ec:9.3, ee:10.8},
  {marca:"Hyundai", modelo:"HB20S 1.0", ano:2024, tipo:"carro", categoria:"Sedã", motor:"1.0 flex", potenciaCv:80, cambio:"Automático", combustivel:"flex", gc:13.4, ge:15.8, ec:9.4, ee:11.0},
  {marca:"Hyundai", modelo:"Creta 1.0 turbo", ano:2024, tipo:"carro", categoria:"SUV", motor:"1.0 turbo flex", potenciaCv:120, cambio:"Automático", combustivel:"flex", gc:11.2, ge:13.0, ec:7.8, ee:9.0},
  {marca:"Hyundai", modelo:"Creta 1.0 turbo", ano:2026, tipo:"carro", categoria:"SUV", motor:"1.0 turbo flex", potenciaCv:120, cambio:"Automático", combustivel:"flex", gc:11.3, ge:13.1, ec:7.9, ee:9.1},
  {marca:"Hyundai", modelo:"Creta 1.6", ano:2022, tipo:"carro", categoria:"SUV", motor:"1.6 flex", potenciaCv:123, cambio:"Automático", combustivel:"flex", gc:11.0, ge:13.4, ec:7.7, ee:9.3},
  {marca:"Hyundai", modelo:"HB20 1.6", ano:2019, tipo:"carro", categoria:"Hatch", motor:"1.6 flex", potenciaCv:123, cambio:"Automático", combustivel:"flex", gc:12.0, ge:14.5, ec:8.4, ee:10.1},
  {marca:"Hyundai", modelo:"Tucson 1.6 turbo", ano:2023, tipo:"carro", categoria:"SUV", motor:"1.6 turbo gasolina", potenciaCv:177, cambio:"Automático", combustivel:"gasolina", gc:10.5, ge:12.8, ec:null, ee:null},
  {marca:"Hyundai", modelo:"HB20X 1.6", ano:2018, tipo:"carro", categoria:"SUV", motor:"1.6 flex", potenciaCv:122, cambio:"Automático", combustivel:"flex", gc:11.5, ge:13.5, ec:8.0, ee:9.4},
  {marca:"Hyundai", modelo:"ix35 2.0", ano:2016, tipo:"carro", categoria:"SUV", motor:"2.0 flex", potenciaCv:168, cambio:"Automático", combustivel:"flex", gc:9.8, ge:12.2, ec:6.9, ee:8.5},
  {marca:"Hyundai", modelo:"Tucson 2.0", ano:2019, tipo:"carro", categoria:"SUV", motor:"2.0 flex", potenciaCv:167, cambio:"Automático", combustivel:"flex", gc:9.9, ge:12.0, ec:7.0, ee:8.4},
  {marca:"Hyundai", modelo:"Creta 2.0", ano:2021, tipo:"carro", categoria:"SUV", motor:"2.0 flex", potenciaCv:167, cambio:"Automático", combustivel:"flex", gc:10.2, ge:12.4, ec:7.1, ee:8.6},

  /* ---------- Toyota ---------- */
  {marca:"Toyota", modelo:"Etios 1.5", ano:2021, tipo:"carro", categoria:"Hatch", motor:"1.5 flex", potenciaCv:107, cambio:"Manual", combustivel:"flex", gc:12.6, ge:14.5, ec:8.8, ee:10.1},
  {marca:"Toyota", modelo:"Corolla 2.0", ano:2024, tipo:"carro", categoria:"Sedã", motor:"2.0 flex", potenciaCv:177, cambio:"Automático", combustivel:"flex", gc:11.8, ge:14.0, ec:8.2, ee:9.7},
  {marca:"Toyota", modelo:"Corolla Cross 2.0", ano:2024, tipo:"carro", categoria:"SUV", motor:"2.0 flex", potenciaCv:177, cambio:"Automático", combustivel:"flex", gc:11.5, ge:13.7, ec:8.0, ee:9.6},
  {marca:"Toyota", modelo:"Yaris 1.5", ano:2023, tipo:"carro", categoria:"Hatch", motor:"1.5 flex", potenciaCv:110, cambio:"Automático", combustivel:"flex", gc:12.5, ge:14.6, ec:8.7, ee:10.2},
  {marca:"Toyota", modelo:"Yaris Sedan 1.5", ano:2022, tipo:"carro", categoria:"Sedã", motor:"1.5 flex", potenciaCv:110, cambio:"CVT", combustivel:"flex", gc:12.3, ge:14.5, ec:8.6, ee:10.1},
  {marca:"Toyota", modelo:"Corolla 1.8", ano:2016, tipo:"carro", categoria:"Sedã", motor:"1.8 flex", potenciaCv:139, cambio:"CVT", combustivel:"flex", gc:11.3, ge:13.8, ec:7.9, ee:9.6},
  {marca:"Toyota", modelo:"RAV4 2.0", ano:2021, tipo:"carro", categoria:"SUV", motor:"2.0 gasolina", potenciaCv:177, cambio:"CVT", combustivel:"gasolina", gc:10.8, ge:13.0, ec:null, ee:null},
  {marca:"Toyota", modelo:"Corolla Altis 2.0", ano:2019, tipo:"carro", categoria:"Sedã", motor:"2.0 flex", potenciaCv:177, cambio:"CVT", combustivel:"flex", gc:11.2, ge:13.5, ec:7.8, ee:9.4},
  {marca:"Toyota", modelo:"Prius 1.8 híbrido", ano:2019, tipo:"carro", categoria:"Hatch", motor:"1.8 híbrido gasolina", potenciaCv:122, cambio:"CVT", combustivel:"gasolina", gc:18.0, ge:18.5, ec:null, ee:null},
  {marca:"Toyota", modelo:"Hilux 2.7 flex", ano:2021, tipo:"carro", categoria:"Picape", motor:"2.7 flex", potenciaCv:163, cambio:"Automático", combustivel:"flex", gc:8.0, ge:10.0, ec:5.6, ee:7.0},
  {marca:"Toyota", modelo:"Hilux 2.8 diesel", ano:2024, tipo:"diesel", categoria:"Picape", motor:"2.8 turbodiesel", potenciaCv:204, cambio:"Automático", combustivel:"diesel", gc:9.0, ge:10.8, ec:null, ee:null},
  {marca:"Toyota", modelo:"SW4 2.8 diesel", ano:2022, tipo:"diesel", categoria:"SUV", motor:"2.8 turbodiesel", potenciaCv:204, cambio:"Automático", combustivel:"diesel", gc:8.5, ge:10.2, ec:null, ee:null},

  /* ---------- Honda (carros) ---------- */
  {marca:"Honda", modelo:"City 1.5", ano:2024, tipo:"carro", categoria:"Sedã", motor:"1.5 flex", potenciaCv:126, cambio:"CVT", combustivel:"flex", gc:12.9, ge:15.6, ec:9.0, ee:10.8},
  {marca:"Honda", modelo:"HR-V 1.5 turbo", ano:2024, tipo:"carro", categoria:"SUV", motor:"1.5 turbo flex", potenciaCv:126, cambio:"CVT", combustivel:"flex", gc:11.2, ge:12.5, ec:7.8, ee:8.7},
  {marca:"Honda", modelo:"WR-V 1.5", ano:2022, tipo:"carro", categoria:"SUV", motor:"1.5 flex", potenciaCv:115, cambio:"CVT", combustivel:"flex", gc:11.7, ge:14.0, ec:8.2, ee:9.8},
  {marca:"Honda", modelo:"Civic 2.0 flex", ano:2021, tipo:"carro", categoria:"Sedã", motor:"2.0 flex", potenciaCv:155, cambio:"CVT", combustivel:"flex", gc:11.0, ge:13.2, ec:7.7, ee:9.2},
  {marca:"Honda", modelo:"Civic 1.5 turbo", ano:2019, tipo:"carro", categoria:"Sedã", motor:"1.5 turbo flex", potenciaCv:173, cambio:"CVT", combustivel:"flex", gc:11.5, ge:13.8, ec:8.0, ee:9.6},
  {marca:"Honda", modelo:"Fit 1.5", ano:2020, tipo:"carro", categoria:"Hatch", motor:"1.5 flex", potenciaCv:116, cambio:"CVT", combustivel:"flex", gc:12.6, ge:15.2, ec:8.8, ee:10.6},
  {marca:"Honda", modelo:"CR-V 2.0", ano:2021, tipo:"carro", categoria:"SUV", motor:"2.0 gasolina", potenciaCv:155, cambio:"CVT", combustivel:"gasolina", gc:10.2, ge:12.5, ec:null, ee:null},
  {marca:"Honda", modelo:"City 1.5", ano:2018, tipo:"carro", categoria:"Sedã", motor:"1.5 flex", potenciaCv:116, cambio:"CVT", combustivel:"flex", gc:12.4, ge:14.8, ec:8.7, ee:10.3},
  {marca:"Honda", modelo:"Accord 2.0", ano:2019, tipo:"carro", categoria:"Sedã", motor:"2.0 gasolina", potenciaCv:155, cambio:"CVT", combustivel:"gasolina", gc:9.5, ge:11.8, ec:null, ee:null},

  /* ---------- Ford ---------- */
  {marca:"Ford", modelo:"Ka 1.0", ano:2021, tipo:"carro", categoria:"Hatch", motor:"1.0 flex", potenciaCv:85, cambio:"Manual", combustivel:"flex", gc:12.6, ge:14.4, ec:8.8, ee:10.0},
  {marca:"Ford", modelo:"EcoSport 1.5", ano:2021, tipo:"carro", categoria:"SUV", motor:"1.5 flex", potenciaCv:123, cambio:"Automático", combustivel:"flex", gc:11.0, ge:13.2, ec:7.7, ee:9.2},
  {marca:"Ford", modelo:"Territory 1.5 turbo", ano:2023, tipo:"carro", categoria:"SUV", motor:"1.5 turbo gasolina", potenciaCv:150, cambio:"CVT", combustivel:"gasolina", gc:10.5, ge:12.8, ec:null, ee:null},
  {marca:"Ford", modelo:"Bronco Sport 2.0", ano:2022, tipo:"carro", categoria:"SUV", motor:"2.0 turbo gasolina", potenciaCv:250, cambio:"Automático", combustivel:"gasolina", gc:9.8, ge:11.5, ec:null, ee:null},
  {marca:"Ford", modelo:"Ka Sedan 1.5", ano:2020, tipo:"carro", categoria:"Sedã", motor:"1.5 flex", potenciaCv:123, cambio:"Automático", combustivel:"flex", gc:11.4, ge:13.6, ec:8.0, ee:9.5},
  {marca:"Ford", modelo:"Edge 2.0", ano:2018, tipo:"carro", categoria:"SUV", motor:"2.0 turbo gasolina", potenciaCv:250, cambio:"Automático", combustivel:"gasolina", gc:9.0, ge:11.0, ec:null, ee:null},
  {marca:"Ford", modelo:"Ranger 3.2 diesel", ano:2024, tipo:"diesel", categoria:"Picape", motor:"3.2 turbodiesel", potenciaCv:200, cambio:"Automático", combustivel:"diesel", gc:8.8, ge:10.5, ec:null, ee:null},
  {marca:"Ford", modelo:"Ranger 2.2 diesel", ano:2019, tipo:"diesel", categoria:"Picape", motor:"2.2 turbodiesel", potenciaCv:160, cambio:"Manual", combustivel:"diesel", gc:8.5, ge:10.0, ec:null, ee:null},
  {marca:"Ford", modelo:"F-250 3.9 diesel", ano:2016, tipo:"diesel", categoria:"Picape", motor:"3.9 turbodiesel", potenciaCv:203, cambio:"Manual", combustivel:"diesel", gc:7.5, ge:9.2, ec:null, ee:null},

  /* ---------- Renault ---------- */
  {marca:"Renault", modelo:"Kwid 1.0", ano:2024, tipo:"carro", categoria:"Hatch", motor:"1.0 flex", potenciaCv:71, cambio:"Manual", combustivel:"flex", gc:14.9, ge:16.0, ec:10.4, ee:11.2},
  {marca:"Renault", modelo:"Sandero 1.0", ano:2022, tipo:"carro", categoria:"Hatch", motor:"1.0 flex", potenciaCv:79, cambio:"Manual", combustivel:"flex", gc:11.6, ge:13.5, ec:8.1, ee:9.4},
  {marca:"Renault", modelo:"Duster 1.6", ano:2023, tipo:"carro", categoria:"SUV", motor:"1.6 flex", potenciaCv:120, cambio:"CVT", combustivel:"flex", gc:11.2, ge:13.8, ec:7.8, ee:9.6},
  {marca:"Renault", modelo:"Captur 1.6", ano:2022, tipo:"carro", categoria:"SUV", motor:"1.6 flex", potenciaCv:120, cambio:"CVT", combustivel:"flex", gc:11.0, ge:13.5, ec:7.7, ee:9.4},
  {marca:"Renault", modelo:"Oroch 1.6", ano:2023, tipo:"carro", categoria:"Picape", motor:"1.6 flex", potenciaCv:120, cambio:"CVT", combustivel:"flex", gc:10.8, ge:13.0, ec:7.5, ee:9.0},
  {marca:"Renault", modelo:"Logan 1.0", ano:2021, tipo:"carro", categoria:"Sedã", motor:"1.0 flex", potenciaCv:79, cambio:"Manual", combustivel:"flex", gc:12.0, ge:13.8, ec:8.4, ee:9.6},
  {marca:"Renault", modelo:"Duster 1.3 turbo", ano:2024, tipo:"carro", categoria:"SUV", motor:"1.3 turbo flex", potenciaCv:170, cambio:"CVT", combustivel:"flex", gc:10.8, ge:13.0, ec:7.5, ee:9.0},
  {marca:"Renault", modelo:"Kwid 1.0", ano:2018, tipo:"carro", categoria:"Hatch", motor:"1.0 flex", potenciaCv:68, cambio:"Manual", combustivel:"flex", gc:14.2, ge:15.5, ec:9.9, ee:10.8},
  {marca:"Renault", modelo:"Sandero Stepway 1.6", ano:2020, tipo:"carro", categoria:"SUV", motor:"1.6 flex", potenciaCv:118, cambio:"CVT", combustivel:"flex", gc:10.9, ge:13.2, ec:7.6, ee:9.2},
  {marca:"Renault", modelo:"Fluence 2.0", ano:2017, tipo:"carro", categoria:"Sedã", motor:"2.0 flex", potenciaCv:143, cambio:"CVT", combustivel:"flex", gc:10.5, ge:12.8, ec:7.3, ee:8.9},

  /* ---------- Nissan ---------- */
  {marca:"Nissan", modelo:"March 1.6", ano:2021, tipo:"carro", categoria:"Hatch", motor:"1.6 flex", potenciaCv:111, cambio:"Manual", combustivel:"flex", gc:12.3, ge:14.0, ec:8.6, ee:9.8},
  {marca:"Nissan", modelo:"Kicks 1.6", ano:2024, tipo:"carro", categoria:"SUV", motor:"1.6 flex", potenciaCv:114, cambio:"CVT", combustivel:"flex", gc:12.0, ge:14.2, ec:8.4, ee:9.9},
  {marca:"Nissan", modelo:"Versa 1.6", ano:2024, tipo:"carro", categoria:"Sedã", motor:"1.6 flex", potenciaCv:114, cambio:"CVT", combustivel:"flex", gc:12.8, ge:15.0, ec:8.9, ee:10.5},
  {marca:"Nissan", modelo:"Kicks 1.3 turbo", ano:2023, tipo:"carro", categoria:"SUV", motor:"1.3 turbo flex", potenciaCv:187, cambio:"CVT", combustivel:"flex", gc:11.0, ge:13.2, ec:7.7, ee:9.2},
  {marca:"Nissan", modelo:"Sentra 2.0", ano:2019, tipo:"carro", categoria:"Sedã", motor:"2.0 flex", potenciaCv:140, cambio:"CVT", combustivel:"flex", gc:11.0, ge:13.5, ec:7.7, ee:9.4},
  {marca:"Nissan", modelo:"Versa 1.6", ano:2017, tipo:"carro", categoria:"Sedã", motor:"1.6 flex", potenciaCv:111, cambio:"CVT", combustivel:"flex", gc:11.8, ge:14.0, ec:8.2, ee:9.8},
  {marca:"Nissan", modelo:"March 1.0", ano:2018, tipo:"carro", categoria:"Hatch", motor:"1.0 flex", potenciaCv:76, cambio:"Manual", combustivel:"flex", gc:12.6, ge:14.2, ec:8.8, ee:9.9},
  {marca:"Nissan", modelo:"Frontier 2.5 diesel", ano:2024, tipo:"diesel", categoria:"Picape", motor:"2.5 turbodiesel", potenciaCv:190, cambio:"Automático", combustivel:"diesel", gc:8.5, ge:10.2, ec:null, ee:null},

  /* ---------- Jeep ---------- */
  {marca:"Jeep", modelo:"Renegade 1.3 turbo", ano:2024, tipo:"carro", categoria:"SUV", motor:"1.3 turbo flex", potenciaCv:185, cambio:"Automático", combustivel:"flex", gc:10.8, ge:12.0, ec:7.5, ee:8.4},
  {marca:"Jeep", modelo:"Compass 1.3 turbo", ano:2024, tipo:"carro", categoria:"SUV", motor:"1.3 turbo flex", potenciaCv:185, cambio:"Automático", combustivel:"flex", gc:10.5, ge:12.8, ec:7.3, ee:8.9},
  {marca:"Jeep", modelo:"Renegade 1.8", ano:2019, tipo:"carro", categoria:"SUV", motor:"1.8 flex", potenciaCv:139, cambio:"Automático", combustivel:"flex", gc:10.0, ge:12.0, ec:7.0, ee:8.4},
  {marca:"Jeep", modelo:"Commander 1.3 turbo", ano:2023, tipo:"carro", categoria:"SUV", motor:"1.3 turbo flex", potenciaCv:185, cambio:"Automático", combustivel:"flex", gc:9.8, ge:12.0, ec:6.9, ee:8.4},
  {marca:"Jeep", modelo:"Cherokee 3.2", ano:2018, tipo:"carro", categoria:"SUV", motor:"3.2 V6 gasolina", potenciaCv:272, cambio:"Automático", combustivel:"gasolina", gc:8.5, ge:10.5, ec:null, ee:null},
  {marca:"Jeep", modelo:"Compass 2.0 diesel", ano:2022, tipo:"diesel", categoria:"SUV", motor:"2.0 turbodiesel", potenciaCv:170, cambio:"Automático", combustivel:"diesel", gc:9.0, ge:11.2, ec:null, ee:null},

  /* ---------- Peugeot ---------- */
  {marca:"Peugeot", modelo:"208 1.6", ano:2023, tipo:"carro", categoria:"Hatch", motor:"1.6 flex", potenciaCv:118, cambio:"Automático", combustivel:"flex", gc:11.8, ge:14.3, ec:8.2, ee:10.0},
  {marca:"Peugeot", modelo:"2008 1.6", ano:2022, tipo:"carro", categoria:"SUV", motor:"1.6 flex", potenciaCv:118, cambio:"Automático", combustivel:"flex", gc:11.0, ge:13.3, ec:7.7, ee:9.3},
  {marca:"Peugeot", modelo:"208 1.0", ano:2024, tipo:"carro", categoria:"Hatch", motor:"1.0 flex", potenciaCv:75, cambio:"Manual", combustivel:"flex", gc:13.0, ge:15.0, ec:9.1, ee:10.5},
  {marca:"Peugeot", modelo:"3008 1.6 turbo", ano:2021, tipo:"carro", categoria:"SUV", motor:"1.6 turbo gasolina", potenciaCv:165, cambio:"Automático", combustivel:"gasolina", gc:10.5, ge:12.8, ec:null, ee:null},
  {marca:"Peugeot", modelo:"2008 1.0 turbo", ano:2024, tipo:"carro", categoria:"SUV", motor:"1.0 turbo flex", potenciaCv:130, cambio:"CVT", combustivel:"flex", gc:11.5, ge:13.5, ec:8.0, ee:9.5},
  {marca:"Peugeot", modelo:"308 2.0", ano:2018, tipo:"carro", categoria:"Hatch", motor:"2.0 flex", potenciaCv:157, cambio:"Automático", combustivel:"flex", gc:10.2, ge:12.6, ec:7.1, ee:8.8},

  /* ---------- Citroën ---------- */
  {marca:"Citroën", modelo:"C3 1.0", ano:2024, tipo:"carro", categoria:"Hatch", motor:"1.0 flex", potenciaCv:75, cambio:"Manual", combustivel:"flex", gc:13.2, ge:15.0, ec:9.2, ee:10.5},
  {marca:"Citroën", modelo:"C4 Cactus 1.6", ano:2023, tipo:"carro", categoria:"SUV", motor:"1.6 flex", potenciaCv:118, cambio:"Automático", combustivel:"flex", gc:11.4, ge:13.8, ec:8.0, ee:9.6},
  {marca:"Citroën", modelo:"C3 Aircross 1.0 turbo", ano:2024, tipo:"carro", categoria:"SUV", motor:"1.0 turbo flex", potenciaCv:125, cambio:"CVT", combustivel:"flex", gc:11.2, ge:13.2, ec:7.8, ee:9.2},
  {marca:"Citroën", modelo:"C3 1.6", ano:2019, tipo:"carro", categoria:"Hatch", motor:"1.6 flex", potenciaCv:118, cambio:"Automático", combustivel:"flex", gc:11.5, ge:13.5, ec:8.0, ee:9.4},
  {marca:"Citroën", modelo:"C3 Picasso 1.6", ano:2016, tipo:"carro", categoria:"Utilitário", motor:"1.6 flex", potenciaCv:115, cambio:"Manual", combustivel:"flex", gc:10.8, ge:13.0, ec:7.5, ee:9.0},

  /* ---------- Mitsubishi ---------- */
  {marca:"Mitsubishi", modelo:"ASX 2.0", ano:2019, tipo:"carro", categoria:"SUV", motor:"2.0 flex", potenciaCv:160, cambio:"CVT", combustivel:"flex", gc:10.2, ge:12.5, ec:7.1, ee:8.7},
  {marca:"Mitsubishi", modelo:"Outlander 2.0", ano:2021, tipo:"carro", categoria:"SUV", motor:"2.0 flex", potenciaCv:160, cambio:"CVT", combustivel:"flex", gc:9.8, ge:12.0, ec:6.9, ee:8.4},
  {marca:"Mitsubishi", modelo:"Eclipse Cross 1.5 turbo", ano:2022, tipo:"carro", categoria:"SUV", motor:"1.5 turbo gasolina", potenciaCv:165, cambio:"CVT", combustivel:"gasolina", gc:10.2, ge:12.5, ec:null, ee:null},
  {marca:"Mitsubishi", modelo:"L200 Triton 2.4 diesel", ano:2024, tipo:"diesel", categoria:"Picape", motor:"2.4 turbodiesel", potenciaCv:190, cambio:"Automático", combustivel:"diesel", gc:8.2, ge:10.0, ec:null, ee:null},
  {marca:"Mitsubishi", modelo:"Pajero Sport 2.4 diesel", ano:2020, tipo:"diesel", categoria:"SUV", motor:"2.4 turbodiesel", potenciaCv:190, cambio:"Automático", combustivel:"diesel", gc:8.0, ge:9.8, ec:null, ee:null},

  /* ---------- Suzuki (carros) ---------- */
  {marca:"Suzuki", modelo:"Jimny 1.5", ano:2023, tipo:"carro", categoria:"SUV", motor:"1.5 gasolina", potenciaCv:108, cambio:"Automático", combustivel:"gasolina", gc:10.8, ge:12.5, ec:null, ee:null},
  {marca:"Suzuki", modelo:"S-Cross 1.4 turbo", ano:2022, tipo:"carro", categoria:"SUV", motor:"1.4 turbo flex", potenciaCv:129, cambio:"Automático", combustivel:"flex", gc:11.2, ge:13.5, ec:7.8, ee:9.4},
  {marca:"Suzuki", modelo:"Vitara 1.4 turbo", ano:2024, tipo:"carro", categoria:"SUV", motor:"1.4 turbo flex", potenciaCv:129, cambio:"Automático", combustivel:"flex", gc:11.5, ge:13.8, ec:8.0, ee:9.6},
  {marca:"Suzuki", modelo:"Swift 1.2", ano:2019, tipo:"carro", categoria:"Hatch", motor:"1.2 flex", potenciaCv:88, cambio:"CVT", combustivel:"flex", gc:12.5, ge:14.8, ec:8.7, ee:10.3},

  /* ---------- Kia ---------- */
  {marca:"Kia", modelo:"Sportage 1.6 turbo", ano:2023, tipo:"carro", categoria:"SUV", motor:"1.6 turbo gasolina", potenciaCv:180, cambio:"Automático", combustivel:"gasolina", gc:10.2, ge:12.5, ec:null, ee:null},
  {marca:"Kia", modelo:"Seltos 1.6", ano:2022, tipo:"carro", categoria:"SUV", motor:"1.6 flex", potenciaCv:123, cambio:"CVT", combustivel:"flex", gc:10.8, ge:13.0, ec:7.5, ee:9.0},
  {marca:"Kia", modelo:"Stonic 1.4", ano:2020, tipo:"carro", categoria:"SUV", motor:"1.4 flex", potenciaCv:100, cambio:"CVT", combustivel:"flex", gc:11.0, ge:13.2, ec:7.7, ee:9.2},
  {marca:"Kia", modelo:"Cerato 2.0", ano:2019, tipo:"carro", categoria:"Sedã", motor:"2.0 flex", potenciaCv:150, cambio:"Automático", combustivel:"flex", gc:10.8, ge:13.0, ec:7.5, ee:9.0},
  {marca:"Kia", modelo:"Picanto 1.0", ano:2019, tipo:"carro", categoria:"Hatch", motor:"1.0 flex", potenciaCv:80, cambio:"Manual", combustivel:"flex", gc:13.0, ge:15.0, ec:9.1, ee:10.5},

  /* ---------- Caoa Chery ---------- */
  {marca:"Caoa Chery", modelo:"Tiggo 5X 1.5 turbo", ano:2023, tipo:"carro", categoria:"SUV", motor:"1.5 turbo flex", potenciaCv:150, cambio:"CVT", combustivel:"flex", gc:10.5, ge:12.8, ec:7.3, ee:8.9},
  {marca:"Caoa Chery", modelo:"Tiggo 7 1.6 turbo", ano:2022, tipo:"carro", categoria:"SUV", motor:"1.6 turbo gasolina", potenciaCv:187, cambio:"Automático", combustivel:"gasolina", gc:9.8, ge:12.0, ec:null, ee:null},
  {marca:"Caoa Chery", modelo:"Arrizo 6 1.5 turbo", ano:2021, tipo:"carro", categoria:"Sedã", motor:"1.5 turbo flex", potenciaCv:150, cambio:"CVT", combustivel:"flex", gc:10.8, ge:13.0, ec:7.5, ee:9.0},
  {marca:"Caoa Chery", modelo:"Tiggo 3X 1.5", ano:2020, tipo:"carro", categoria:"SUV", motor:"1.5 flex", potenciaCv:113, cambio:"Automático", combustivel:"flex", gc:11.0, ge:13.0, ec:7.7, ee:9.0},

  /* ---------- BYD (híbridos a gasolina) ---------- */
  {marca:"BYD", modelo:"Song Plus DM-i", ano:2024, tipo:"carro", categoria:"SUV", motor:"1.5 híbrido plug-in", potenciaCv:235, cambio:"Automático", combustivel:"gasolina", gc:16.0, ge:18.5, ec:null, ee:null},
  {marca:"BYD", modelo:"King DM-i", ano:2024, tipo:"carro", categoria:"Sedã", motor:"1.5 híbrido plug-in", potenciaCv:235, cambio:"Automático", combustivel:"gasolina", gc:15.5, ge:18.0, ec:null, ee:null},
  {marca:"BYD", modelo:"Seal DM-i", ano:2024, tipo:"carro", categoria:"SUV", motor:"1.5 híbrido plug-in", potenciaCv:218, cambio:"Automático", combustivel:"gasolina", gc:14.5, ge:17.0, ec:null, ee:null},

  /* ---------- GWM ---------- */
  {marca:"GWM", modelo:"Haval H6 2.0 turbo", ano:2023, tipo:"carro", categoria:"SUV", motor:"2.0 turbo gasolina", potenciaCv:224, cambio:"Automático", combustivel:"gasolina", gc:9.5, ge:11.8, ec:null, ee:null},
  {marca:"GWM", modelo:"Haval Jolion 1.5 turbo", ano:2024, tipo:"carro", categoria:"SUV", motor:"1.5 turbo gasolina", potenciaCv:150, cambio:"Automático", combustivel:"gasolina", gc:10.2, ge:12.5, ec:null, ee:null},
  {marca:"GWM", modelo:"Haval H6 HEV", ano:2024, tipo:"carro", categoria:"SUV", motor:"1.5 híbrido", potenciaCv:243, cambio:"Automático", combustivel:"gasolina", gc:17.5, ge:19.0, ec:null, ee:null},
  {marca:"GWM", modelo:"Poer 2.0 diesel", ano:2023, tipo:"diesel", categoria:"Picape", motor:"2.0 turbodiesel", potenciaCv:163, cambio:"Automático", combustivel:"diesel", gc:8.0, ge:9.8, ec:null, ee:null},

  /* ---------- Ram ---------- */
  {marca:"Ram", modelo:"1500 3.6 V6", ano:2020, tipo:"carro", categoria:"Picape", motor:"3.6 V6 gasolina", potenciaCv:305, cambio:"Automático", combustivel:"gasolina", gc:6.8, ge:9.2, ec:null, ee:null},
  {marca:"Ram", modelo:"Rampage 2.0 diesel", ano:2024, tipo:"diesel", categoria:"Picape", motor:"2.0 turbodiesel", potenciaCv:200, cambio:"Automático", combustivel:"diesel", gc:8.5, ge:10.5, ec:null, ee:null},

  /* ---------- Motos: Honda ---------- */
  {marca:"Honda", modelo:"CG 160 Fan", ano:2023, tipo:"moto", categoria:"Moto", motor:"160cc monocilíndrico", potenciaCv:15, cambio:"Manual", combustivel:"gasolina", gc:38.0, ge:41.0, ec:null, ee:null},
  {marca:"Honda", modelo:"Biz 125", ano:2022, tipo:"moto", categoria:"Moto", motor:"125cc monocilíndrico", potenciaCv:9, cambio:"Manual", combustivel:"gasolina", gc:42.0, ge:45.0, ec:null, ee:null},
  {marca:"Honda", modelo:"NXR 160 Bros", ano:2024, tipo:"moto", categoria:"Moto", motor:"160cc monocilíndrico", potenciaCv:14, cambio:"Manual", combustivel:"gasolina", gc:33.0, ge:36.0, ec:null, ee:null},
  {marca:"Honda", modelo:"PCX 160", ano:2023, tipo:"moto", categoria:"Moto", motor:"160cc monocilíndrico", potenciaCv:16, cambio:"CVT", combustivel:"gasolina", gc:35.0, ge:38.0, ec:null, ee:null},

  /* ---------- Motos: Yamaha ---------- */
  {marca:"Yamaha", modelo:"Factor 150", ano:2023, tipo:"moto", categoria:"Moto", motor:"149cc monocilíndrico", potenciaCv:12, cambio:"Manual", combustivel:"gasolina", gc:38.0, ge:41.0, ec:null, ee:null},
  {marca:"Yamaha", modelo:"Fazer 250", ano:2022, tipo:"moto", categoria:"Moto", motor:"250cc monocilíndrico", potenciaCv:21, cambio:"Manual", combustivel:"gasolina", gc:30.0, ge:33.0, ec:null, ee:null},
  {marca:"Yamaha", modelo:"NMAX 160", ano:2024, tipo:"moto", categoria:"Moto", motor:"155cc monocilíndrico", potenciaCv:15, cambio:"CVT", combustivel:"gasolina", gc:34.0, ge:37.0, ec:null, ee:null},
  {marca:"Yamaha", modelo:"MT-03", ano:2021, tipo:"moto", categoria:"Moto", motor:"321cc bicilíndrico", potenciaCv:42, cambio:"Manual", combustivel:"gasolina", gc:22.0, ge:25.0, ec:null, ee:null},
  {marca:"Yamaha", modelo:"Crosser 150", ano:2021, tipo:"moto", categoria:"Moto", motor:"149cc monocilíndrico", potenciaCv:12, cambio:"Manual", combustivel:"gasolina", gc:35.0, ge:38.0, ec:null, ee:null},

  /* ---------- Motos: Suzuki ---------- */
  {marca:"Suzuki", modelo:"Yes 125", ano:2022, tipo:"moto", categoria:"Moto", motor:"125cc monocilíndrico", potenciaCv:9, cambio:"Manual", combustivel:"gasolina", gc:40.0, ge:43.0, ec:null, ee:null},
  {marca:"Suzuki", modelo:"GSX-R 150", ano:2022, tipo:"moto", categoria:"Moto", motor:"150cc monocilíndrico", potenciaCv:19, cambio:"Manual", combustivel:"gasolina", gc:32.0, ge:36.0, ec:null, ee:null},

  /* ---------- Motos: Kawasaki ---------- */
  {marca:"Kawasaki", modelo:"Ninja 400", ano:2022, tipo:"moto", categoria:"Moto", motor:"399cc bicilíndrico", potenciaCv:45, cambio:"Manual", combustivel:"gasolina", gc:21.0, ge:24.0, ec:null, ee:null},
  {marca:"Kawasaki", modelo:"Versys-X 300", ano:2021, tipo:"moto", categoria:"Moto", motor:"296cc bicilíndrico", potenciaCv:40, cambio:"Manual", combustivel:"gasolina", gc:23.0, ge:26.0, ec:null, ee:null},

  /* ---------- Motos: Royal Enfield ---------- */
  {marca:"Royal Enfield", modelo:"Hunter 350", ano:2024, tipo:"moto", categoria:"Moto", motor:"349cc monocilíndrico", potenciaCv:20, cambio:"Manual", combustivel:"gasolina", gc:28.0, ge:31.0, ec:null, ee:null},
  {marca:"Royal Enfield", modelo:"Classic 350", ano:2023, tipo:"moto", categoria:"Moto", motor:"349cc monocilíndrico", potenciaCv:20, cambio:"Manual", combustivel:"gasolina", gc:27.0, ge:30.0, ec:null, ee:null}
];
