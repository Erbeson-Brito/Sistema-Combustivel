/* Combustivel+ · inteligência de combustível */
(() => {
  'use strict';
  window.__combustivelIniciado = true;

  /* =========================================================
     Dados de referência (valores aproximados, sem data; usados
     quando a API ao vivo não está disponível)
     ========================================================= */

  const CIDADES = {
    'São Paulo': { uf: 'SP', lat: -23.5505, lng: -46.6333, tempRef: 22, precos: { gasolina: 6.09, etanol: 4.19, diesel: 6.29, gnv: 4.59 } },
    'Rio de Janeiro': { uf: 'RJ', lat: -22.9068, lng: -43.1729, tempRef: 26, precos: { gasolina: 6.19, etanol: 4.39, diesel: 6.39, gnv: 4.69 } },
    'Belo Horizonte': { uf: 'MG', lat: -19.9167, lng: -43.9345, tempRef: 23, precos: { gasolina: 6.05, etanol: 4.09, diesel: 6.19, gnv: 4.49 } },
    'Curitiba': { uf: 'PR', lat: -25.4284, lng: -49.2733, tempRef: 18, precos: { gasolina: 6.12, etanol: 4.29, diesel: 6.15, gnv: 4.55 } },
    'Porto Alegre': { uf: 'RS', lat: -30.0346, lng: -51.2177, tempRef: 19, precos: { gasolina: 6.21, etanol: 4.49, diesel: 6.31, gnv: 4.65 } },
    'Florianópolis': { uf: 'SC', lat: -27.5954, lng: -48.5480, tempRef: 21, precos: { gasolina: 6.17, etanol: 4.35, diesel: 6.22, gnv: 4.6 } },
    'Salvador': { uf: 'BA', lat: -12.9777, lng: -38.5016, tempRef: 28, precos: { gasolina: 6.02, etanol: 4.25, diesel: 6.08, gnv: 4.4 } },
    'Recife': { uf: 'PE', lat: -8.0476, lng: -34.8770, tempRef: 28, precos: { gasolina: 5.98, etanol: 4.15, diesel: 6.05, gnv: 4.35 } },
    'Fortaleza': { uf: 'CE', lat: -3.7319, lng: -38.5267, tempRef: 29, precos: { gasolina: 6.08, etanol: 4.32, diesel: 6.12, gnv: 4.42 } },
    'Brasília': { uf: 'DF', lat: -15.7939, lng: -47.8828, tempRef: 24, precos: { gasolina: 6.15, etanol: 4.28, diesel: 6.25, gnv: 4.58 } },
    'Goiânia': { uf: 'GO', lat: -16.6869, lng: -49.2648, tempRef: 26, precos: { gasolina: 6.01, etanol: 4.02, diesel: 6.09, gnv: 4.39 } },
    'Campo Grande': { uf: 'MS', lat: -20.4697, lng: -54.6201, tempRef: 25, precos: { gasolina: 6.06, etanol: 4.11, diesel: 6.18, gnv: 4.45 } },
    'Campinas': { uf: 'SP', lat: -22.9099, lng: -47.0626, tempRef: 23, precos: { gasolina: 6.07, etanol: 4.15, diesel: 6.26, gnv: 4.55 } },
    'Vitória': { uf: 'ES', lat: -20.3155, lng: -40.3128, tempRef: 26, precos: { gasolina: 6.11, etanol: 4.24, diesel: 6.2, gnv: 4.5 } },
    'Belém': { uf: 'PA', lat: -1.4558, lng: -48.4902, tempRef: 29, precos: { gasolina: 6.13, etanol: 4.4, diesel: 6.17, gnv: 4.48 } },
    'Manaus': { uf: 'AM', lat: -3.1190, lng: -60.0217, tempRef: 30, precos: { gasolina: 6.25, etanol: 4.55, diesel: 6.35, gnv: 4.62 } },
  };

  const VEICULOS = [
    /* Carros */
    { tipo: 'carro', marca: 'Volkswagen', modelo: 'Gol 1.0', motor: '1.0 12V', potencia: '84 cv', anos: [2016, 2023], tanque: 55, combustiveis: { gasolina: 13.8, etanol: 9.6 } },
    { tipo: 'carro', marca: 'Volkswagen', modelo: 'Polo 1.0 TSI', motor: '1.0 turbo', potencia: '128 cv', anos: [2018, 2024], tanque: 52, combustiveis: { gasolina: 14.2, etanol: 9.9 } },
    { tipo: 'carro', marca: 'Volkswagen', modelo: 'Saveiro 1.6', motor: '1.6 16V', potencia: '110 cv', anos: [2015, 2023], tanque: 55, combustiveis: { gasolina: 12.4, etanol: 8.6 } },
    { tipo: 'carro', marca: 'Volkswagen', modelo: 'T-Cross 1.0 TSI', motor: '1.0 turbo', potencia: '128 cv', anos: [2020, 2024], tanque: 52, combustiveis: { gasolina: 12.6, etanol: 8.8 } },
    { tipo: 'carro', marca: 'Chevrolet', modelo: 'Onix 1.0', motor: '1.0 12V', potencia: '78 cv', anos: [2019, 2024], tanque: 44, combustiveis: { gasolina: 14.6, etanol: 10.2 } },
    { tipo: 'carro', marca: 'Chevrolet', modelo: 'Tracker 1.2', motor: '1.2 turbo', potencia: '132 cv', anos: [2020, 2024], tanque: 44, combustiveis: { gasolina: 12.8, etanol: 8.9 } },
    { tipo: 'carro', marca: 'Chevrolet', modelo: 'S10 2.8 Diesel', motor: '2.8 turbo diesel', potencia: '200 cv', anos: [2016, 2023], tanque: 76, combustiveis: { diesel: 11.2 } },
    { tipo: 'carro', marca: 'Chevrolet', modelo: 'Spin 1.8', motor: '1.8 8V', potencia: '111 cv', anos: [2016, 2023], tanque: 52, combustiveis: { gasolina: 11.8, etanol: 8.2 } },
    { tipo: 'carro', marca: 'Fiat', modelo: 'Argo 1.3', motor: '1.3 8V', potencia: '109 cv', anos: [2018, 2024], tanque: 48, combustiveis: { gasolina: 13.9, etanol: 9.6 } },
    { tipo: 'carro', marca: 'Fiat', modelo: 'Strada 1.4', motor: '1.4 8V', potencia: '88 cv', anos: [2017, 2023], tanque: 55, combustiveis: { gasolina: 12.6, etanol: 8.7 } },
    { tipo: 'carro', marca: 'Fiat', modelo: 'Toro 2.0 Diesel', motor: '2.0 turbo diesel', potencia: '170 cv', anos: [2017, 2024], tanque: 60, combustiveis: { diesel: 12.0 } },
    { tipo: 'carro', marca: 'Fiat', modelo: 'Mobi 1.0', motor: '1.0 6V', potencia: '75 cv', anos: [2016, 2023], tanque: 47, combustiveis: { gasolina: 14.4, etanol: 10.0 } },
    { tipo: 'carro', marca: 'Toyota', modelo: 'Corolla 2.0', motor: '2.0 16V', potencia: '177 cv', anos: [2016, 2024], tanque: 50, combustiveis: { gasolina: 13.2, etanol: 9.1 } },
    { tipo: 'carro', marca: 'Toyota', modelo: 'Hilux 2.8 Diesel', motor: '2.8 turbo diesel', potencia: '204 cv', anos: [2016, 2024], tanque: 80, combustiveis: { diesel: 10.6 } },
    { tipo: 'carro', marca: 'Toyota', modelo: 'Yaris 1.5', motor: '1.5 16V', potencia: '110 cv', anos: [2018, 2023], tanque: 42, combustiveis: { gasolina: 13.6, etanol: 9.4 } },
    { tipo: 'carro', marca: 'Toyota', modelo: 'Corolla Cross 2.0', motor: '2.0 16V', potencia: '177 cv', anos: [2021, 2024], tanque: 47, combustiveis: { gasolina: 12.4, etanol: 8.6 } },
    { tipo: 'carro', marca: 'Honda', modelo: 'Civic 2.0', motor: '2.0 16V', potencia: '155 cv', anos: [2017, 2024], tanque: 47, combustiveis: { gasolina: 12.8, etanol: 8.8 } },
    { tipo: 'carro', marca: 'Honda', modelo: 'HR-V 1.5', motor: '1.5 16V', potencia: '126 cv', anos: [2016, 2023], tanque: 50, combustiveis: { gasolina: 12.4, etanol: 8.5 } },
    { tipo: 'carro', marca: 'Honda', modelo: 'City 1.5', motor: '1.5 16V', potencia: '126 cv', anos: [2015, 2023], tanque: 51, combustiveis: { gasolina: 13.4, etanol: 9.2 } },
    { tipo: 'carro', marca: 'Hyundai', modelo: 'HB20 1.0', motor: '1.0 12V', potencia: '80 cv', anos: [2016, 2024], tanque: 50, combustiveis: { gasolina: 14.0, etanol: 9.7 } },
    { tipo: 'carro', marca: 'Hyundai', modelo: 'Creta 1.0', motor: '1.0 turbo', potencia: '120 cv', anos: [2017, 2024], tanque: 50, combustiveis: { gasolina: 12.6, etanol: 8.7 } },
    { tipo: 'carro', marca: 'Ford', modelo: 'Ka 1.0', motor: '1.0 12V', potencia: '85 cv', anos: [2015, 2021], tanque: 51, combustiveis: { gasolina: 13.8, etanol: 9.5 } },
    { tipo: 'carro', marca: 'Ford', modelo: 'Ranger 3.2 Diesel', motor: '3.2 turbo diesel', potencia: '200 cv', anos: [2016, 2023], tanque: 80, combustiveis: { diesel: 10.4 } },
    { tipo: 'carro', marca: 'Renault', modelo: 'Kwid 1.0', motor: '1.0 12V', potencia: '71 cv', anos: [2017, 2024], tanque: 38, combustiveis: { gasolina: 14.8, etanol: 10.3 } },
    { tipo: 'carro', marca: 'Renault', modelo: 'Duster 1.6', motor: '1.6 16V', potencia: '118 cv', anos: [2016, 2023], tanque: 50, combustiveis: { gasolina: 12.2, etanol: 8.4 } },
    { tipo: 'carro', marca: 'Renault', modelo: 'Sandero 1.6', motor: '1.6 8V', potencia: '112 cv', anos: [2016, 2022], tanque: 50, combustiveis: { gasolina: 12.8, etanol: 8.8 } },
    { tipo: 'carro', marca: 'Jeep', modelo: 'Renegade 1.3 T270', motor: '1.3 turbo', potencia: '185 cv', anos: [2019, 2024], tanque: 60, combustiveis: { gasolina: 11.8, etanol: 8.2 } },
    { tipo: 'carro', marca: 'Nissan', modelo: 'Kicks 1.6', motor: '1.6 16V', potencia: '114 cv', anos: [2017, 2024], tanque: 41, combustiveis: { gasolina: 13.2, etanol: 9.0 } },
    { tipo: 'carro', marca: 'Volkswagen', modelo: 'Up! 1.0', motor: '1.0 12V', potencia: '82 cv', anos: [2015, 2021], tanque: 50, combustiveis: { gasolina: 14.2, etanol: 10.0 } },
    { tipo: 'carro', marca: 'Volkswagen', modelo: 'Virtus 1.0 TSI', motor: '1.0 turbo', potencia: '128 cv', anos: [2018, 2024], tanque: 52, combustiveis: { gasolina: 14.0, etanol: 9.8 } },
    { tipo: 'carro', marca: 'Chevrolet', modelo: 'Montana 1.2', motor: '1.2 turbo', potencia: '133 cv', anos: [2023, 2025], tanque: 44, combustiveis: { gasolina: 12.2, etanol: 8.5 } },
    { tipo: 'carro', marca: 'Chevrolet', modelo: 'Trailblazer 2.8 Diesel', motor: '2.8 turbo diesel', potencia: '200 cv', anos: [2016, 2023], tanque: 76, combustiveis: { diesel: 10.8 } },
    { tipo: 'carro', marca: 'Fiat', modelo: 'Fastback 1.0 T200', motor: '1.0 turbo', potencia: '130 cv', anos: [2022, 2025], tanque: 48, combustiveis: { gasolina: 12.4, etanol: 8.7 } },
    { tipo: 'carro', marca: 'Toyota', modelo: 'Etios 1.5', motor: '1.5 16V', potencia: '107 cv', anos: [2013, 2019], tanque: 45, combustiveis: { gasolina: 13.8, etanol: 9.6 } },
    { tipo: 'carro', marca: 'Toyota', modelo: 'SW4 2.8 Diesel', motor: '2.8 turbo diesel', potencia: '204 cv', anos: [2016, 2024], tanque: 80, combustiveis: { diesel: 10.2 } },
    { tipo: 'carro', marca: 'Honda', modelo: 'Fit 1.5', motor: '1.5 16V', potencia: '116 cv', anos: [2015, 2021], tanque: 42, combustiveis: { gasolina: 13.0, etanol: 9.0 } },
    { tipo: 'carro', marca: 'Hyundai', modelo: 'ix35 2.0', motor: '2.0 16V', potencia: '168 cv', anos: [2014, 2018], tanque: 55, combustiveis: { gasolina: 10.8, etanol: 7.6 } },
    { tipo: 'carro', marca: 'Hyundai', modelo: 'Tucson 1.6', motor: '1.6 turbo', potencia: '177 cv', anos: [2019, 2024], tanque: 54, combustiveis: { gasolina: 11.6, etanol: 8.1 } },
    { tipo: 'carro', marca: 'Ford', modelo: 'EcoSport 1.5', motor: '1.5 12V', potencia: '123 cv', anos: [2016, 2022], tanque: 52, combustiveis: { gasolina: 12.2, etanol: 8.5 } },
    { tipo: 'carro', marca: 'Renault', modelo: 'Logan 1.0', motor: '1.0 12V', potencia: '79 cv', anos: [2016, 2022], tanque: 50, combustiveis: { gasolina: 14.0, etanol: 9.7 } },
    { tipo: 'carro', marca: 'Jeep', modelo: 'Compass 1.3 T270', motor: '1.3 turbo', potencia: '185 cv', anos: [2019, 2024], tanque: 60, combustiveis: { gasolina: 11.2, etanol: 7.8 } },
    { tipo: 'carro', marca: 'Jeep', modelo: 'Commander 2.0 Diesel', motor: '2.0 turbo diesel', potencia: '170 cv', anos: [2022, 2025], tanque: 60, combustiveis: { diesel: 11.0 } },
    { tipo: 'carro', marca: 'Nissan', modelo: 'Versa 1.6', motor: '1.6 16V', potencia: '114 cv', anos: [2016, 2023], tanque: 41, combustiveis: { gasolina: 13.6, etanol: 9.4 } },
    { tipo: 'carro', marca: 'Nissan', modelo: 'Frontier 2.3 Diesel', motor: '2.3 turbo diesel', potencia: '190 cv', anos: [2017, 2024], tanque: 80, combustiveis: { diesel: 10.6 } },

    /* Motos */
    { tipo: 'moto', marca: 'Honda', modelo: 'CG 160 Titan', motor: '160 cc monocilíndrico', potencia: '15 cv', anos: [2016, 2024], tanque: 16, combustiveis: { gasolina: 39 } },
    { tipo: 'moto', marca: 'Honda', modelo: 'Biz 125', motor: '125 cc monocilíndrico', potencia: '8 cv', anos: [2016, 2024], tanque: 5.5, combustiveis: { gasolina: 45 } },
    { tipo: 'moto', marca: 'Honda', modelo: 'NXR 160 Bros', motor: '160 cc monocilíndrico', potencia: '14 cv', anos: [2017, 2024], tanque: 12, combustiveis: { gasolina: 32 } },
    { tipo: 'moto', marca: 'Honda', modelo: 'XRE 300', motor: '291 cc monocilíndrico', potencia: '25 cv', anos: [2016, 2023], tanque: 13.8, combustiveis: { gasolina: 26 } },
    { tipo: 'moto', marca: 'Yamaha', modelo: 'Fazer 250', motor: '250 cc monocilíndrico', potencia: '21 cv', anos: [2016, 2024], tanque: 14, combustiveis: { gasolina: 30 } },
    { tipo: 'moto', marca: 'Yamaha', modelo: 'Factor 150', motor: '150 cc monocilíndrico', potencia: '12 cv', anos: [2016, 2024], tanque: 10.6, combustiveis: { gasolina: 38 } },
    { tipo: 'moto', marca: 'Honda', modelo: 'Pop 110i', motor: '110 cc monocilíndrico', potencia: '8 cv', anos: [2016, 2024], tanque: 4.2, combustiveis: { gasolina: 50 } },
    { tipo: 'moto', marca: 'Yamaha', modelo: 'Crosser 150', motor: '150 cc monocilíndrico', potencia: '12 cv', anos: [2016, 2024], tanque: 12, combustiveis: { gasolina: 36 } },
    { tipo: 'moto', marca: 'Yamaha', modelo: 'NMAX 160', motor: '155 cc monocilíndrico', potencia: '15 cv', anos: [2020, 2024], tanque: 7.1, combustiveis: { gasolina: 40 } },

    /* Veículos grandes */
    { tipo: 'grande', marca: 'Mercedes-Benz', modelo: 'Sprinter 416', motor: '2.0 turbo diesel', potencia: '163 cv', anos: [2017, 2024], tanque: 93, combustiveis: { diesel: 9.5 } },
    { tipo: 'grande', marca: 'Fiat', modelo: 'Ducato Maxi', motor: '2.3 turbo diesel', potencia: '130 cv', anos: [2016, 2024], tanque: 90, combustiveis: { diesel: 10.0 } },
    { tipo: 'grande', marca: 'Hyundai', modelo: 'HR 2.5', motor: '2.5 turbo diesel', potencia: '130 cv', anos: [2018, 2024], tanque: 60, combustiveis: { diesel: 11.0 } },
    { tipo: 'grande', marca: 'Iveco', modelo: 'Daily 35-150', motor: '3.0 turbo diesel', potencia: '150 cv', anos: [2016, 2024], tanque: 100, combustiveis: { diesel: 9.0 } },
    { tipo: 'grande', marca: 'Volkswagen', modelo: 'Delivery 9.170', motor: '2.8 turbo diesel', potencia: '170 cv', anos: [2017, 2024], tanque: 100, combustiveis: { diesel: 8.8 } },
    { tipo: 'grande', marca: 'Ford', modelo: 'Cargo 1719', motor: '6.7 turbo diesel', potencia: '190 cv', anos: [2016, 2023], tanque: 275, combustiveis: { diesel: 4.5 } },
    { tipo: 'grande', marca: 'Volkswagen', modelo: 'Constellation 24.280', motor: '6.9 turbo diesel', potencia: '280 cv', anos: [2016, 2024], tanque: 275, combustiveis: { diesel: 3.8 } },
    { tipo: 'grande', marca: 'Volvo', modelo: 'FH 540', motor: '12.8 turbo diesel', potencia: '540 cv', anos: [2016, 2024], tanque: 540, combustiveis: { diesel: 3.2 } },
    { tipo: 'grande', marca: 'Scania', modelo: 'R 450', motor: '12.7 turbo diesel', potencia: '450 cv', anos: [2016, 2024], tanque: 400, combustiveis: { diesel: 3.4 } },
    { tipo: 'grande', marca: 'Mercedes-Benz', modelo: 'Accelo 815', motor: '3.8 turbo diesel', potencia: '150 cv', anos: [2016, 2024], tanque: 150, combustiveis: { diesel: 7.5 } },
    { tipo: 'grande', marca: 'Mercedes-Benz', modelo: 'OF 1721', motor: '6.0 turbo diesel', potencia: '208 cv', anos: [2016, 2024], tanque: 300, combustiveis: { diesel: 2.6 } },
    { tipo: 'grande', marca: 'Fiat', modelo: 'Fiorino 1.4', motor: '1.4 8V', potencia: '88 cv', anos: [2015, 2023], tanque: 55, combustiveis: { gasolina: 11.8 } },
    { tipo: 'grande', marca: 'Ford', modelo: 'Transit 2.2 Diesel', motor: '2.2 turbo diesel', potencia: '125 cv', anos: [2016, 2024], tanque: 80, combustiveis: { diesel: 9.8 } },
    { tipo: 'grande', marca: 'Renault', modelo: 'Master 2.3 Diesel', motor: '2.3 turbo diesel', potencia: '130 cv', anos: [2016, 2024], tanque: 100, combustiveis: { diesel: 9.4 } },
    { tipo: 'grande', marca: 'Mercedes-Benz', modelo: 'Atego 1719', motor: '4.8 turbo diesel', potencia: '190 cv', anos: [2016, 2024], tanque: 200, combustiveis: { diesel: 5.2 } },
    { tipo: 'grande', marca: 'Mercedes-Benz', modelo: 'Tourino', motor: '7.2 turbo diesel', potencia: '280 cv', anos: [2016, 2024], tanque: 300, combustiveis: { diesel: 2.8 } },
    { tipo: 'grande', marca: 'Iveco', modelo: 'Tector 11-190', motor: '3.0 turbo diesel', potencia: '190 cv', anos: [2017, 2024], tanque: 150, combustiveis: { diesel: 6.8 } },
    { tipo: 'grande', marca: 'Iveco', modelo: 'Stralis 480', motor: '12.9 turbo diesel', potencia: '480 cv', anos: [2016, 2023], tanque: 500, combustiveis: { diesel: 3.1 } },
    { tipo: 'grande', marca: 'Volvo', modelo: 'VM 310', motor: '8.0 turbo diesel', potencia: '310 cv', anos: [2016, 2024], tanque: 275, combustiveis: { diesel: 4.2 } },
    { tipo: 'grande', marca: 'Volvo', modelo: 'FH 460', motor: '12.8 turbo diesel', potencia: '460 cv', anos: [2016, 2024], tanque: 540, combustiveis: { diesel: 3.3 } },
    { tipo: 'grande', marca: 'Scania', modelo: 'P 310', motor: '9.3 turbo diesel', potencia: '310 cv', anos: [2016, 2024], tanque: 275, combustiveis: { diesel: 4.0 } },
    { tipo: 'grande', marca: 'Scania', modelo: 'R 500', motor: '12.7 turbo diesel', potencia: '500 cv', anos: [2016, 2024], tanque: 400, combustiveis: { diesel: 3.2 } },
  ];

  const TIPOS = { carro: 'Carro', moto: 'Moto', grande: 'Veículo grande' };

  /* Ficha técnica complementar: câmbio, tração, carroceria, lugares, peso e torque */
  const FICHAS = {
    'Volkswagen Gol 1.0': { torque: '10,4 kgf·m', cambio: 'Manual 5 marchas', tracao: 'Dianteira', carroceria: 'Hatch', lugares: 5, peso: 1010 },
    'Volkswagen Polo 1.0 TSI': { torque: '20,4 kgf·m', cambio: 'Automático 6 marchas', tracao: 'Dianteira', carroceria: 'Hatch', lugares: 5, peso: 1170 },
    'Volkswagen Saveiro 1.6': { torque: '15,5 kgf·m', cambio: 'Manual 5 marchas', tracao: 'Dianteira', carroceria: 'Picape', lugares: 2, peso: 1120 },
    'Volkswagen T-Cross 1.0 TSI': { torque: '20,4 kgf·m', cambio: 'Automático 6 marchas', tracao: 'Dianteira', carroceria: 'SUV', lugares: 5, peso: 1290 },
    'Chevrolet Onix 1.0': { torque: '10,6 kgf·m', cambio: 'Manual 6 marchas', tracao: 'Dianteira', carroceria: 'Hatch', lugares: 5, peso: 1080 },
    'Chevrolet Tracker 1.2': { torque: '19,4 kgf·m', cambio: 'Automático 6 marchas', tracao: 'Dianteira', carroceria: 'SUV', lugares: 5, peso: 1300 },
    'Chevrolet S10 2.8 Diesel': { torque: '51,0 kgf·m', cambio: 'Automático 6 marchas', tracao: '4x4', carroceria: 'Picape', lugares: 5, peso: 2100 },
    'Chevrolet Spin 1.8': { torque: '17,7 kgf·m', cambio: 'Automático 6 marchas', tracao: 'Dianteira', carroceria: 'Minivan', lugares: 7, peso: 1350 },
    'Fiat Argo 1.3': { torque: '14,2 kgf·m', cambio: 'Manual 5 marchas', tracao: 'Dianteira', carroceria: 'Hatch', lugares: 5, peso: 1130 },
    'Fiat Strada 1.4': { torque: '12,5 kgf·m', cambio: 'Manual 5 marchas', tracao: 'Dianteira', carroceria: 'Picape', lugares: 2, peso: 1120 },
    'Fiat Toro 2.0 Diesel': { torque: '35,7 kgf·m', cambio: 'Automático 9 marchas', tracao: '4x4', carroceria: 'Picape', lugares: 5, peso: 1900 },
    'Fiat Mobi 1.0': { torque: '9,1 kgf·m', cambio: 'Manual 5 marchas', tracao: 'Dianteira', carroceria: 'Hatch', lugares: 5, peso: 940 },
    'Toyota Corolla 2.0': { torque: '21,4 kgf·m', cambio: 'CVT', tracao: 'Dianteira', carroceria: 'Sedã', lugares: 5, peso: 1400 },
    'Toyota Hilux 2.8 Diesel': { torque: '50,9 kgf·m', cambio: 'Automático 6 marchas', tracao: '4x4', carroceria: 'Picape', lugares: 5, peso: 2150 },
    'Toyota Yaris 1.5': { torque: '14,9 kgf·m', cambio: 'CVT', tracao: 'Dianteira', carroceria: 'Hatch', lugares: 5, peso: 1130 },
    'Toyota Corolla Cross 2.0': { torque: '21,4 kgf·m', cambio: 'CVT', tracao: 'Dianteira', carroceria: 'SUV', lugares: 5, peso: 1480 },
    'Honda Civic 2.0': { torque: '19,5 kgf·m', cambio: 'CVT', tracao: 'Dianteira', carroceria: 'Sedã', lugares: 5, peso: 1300 },
    'Honda HR-V 1.5': { torque: '15,5 kgf·m', cambio: 'CVT', tracao: 'Dianteira', carroceria: 'SUV', lugares: 5, peso: 1270 },
    'Honda City 1.5': { torque: '15,5 kgf·m', cambio: 'CVT', tracao: 'Dianteira', carroceria: 'Sedã', lugares: 5, peso: 1160 },
    'Hyundai HB20 1.0': { torque: '9,8 kgf·m', cambio: 'Manual 5 marchas', tracao: 'Dianteira', carroceria: 'Hatch', lugares: 5, peso: 1030 },
    'Hyundai Creta 1.0': { torque: '17,5 kgf·m', cambio: 'Automático 6 marchas', tracao: 'Dianteira', carroceria: 'SUV', lugares: 5, peso: 1310 },
    'Ford Ka 1.0': { torque: '10,2 kgf·m', cambio: 'Manual 5 marchas', tracao: 'Dianteira', carroceria: 'Hatch', lugares: 5, peso: 1000 },
    'Ford Ranger 3.2 Diesel': { torque: '47,9 kgf·m', cambio: 'Automático 6 marchas', tracao: '4x4', carroceria: 'Picape', lugares: 5, peso: 2250 },
    'Renault Kwid 1.0': { torque: '9,4 kgf·m', cambio: 'Manual 5 marchas', tracao: 'Dianteira', carroceria: 'Hatch', lugares: 5, peso: 880 },
    'Renault Duster 1.6': { torque: '16,1 kgf·m', cambio: 'CVT', tracao: 'Dianteira', carroceria: 'SUV', lugares: 5, peso: 1300 },
    'Renault Sandero 1.6': { torque: '16,1 kgf·m', cambio: 'Manual 5 marchas', tracao: 'Dianteira', carroceria: 'Hatch', lugares: 5, peso: 1110 },
    'Jeep Renegade 1.3 T270': { torque: '27,5 kgf·m', cambio: 'Automático 6 marchas', tracao: 'Dianteira', carroceria: 'SUV', lugares: 5, peso: 1520 },
    'Nissan Kicks 1.6': { torque: '15,5 kgf·m', cambio: 'CVT', tracao: 'Dianteira', carroceria: 'SUV', lugares: 5, peso: 1160 },

    'Honda CG 160 Titan': { torque: '1,4 kgf·m', cambio: '5 marchas', tracao: 'Traseira', carroceria: 'Street', lugares: 2, peso: 128 },
    'Honda Biz 125': { torque: '0,9 kgf·m', cambio: '4 marchas', tracao: 'Traseira', carroceria: 'Scooter', lugares: 2, peso: 111 },
    'Honda NXR 160 Bros': { torque: '1,4 kgf·m', cambio: '5 marchas', tracao: 'Traseira', carroceria: 'Trail', lugares: 2, peso: 130 },
    'Honda XRE 300': { torque: '2,7 kgf·m', cambio: '5 marchas', tracao: 'Traseira', carroceria: 'Trail', lugares: 2, peso: 155 },
    'Yamaha Fazer 250': { torque: '2,1 kgf·m', cambio: '5 marchas', tracao: 'Traseira', carroceria: 'Street', lugares: 2, peso: 150 },
    'Yamaha Factor 150': { torque: '1,3 kgf·m', cambio: '5 marchas', tracao: 'Traseira', carroceria: 'Street', lugares: 2, peso: 125 },

    'Mercedes-Benz Sprinter 416': { torque: '36,7 kgf·m', cambio: 'Automático 7 marchas', tracao: 'Traseira', carroceria: 'Van', lugares: 19, peso: 3300 },
    'Fiat Ducato Maxi': { torque: '32,0 kgf·m', cambio: 'Manual 6 marchas', tracao: 'Dianteira', carroceria: 'Van', lugares: 3, peso: 3000 },
    'Hyundai HR 2.5': { torque: '26,0 kgf·m', cambio: 'Manual 6 marchas', tracao: 'Traseira', carroceria: 'Van', lugares: 3, peso: 2600 },
    'Iveco Daily 35-150': { torque: '37,0 kgf·m', cambio: 'Manual 6 marchas', tracao: 'Traseira', carroceria: 'Chassi', lugares: 3, peso: 3500 },
    'Volkswagen Delivery 9.170': { torque: '60,0 kgf·m', cambio: 'Manual 6 marchas', tracao: 'Traseira', carroceria: 'Caminhão', lugares: 3, peso: 6500 },
    'Ford Cargo 1719': { torque: '75,0 kgf·m', cambio: 'Manual 6 marchas', tracao: 'Traseira', carroceria: 'Caminhão', lugares: 3, peso: 8000 },
    'Volkswagen Constellation 24.280': { torque: '105 kgf·m', cambio: 'Automatizado 12 marchas', tracao: '6x2', carroceria: 'Caminhão', lugares: 3, peso: 12000 },
    'Volvo FH 540': { torque: '265 kgf·m', cambio: 'Automatizado 12 marchas', tracao: '6x4', carroceria: 'Cavalo mecânico', lugares: 2, peso: 9000 },
    'Scania R 450': { torque: '235 kgf·m', cambio: 'Automatizado 12 marchas', tracao: '6x2', carroceria: 'Cavalo mecânico', lugares: 2, peso: 8500 },
    'Mercedes-Benz Accelo 815': { torque: '42,0 kgf·m', cambio: 'Manual 6 marchas', tracao: 'Traseira', carroceria: 'Caminhão', lugares: 3, peso: 5500 },
    'Mercedes-Benz OF 1721': { torque: '72,0 kgf·m', cambio: 'Automático 6 marchas', tracao: 'Traseira', carroceria: 'Ônibus urbano', lugares: 45, peso: 11000 },

    'Volkswagen Up! 1.0': { torque: '10,4 kgf·m', cambio: 'Manual 5 marchas', tracao: 'Dianteira', carroceria: 'Hatch', lugares: 4, peso: 970 },
    'Volkswagen Virtus 1.0 TSI': { torque: '20,4 kgf·m', cambio: 'Automático 6 marchas', tracao: 'Dianteira', carroceria: 'Sedã', lugares: 5, peso: 1190 },
    'Chevrolet Montana 1.2': { torque: '21,4 kgf·m', cambio: 'Automático 6 marchas', tracao: 'Dianteira', carroceria: 'Picape', lugares: 5, peso: 1290 },
    'Chevrolet Trailblazer 2.8 Diesel': { torque: '51,0 kgf·m', cambio: 'Automático 6 marchas', tracao: '4x4', carroceria: 'SUV', lugares: 7, peso: 2200 },
    'Fiat Fastback 1.0 T200': { torque: '20,4 kgf·m', cambio: 'CVT', tracao: 'Dianteira', carroceria: 'SUV', lugares: 5, peso: 1260 },
    'Toyota Etios 1.5': { torque: '14,3 kgf·m', cambio: 'Manual 6 marchas', tracao: 'Dianteira', carroceria: 'Hatch', lugares: 5, peso: 1050 },
    'Toyota SW4 2.8 Diesel': { torque: '50,9 kgf·m', cambio: 'Automático 6 marchas', tracao: '4x4', carroceria: 'SUV', lugares: 7, peso: 2400 },
    'Honda Fit 1.5': { torque: '15,0 kgf·m', cambio: 'CVT', tracao: 'Dianteira', carroceria: 'Minivan', lugares: 5, peso: 1130 },
    'Hyundai ix35 2.0': { torque: '20,0 kgf·m', cambio: 'Automático 6 marchas', tracao: 'Dianteira', carroceria: 'SUV', lugares: 5, peso: 1500 },
    'Hyundai Tucson 1.6': { torque: '27,0 kgf·m', cambio: 'Automático 7 marchas', tracao: 'Dianteira', carroceria: 'SUV', lugares: 5, peso: 1560 },
    'Ford EcoSport 1.5': { torque: '15,5 kgf·m', cambio: 'Automático 6 marchas', tracao: 'Dianteira', carroceria: 'SUV', lugares: 5, peso: 1290 },
    'Renault Logan 1.0': { torque: '10,5 kgf·m', cambio: 'Manual 5 marchas', tracao: 'Dianteira', carroceria: 'Sedã', lugares: 5, peso: 1060 },
    'Jeep Compass 1.3 T270': { torque: '27,5 kgf·m', cambio: 'Automático 6 marchas', tracao: 'Dianteira', carroceria: 'SUV', lugares: 5, peso: 1550 },
    'Jeep Commander 2.0 Diesel': { torque: '38,0 kgf·m', cambio: 'Automático 9 marchas', tracao: '4x4', carroceria: 'SUV', lugares: 7, peso: 1950 },
    'Nissan Versa 1.6': { torque: '15,5 kgf·m', cambio: 'CVT', tracao: 'Dianteira', carroceria: 'Sedã', lugares: 5, peso: 1110 },
    'Nissan Frontier 2.3 Diesel': { torque: '45,0 kgf·m', cambio: 'Automático 7 marchas', tracao: '4x4', carroceria: 'Picape', lugares: 5, peso: 2100 },

    'Honda Pop 110i': { torque: '0,8 kgf·m', cambio: '4 marchas', tracao: 'Traseira', carroceria: 'Street', lugares: 2, peso: 90 },
    'Yamaha Crosser 150': { torque: '1,3 kgf·m', cambio: '5 marchas', tracao: 'Traseira', carroceria: 'Trail', lugares: 2, peso: 130 },
    'Yamaha NMAX 160': { torque: '1,4 kgf·m', cambio: 'CVT', tracao: 'Traseira', carroceria: 'Scooter', lugares: 2, peso: 131 },

    'Fiat Fiorino 1.4': { torque: '12,5 kgf·m', cambio: 'Manual 5 marchas', tracao: 'Dianteira', carroceria: 'Van', lugares: 2, peso: 1250 },
    'Ford Transit 2.2 Diesel': { torque: '35,0 kgf·m', cambio: 'Manual 6 marchas', tracao: 'Traseira', carroceria: 'Van', lugares: 15, peso: 2900 },
    'Renault Master 2.3 Diesel': { torque: '32,0 kgf·m', cambio: 'Manual 6 marchas', tracao: 'Dianteira', carroceria: 'Van', lugares: 16, peso: 3200 },
    'Mercedes-Benz Atego 1719': { torque: '70,0 kgf·m', cambio: 'Manual 6 marchas', tracao: 'Traseira', carroceria: 'Caminhão', lugares: 3, peso: 7500 },
    'Mercedes-Benz Tourino': { torque: '110 kgf·m', cambio: 'Automático 6 marchas', tracao: 'Traseira', carroceria: 'Ônibus rodoviário', lugares: 46, peso: 12000 },
    'Iveco Tector 11-190': { torque: '50,0 kgf·m', cambio: 'Manual 6 marchas', tracao: 'Traseira', carroceria: 'Caminhão', lugares: 3, peso: 7000 },
    'Iveco Stralis 480': { torque: '225 kgf·m', cambio: 'Automatizado 12 marchas', tracao: '6x4', carroceria: 'Cavalo mecânico', lugares: 2, peso: 9000 },
    'Volvo VM 310': { torque: '125 kgf·m', cambio: 'Automatizado 12 marchas', tracao: '6x2', carroceria: 'Caminhão', lugares: 3, peso: 10000 },
    'Volvo FH 460': { torque: '235 kgf·m', cambio: 'Automatizado 12 marchas', tracao: '6x4', carroceria: 'Cavalo mecânico', lugares: 2, peso: 8800 },
    'Scania P 310': { torque: '130 kgf·m', cambio: 'Automatizado 12 marchas', tracao: '6x2', carroceria: 'Caminhão', lugares: 3, peso: 9500 },
    'Scania R 500': { torque: '255 kgf·m', cambio: 'Automatizado 12 marchas', tracao: '6x4', carroceria: 'Cavalo mecânico', lugares: 2, peso: 8700 },
  };

  const COMBUSTIVEIS = {
    gasolina: { nome: 'Gasolina', cor: '#F2B705' },
    etanol: { nome: 'Etanol', cor: '#67C26B' },
    diesel: { nome: 'Diesel S10', cor: '#8A8F8A' },
    gnv: { nome: 'GNV', cor: '#5AA9E6' },
  };

  /* =========================================================
     Helpers
     ========================================================= */

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  const fmtBRL = (value, casas = 2) =>
    value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: casas, maximumFractionDigits: casas });

  const fmtNum = (value, casas = 1) =>
    value.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });

  const escapeHtml = (texto) =>
    String(texto ?? '').replace(/[&<>"']/g, (caractere) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    })[caractere]);

  /* Aceita vírgula ou ponto como separador decimal (teclado pt-BR) */
  const parsePreco = (texto) => {
    const limpo = String(texto ?? '').trim();
    if (!limpo) return NaN;
    const normalizado = limpo.includes(',') ? limpo.replace(/\./g, '').replace(',', '.') : limpo;
    return Number(normalizado);
  };

  /* fetch com tempo limite para não deixar a interface esperando para sempre */
  async function fetchComTimeout(url, ms = 9000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), ms);
    try {
      return await fetch(url, { signal: controller.signal });
    } finally {
      clearTimeout(timer);
    }
  }

  const rad = (deg) => (deg * Math.PI) / 180;

  function haversine(a, b) {
    const R = 6371;
    const dLat = rad(b.lat - a.lat);
    const dLng = rad(b.lng - a.lng);
    const h =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  }

  function bearing(a, b) {
    const y = Math.sin(rad(b.lng - a.lng)) * Math.cos(rad(b.lat));
    const x =
      Math.cos(rad(a.lat)) * Math.sin(rad(b.lat)) -
      Math.sin(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.cos(rad(b.lng - a.lng));
    return (Math.atan2(y, x) * 180) / Math.PI;
  }

  const normalizar = (deg) => ((deg % 360) + 360) % 360;
  const deltaRumo = (rumo, alvo) => ((alvo - rumo + 540) % 360) - 180;

  const pontoCardeal = (deg) => ['N', 'NE', 'L', 'SE', 'S', 'SO', 'O', 'NO'][Math.round(normalizar(deg) / 45) % 8];

  function fmtDuracao(horas) {
    if (!Number.isFinite(horas) || horas <= 0) return '—';
    /* Arredonda o total de minutos antes de separar horas/minutos para não gerar "1 h 60 min" */
    const total = Math.round(horas * 60);
    const h = Math.floor(total / 60);
    const m = total % 60;
    return h ? `${h} h ${String(m).padStart(2, '0')} min` : `${m} min`;
  }

  function addOption(select, value, label) {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = label;
    select.append(option);
  }

  /* Consumo de referência: média informada + perfil cidade/estrada por tipo de veículo */
  const FATORES_USO = { carro: [0.9, 1.1], moto: [0.95, 1.05], grande: [0.85, 1.15] };

  const consumoCidade = (veiculo, valor) => valor * (FATORES_USO[veiculo.tipo]?.[0] ?? 0.9);
  const consumoEstrada = (veiculo, valor) => valor * (FATORES_USO[veiculo.tipo]?.[1] ?? 1.1);
  const consumoCombinado = (veiculo, valor) =>
    consumoCidade(veiculo, valor) * 0.55 + consumoEstrada(veiculo, valor) * 0.45;

  /* =========================================================
     Estado
     ========================================================= */

  const estado = {
    veiculo: null,
    ano: null,
    cidade: null,
    temperatura: 22,
    precos: {},
    opcoes: [],
    melhor: null,
    versaoFipe: null,
    valorFipe: null,
  };

  let combustivelViagemTocado = false;

  /* =========================================================
     Elementos
     ========================================================= */

  const header = $('.site-header');
  const nav = $('#nav-principal');
  const navToggle = $('.nav-toggle');

  const marcaSelect = $('#marca');
  const modeloSelect = $('#modelo');
  const anoSelect = $('#ano');
  const cidadeSelect = $('#cidade');
  const tipoRadios = $$('input[name="tipo"]');
  const gnvCheckbox = $('#gnv');
  const gnvRow = $('#gnv-row');
  const specPanel = $('#spec-panel');
  const specTitle = $('#spec-title');
  const specList = $('#spec-list');
  const selectStatus = $('#select-status');
  const filtroModeloInput = $('#filtro-modelo');
  const fipeRetry = $('#fipe-retry');
  const precoInputs = {
    gasolina: $('#preco-gasolina'),
    etanol: $('#preco-etanol'),
    diesel: $('#preco-diesel'),
    gnv: $('#preco-gnv'),
  };
  const priceOrigin = $('#price-origin');
  const temperaturaInput = $('#temperatura');
  const tempFonte = $('#temp-fonte');
  const calcStatus = $('#calc-status');
  const formVeiculo = $('#form-veiculo');
  const locateBtn = $('#usar-localizacao');

  const resultado = $('#resultado');
  const resultEmpty = $('#result-empty');
  const resultContent = $('#result-content');
  const resultLive = $('#result-live');

  const camposEndereco = {
    origem: {
      cep: $('#origem-cep'),
      uf: $('#origem-uf'),
      cidade: $('#origem-cidade'),
      bairro: $('#origem-bairro'),
      rua: $('#origem-rua'),
      numero: $('#origem-numero'),
      local: $('#origem-local'),
    },
    destino: {
      cep: $('#destino-cep'),
      uf: $('#destino-uf'),
      cidade: $('#destino-cidade'),
      bairro: $('#destino-bairro'),
      rua: $('#destino-rua'),
      numero: $('#destino-numero'),
      local: $('#destino-local'),
    },
  };
  const listasCidades = { origem: $('#cidades-origem'), destino: $('#cidades-destino') };
  const listasBairros = { origem: $('#bairros-origem'), destino: $('#bairros-destino') };
  const listasRuas = { origem: $('#ruas-origem'), destino: $('#ruas-destino') };
  const listasLocais = { origem: $('#locais-origem'), destino: $('#locais-destino') };
  const listaUfs = $('#lista-ufs');
  const localStatus = $('#local-status');
  const swapBtn = $('#swap-cidades');
  const manualToggle = $('#manual-toggle');
  const manualFields = $('#manual-fields');
  const manualStatus = $('#manual-status');
  const combustivelViagemSelect = $('#combustivel-viagem');
  const margemSelect = $('#margem');
  const idaVoltaCheckbox = $('#ida-volta');
  const tripVehicle = $('#trip-vehicle');
  const tripEmpty = $('#trip-empty');
  const tripContent = $('#trip-content');
  const tripOrigem = $('#trip-origem');
  const tripDestino = $('#trip-destino');
  const tripDist = $('#trip-dist');
  const tripLitros = $('#trip-litros');
  const tripCusto = $('#trip-custo');
  const tripFuelName = $('#trip-fuel-name');
  const tripLitrosDetalhe = $('#trip-litros-detalhe');
  const tripCustoDetalhe = $('#trip-custo-detalhe');
  const tripEmptyText = $('#trip-empty-text');
  const tankCapacity = $('#tank-capacity');
  const tankPct = $('#tank-pct');
  const tankFill = $('#tank-fill');
  const tripAbastecimentos = $('#trip-abastecimentos');
  const tripNote = $('#trip-note');
  const tripBest = $('#trip-best');
  const tripCompareList = $('#trip-compare-list');
  const tripLive = $('#trip-live');
  const formViagem = $('#form-viagem');

  const gpsStart = $('#gps-start');
  const gpsStop = $('#gps-stop');
  const gpsMaps = $('#gps-maps');
  const gpsStatus = $('#gps-status');
  const gpsSpeed = $('#gps-speed');
  const gpsRemaining = $('#gps-remaining');
  const gpsTraveled = $('#gps-traveled');
  const gpsEta = $('#gps-eta');
  const gpsProgressFill = $('#gps-progress-fill');
  const gpsInstruction = $('#gps-instruction');
  const gpsArrow = $('#gps-arrow');

  /* =========================================================
     Header, menu mobile e reveal
     ========================================================= */

  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const setMenu = (open) => {
    nav.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    document.body.classList.toggle('nav-open', open);
  };

  navToggle.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      setMenu(false);
      navToggle.focus();
    }
  });

  const revealItems = $$('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-revealed'));
  }

  /* =========================================================
     Marcas, modelos e anos
     ========================================================= */

  const tipoAtual = () => $('input[name="tipo"]:checked').value;

  /* Catálogo FIPE (todos os modelos do Brasil) com fallback para a base local */
  const FIPE_PROVEDORES = ['https://parallelum.com.br/fipe/api/v1', 'https://fipe.parallelum.com.br/api/v1'];
  const BRASIL_API_FIPE = 'https://brasilapi.com.br/api/fipe';
  const FIPE_TIPO = { carro: 'carros', moto: 'motos', grande: 'caminhoes' };
  const cacheFipe = new Map();
  const fipe = { ativo: false, indisponivel: false, fonte: 'fipe', marcas: [], modelos: [], precos: [], marcaCodigo: null };
  let fipeSeq = 0;
  let fipeProvedor = 0;

  const normalizarNome = (texto) =>
    texto
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9 ]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

  const unicosPor = (lista, chave) => {
    const vistos = new Set();
    return lista.filter((item) => {
      const valor = chave(item);
      if (vistos.has(valor)) return false;
      vistos.add(valor);
      return true;
    });
  };

  /* Fila de provedores com a mesma resposta da FIPE: se um cair, tenta o próximo e memoriza o saudável */
  async function fipeFetch(caminho) {
    if (cacheFipe.has(caminho)) return cacheFipe.get(caminho);
    let ultimoErro;
    for (let tentativa = 0; tentativa < FIPE_PROVEDORES.length; tentativa++) {
      const indice = (fipeProvedor + tentativa) % FIPE_PROVEDORES.length;
      try {
        const resposta = await fetchComTimeout(`${FIPE_PROVEDORES[indice]}${caminho}`, 8000);
        if (!resposta.ok) throw new Error(`FIPE ${resposta.status}`);
        const dados = await resposta.json();
        fipeProvedor = indice;
        cacheFipe.set(caminho, dados);
        return dados;
      } catch (erro) {
        ultimoErro = erro;
      }
    }
    throw ultimoErro;
  }

  /* Provedor alternativo (BrasilAPI): formato próprio, normalizado por quem chama */
  async function brasilApiFetch(caminho) {
    const chave = `brasilapi:${caminho}`;
    if (cacheFipe.has(chave)) return cacheFipe.get(chave);
    const resposta = await fetchComTimeout(`${BRASIL_API_FIPE}${caminho}`, 8000);
    if (!resposta.ok) throw new Error(`BrasilAPI ${resposta.status}`);
    const dados = await resposta.json();
    cacheFipe.set(chave, dados);
    return dados;
  }

  function preencherMarcasLocais() {
    fipe.ativo = false;
    const marcas = [...new Set(VEICULOS.filter((v) => v.tipo === tipoAtual()).map((v) => v.marca))].sort(
      (a, b) => a.localeCompare(b, 'pt-BR')
    );
    marcaSelect.innerHTML = '<option value="">Selecione…</option>';
    marcas.forEach((marca) => addOption(marcaSelect, marca, marca));
    marcaSelect.disabled = false;
  }

  function usarBaseLocal(mensagem) {
    preencherMarcasLocais();
    modeloSelect.innerHTML = '<option value="">Escolha a marca antes</option>';
    modeloSelect.disabled = true;
    anoSelect.innerHTML = '<option value="">Escolha o modelo antes</option>';
    anoSelect.disabled = true;
    limparEstado();
    selectStatus.textContent = mensagem;
    fipeRetry.hidden = !fipe.indisponivel;
  }

  async function carregarMarcas() {
    const seq = ++fipeSeq;
    filtroModeloInput.hidden = true;
    filtroModeloInput.value = '';
    marcaSelect.innerHTML = '<option value="">Carregando marcas…</option>';
    marcaSelect.disabled = true;
    modeloSelect.innerHTML = '<option value="">Escolha a marca antes</option>';
    modeloSelect.disabled = true;
    anoSelect.innerHTML = '<option value="">Escolha o modelo antes</option>';
    anoSelect.disabled = true;
    limparEstado();

    if (fipe.indisponivel) {
      preencherMarcasLocais();
      selectStatus.textContent = 'Sem conexão com a FIPE: usando a base local e o cadastro manual.';
      return;
    }

    selectStatus.textContent = 'Conectando à Tabela FIPE…';

    try {
      let marcas;
      if (fipe.fonte === 'brasilapi') {
        marcas = (await brasilApiFetch(`/marcas/v1/${FIPE_TIPO[tipoAtual()]}`)).map((marca) => ({
          codigo: String(marca.valor),
          nome: marca.nome,
        }));
      } else {
        try {
          marcas = await fipeFetch(`/${FIPE_TIPO[tipoAtual()]}/marcas`);
        } catch {
          marcas = (await brasilApiFetch(`/marcas/v1/${FIPE_TIPO[tipoAtual()]}`)).map((marca) => ({
            codigo: String(marca.valor),
            nome: marca.nome,
          }));
          fipe.fonte = 'brasilapi';
        }
      }
      if (seq !== fipeSeq) return;
      fipe.ativo = true;
      fipe.marcas = unicosPor(marcas, (marca) => normalizarNome(marca.nome));
      marcaSelect.innerHTML = '<option value="">Selecione…</option>';
      fipe.marcas.forEach((marca) => addOption(marcaSelect, marca.nome, marca.nome));
      marcaSelect.disabled = false;
      fipeRetry.hidden = true;
      selectStatus.textContent = `Tabela FIPE${fipe.fonte === 'brasilapi' ? ' (via BrasilAPI)' : ''} · ${fipe.marcas.length} marcas e todos os modelos do Brasil.`;
    } catch {
      if (seq !== fipeSeq) return;
      fipe.indisponivel = true;
      usarBaseLocal('Sem conexão com a FIPE: usando a base local e o cadastro manual.');
    }
  }

  function encontrarVeiculoLocal(tipo, marcaFipe, modeloFipe, combustivelFipe) {
    const alvoMarca = normalizarNome(marcaFipe);
    const alvoModelo = normalizarNome(modeloFipe);

    const deslocamento = (texto) => {
      const achado = texto.match(/\b\d\.\d\b/);
      return achado ? achado[0] : null;
    };
    const alvoCilindrada = deslocamento(modeloFipe);
    const mapaCombustivel = { Gasolina: 'gasolina', 'Álcool': 'etanol', Etanol: 'etanol', Diesel: 'diesel', GNV: 'gnv' };
    const combustivel = mapaCombustivel[combustivelFipe] || null;

    const candidatos = VEICULOS.filter((v) => {
      if (v.tipo !== tipo) return false;
      const marca = normalizarNome(v.marca);
      if (!(alvoMarca.includes(marca) || marca.includes(alvoMarca))) return false;

      const cilindradaLocal = deslocamento(v.modelo);
      if (alvoCilindrada && cilindradaLocal && alvoCilindrada !== cilindradaLocal) return false;
      if (combustivel && !v.combustiveis[combustivel]) return false;

      return true;
    });

    let melhor = null;
    let melhorScore = 0;

    candidatos.forEach((v) => {
      const local = normalizarNome(v.modelo);
      const partes = local.split(' ');
      const chaves = [local];
      if (partes.length > 1) chaves.push(partes.slice(0, 2).join(' '));

      const pesos = [300, 200];
      let score = 0;

      chaves.forEach((chave, indice) => {
        if (alvoModelo.includes(chave)) score = Math.max(score, pesos[indice] + chave.length);
      });
      /* Primeiro nome do modelo no início do nome FIPE: pega "Ka 1.0" e "Up! 1.0" sem confundir com "Kombi Pick-Up" */
      if (partes[0].length >= 2 && new RegExp(`^${partes[0]}\\b`).test(alvoModelo)) {
        score = Math.max(score, 100 + partes[0].length);
      }

      if (score > melhorScore) {
        melhorScore = score;
        melhor = v;
      }
    });

    return melhor;
  }

  function abrirManualParaFipe(dados) {
    manualFields.hidden = false;
    manualToggle.setAttribute('aria-expanded', 'true');
    manualFields.dataset.combustivel = dados.Combustivel || '';
    $('#manual-marca').value = String(dados.Marca || marcaSelect.value || '').slice(0, 24);
    $('#manual-modelo').value = String(dados.Modelo || '').slice(0, 48);
    $('#manual-ano').value = dados.AnoModelo || '';

    manualStatus.textContent = dados.Combustivel
      ? `Versão FIPE (${dados.Combustivel}) encontrada. Confira marca, modelo e ano e clique em gerar a ficha.`
      : 'Confira marca, modelo e ano e clique em gerar a ficha.';
    manualStatus.dataset.state = '';
    ($('#manual-ano').value ? $('#manual-marca') : $('#manual-ano')).focus();
  }

  const buscarVeiculo = () =>
    VEICULOS.find(
      (v) => v.tipo === tipoAtual() && v.marca === marcaSelect.value && v.modelo === modeloSelect.value
    );

  function atualizarFicha() {
    const { veiculo, ano } = estado;
    if (!veiculo || !ano) {
      specPanel.hidden = true;
      return;
    }

    if (veiculo.manual) {
      const consumos = Object.entries(veiculo.combustiveis)
        .map(([chave, valor]) => `${COMBUSTIVEIS[chave].nome} ${fmtNum(valor)} km/l`)
        .join(' · ');
      specTitle.textContent = `${veiculo.marca} ${veiculo.modelo} · ${ano}`;
      specList.innerHTML = `
        <li><span>Tanque</span><strong>${veiculo.tanque} L${veiculo.estimado ? ' (estimado)' : ''}</strong></li>
        <li><span>Tipo</span><strong>${TIPOS[veiculo.tipo]}</strong></li>
        <li class="spec-full"><span>Consumo${veiculo.estimado ? ' estimado' : ' informado'} (km/l)</span><strong>${consumos}</strong></li>
        ${veiculo.estimado ? '<li class="spec-full"><span>Precisão</span><strong>Estimativa pela categoria do veículo. Confira tanque e consumo no manual do fabricante.</strong></li>' : ''}
      `;
      specPanel.hidden = false;
      return;
    }

    const ficha = FICHAS[`${veiculo.marca} ${veiculo.modelo}`] ?? {};
    const consumos = Object.entries(veiculo.combustiveis)
      .map(
        ([chave, valor]) =>
          `${COMBUSTIVEIS[chave].nome}: ${fmtNum(consumoCidade(veiculo, valor))} cidade · ${fmtNum(consumoEstrada(veiculo, valor))} estrada`
      )
      .join('<br>');

    specTitle.textContent = `${veiculo.marca} ${veiculo.modelo} · ${ano}`;
    specList.innerHTML = `
      <li><span>Motor</span><strong>${veiculo.motor}</strong></li>
      <li><span>Potência · torque</span><strong>${veiculo.potencia} · ${ficha.torque ?? '—'}</strong></li>
      ${ficha.cambio ? `<li><span>Câmbio · tração</span><strong>${ficha.cambio} · ${ficha.tracao}</strong></li>` : ''}
      ${ficha.carroceria ? `<li><span>Carroceria · lugares</span><strong>${ficha.carroceria} · ${ficha.lugares} lugares</strong></li>` : ''}
      <li><span>Tanque · peso</span><strong>${veiculo.tanque} L · ${ficha.peso ? `${ficha.peso.toLocaleString('pt-BR')} kg` : '—'}</strong></li>
      <li><span>Anos de referência</span><strong>${veiculo.anos[0]}–${veiculo.anos[1]}</strong></li>
      <li class="spec-full"><span>Consumo de referência (km/l)</span><strong>${consumos}</strong></li>
      ${estado.versaoFipe ? `<li class="spec-full"><span>Versão FIPE</span><strong>${escapeHtml(estado.versaoFipe)}${estado.valorFipe ? ` · ${escapeHtml(estado.valorFipe)}` : ''}</strong></li>` : ''}
    `;
    specPanel.hidden = false;
  }

  function limparEstado() {
    estado.veiculo = null;
    estado.ano = null;
    estado.versaoFipe = null;
    estado.valorFipe = null;
    gnvCheckbox.checked = false;
    gnvCheckbox.disabled = true;
    gnvRow.hidden = true;
    precoInputs.gnv.closest('label').hidden = true;
    manualStatus.textContent = '';
    manualStatus.dataset.state = '';
    manualFields.dataset.combustivel = '';
    manualFields.hidden = true;
    manualToggle.setAttribute('aria-expanded', 'false');
    atualizarFicha();
    limparResultado();
  }

  tipoRadios.forEach((radio) =>
    radio.addEventListener('change', () => {
      carregarMarcas();
    })
  );

  marcaSelect.addEventListener('change', async () => {
    const seq = ++fipeSeq;
    filtroModeloInput.hidden = true;
    filtroModeloInput.value = '';
    modeloSelect.innerHTML = '<option value="">Carregando modelos…</option>';
    modeloSelect.disabled = true;
    anoSelect.innerHTML = '<option value="">Escolha o modelo antes</option>';
    anoSelect.disabled = true;
    limparEstado();

    if (!marcaSelect.value) {
      modeloSelect.innerHTML = '<option value="">Escolha a marca antes</option>';
      return;
    }

    if (!fipe.ativo) {
      modeloSelect.innerHTML = '<option value="">Selecione…</option>';
      VEICULOS.filter((v) => v.tipo === tipoAtual() && v.marca === marcaSelect.value).forEach((v) =>
        addOption(modeloSelect, v.modelo, `${v.modelo} · ${v.anos[0]}–${v.anos[1]}`)
      );
      modeloSelect.disabled = false;
      return;
    }

    try {
      const marca = fipe.marcas.find((m) => m.nome === marcaSelect.value);
      fipe.marcaCodigo = marca ? marca.codigo : null;
      if (!fipe.marcaCodigo) throw new Error('marca sem código');
      fipe.precos = [];
      let modelos;
      if (fipe.fonte === 'brasilapi') {
        modelos = (await brasilApiFetch(`/veiculos/v1/${FIPE_TIPO[tipoAtual()]}/${fipe.marcaCodigo}`)).map((item) => ({
          codigo: String(item.valor),
          nome: item.modelo,
        }));
      } else {
        try {
          const dados = await fipeFetch(`/${FIPE_TIPO[tipoAtual()]}/marcas/${fipe.marcaCodigo}/modelos`);
          modelos = dados.modelos;
        } catch {
          modelos = (await brasilApiFetch(`/veiculos/v1/${FIPE_TIPO[tipoAtual()]}/${fipe.marcaCodigo}`)).map((item) => ({
            codigo: String(item.valor),
            nome: item.modelo,
          }));
          fipe.fonte = 'brasilapi';
        }
      }
      if (seq !== fipeSeq) return;
      fipe.modelos = unicosPor(modelos, (m) => String(m.codigo));
      modeloSelect.innerHTML = '<option value="">Selecione…</option>';
      fipe.modelos.forEach((m) => addOption(modeloSelect, m.codigo, m.nome));
      modeloSelect.disabled = false;
      filtroModeloInput.hidden = fipe.modelos.length <= 30;
      filtroModeloInput.value = '';
      selectStatus.textContent = `${marcaSelect.value} · ${fipe.modelos.length} modelos FIPE${fipe.fonte === 'brasilapi' ? ' (via BrasilAPI)' : ''}.`;
    } catch {
      if (seq !== fipeSeq) return;
      fipe.indisponivel = true;
      usarBaseLocal('Falha ao carregar os modelos da FIPE: usando a base local.');
    }
  });

  modeloSelect.addEventListener('change', async () => {
    const seq = ++fipeSeq;
    anoSelect.innerHTML = '<option value="">Carregando anos…</option>';
    anoSelect.disabled = true;
    limparEstado();

    if (!modeloSelect.value) {
      anoSelect.innerHTML = '<option value="">Escolha o modelo antes</option>';
      return;
    }

    if (!fipe.ativo) {
      const veiculo = buscarVeiculo();
      anoSelect.innerHTML = '<option value="">Selecione…</option>';
      if (veiculo) {
        for (let ano = veiculo.anos[1]; ano >= veiculo.anos[0]; ano--) addOption(anoSelect, String(ano), String(ano));
        anoSelect.disabled = false;
      }
      return;
    }

    if (fipe.fonte === 'brasilapi') {
      try {
        const precos = await brasilApiFetch(`/preco/v1/${modeloSelect.value}`);
        if (seq !== fipeSeq) return;
        fipe.precos = Array.isArray(precos) ? precos : [];
        anoSelect.innerHTML = '<option value="">Selecione o ano</option>';
        fipe.precos.forEach((preco, indice) =>
          addOption(anoSelect, String(indice), `${preco.anoModelo} · ${preco.combustivel} · ${preco.valor}`)
        );
        anoSelect.disabled = fipe.precos.length === 0;
      } catch {
        if (seq !== fipeSeq) return;
        fipe.precos = [];
        const opcao = modeloSelect.options[modeloSelect.selectedIndex];
        const nomeModelo = opcao ? opcao.textContent : '';
        anoSelect.innerHTML = '<option value="">Selecione o ano</option>';
        for (let ano = new Date().getFullYear() + 1; ano >= 1990; ano--) addOption(anoSelect, String(ano), String(ano));
        anoSelect.disabled = false;
        abrirManualParaFipe({ Marca: marcaSelect.value, Modelo: nomeModelo, AnoModelo: '', Combustivel: '' });
        selectStatus.textContent = 'Preço FIPE indisponível no momento: escolha o ano e complete o cadastro manual.';
      }
      return;
    }

    try {
      const dados = await fipeFetch(
        `/${FIPE_TIPO[tipoAtual()]}/marcas/${fipe.marcaCodigo}/modelos/${modeloSelect.value}/anos`
      );
      if (seq !== fipeSeq) return;
      anoSelect.innerHTML = '<option value="">Selecione o ano</option>';
      dados.forEach((ano) => addOption(anoSelect, ano.codigo, ano.nome));
      anoSelect.disabled = false;
    } catch {
      if (seq !== fipeSeq) return;
      anoSelect.innerHTML = '<option value="">Falha ao carregar os anos</option>';
    }
  });

  filtroModeloInput.addEventListener('input', () => {
    if (!fipe.ativo || !fipe.modelos.length) return;

    const termo = normalizarNome(filtroModeloInput.value);
    const selecionado = modeloSelect.value;
    const filtrados = termo
      ? fipe.modelos.filter((m) => normalizarNome(m.nome).includes(termo))
      : fipe.modelos;

    if (!filtrados.length) {
      fipeSeq++;
      modeloSelect.innerHTML = '<option value="">Nenhum modelo encontrado</option>';
      modeloSelect.disabled = true;
      anoSelect.innerHTML = '<option value="">Escolha o modelo antes</option>';
      anoSelect.disabled = true;
      limparEstado();
      return;
    }

    modeloSelect.innerHTML = '<option value="">Selecione…</option>';
    filtrados.forEach((m) => addOption(modeloSelect, m.codigo, m.nome));
    modeloSelect.disabled = false;

    if (filtrados.some((m) => String(m.codigo) === selecionado)) {
      modeloSelect.value = selecionado;
    } else {
      modeloSelect.value = '';
      fipeSeq++;
      anoSelect.innerHTML = '<option value="">Escolha o modelo antes</option>';
      anoSelect.disabled = true;
      limparEstado();
    }
  });

  filtroModeloInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      modeloSelect.focus();
    }
  });

  fipeRetry.addEventListener('click', () => {
    fipe.indisponivel = false;
    fipe.fonte = 'fipe';
    fipeRetry.hidden = true;
    carregarMarcas();
  });

  anoSelect.addEventListener('change', async () => {
    if (!anoSelect.value) {
      limparEstado();
      return;
    }

    if (!fipe.ativo) {
      const veiculo = buscarVeiculo();
      estado.veiculo = veiculo || null;
      estado.ano = Number(anoSelect.value);

      const permiteGnv = Boolean(veiculo && veiculo.combustiveis.gasolina && veiculo.tipo !== 'moto');
      gnvRow.hidden = !permiteGnv;
      gnvCheckbox.disabled = !permiteGnv;
      precoInputs.gnv.closest('label').hidden = !permiteGnv;
      if (!permiteGnv) gnvCheckbox.checked = false;

      atualizarFicha();
      limparResultado();
      return;
    }

    if (fipe.fonte === 'brasilapi') {
      const opcaoModelo = modeloSelect.options[modeloSelect.selectedIndex];
      const nomeModelo = opcaoModelo ? opcaoModelo.textContent : '';
      const preco = fipe.precos[Number(anoSelect.value)];
      limparEstado();

      if (!preco) {
        abrirManualParaFipe({
          Marca: marcaSelect.value,
          Modelo: nomeModelo,
          AnoModelo: Number(anoSelect.value),
          Combustivel: '',
        });
        selectStatus.textContent = 'Preço FIPE indisponível: complete os dados no cadastro manual.';
        return;
      }

      const detalhePreco = [preco.modelo, preco.anoModelo, preco.valor, preco.mesReferencia]
        .filter(Boolean)
        .join(' · ');
      const local = encontrarVeiculoLocal(tipoAtual(), marcaSelect.value, preco.modelo, preco.combustivel);

      if (local) {
        estado.veiculo = local;
        estado.ano = preco.anoModelo;
        estado.versaoFipe = `${preco.modelo} · ${preco.combustivel}`;
        estado.valorFipe = preco.valor;

        const permiteGnv = Boolean(local.combustiveis.gasolina && local.tipo !== 'moto');
        gnvRow.hidden = !permiteGnv;
        gnvCheckbox.disabled = !permiteGnv;
        precoInputs.gnv.closest('label').hidden = !permiteGnv;
        if (!permiteGnv) gnvCheckbox.checked = false;

        atualizarFicha();
        selectStatus.textContent = `Tabela FIPE (BrasilAPI) · ${detalhePreco} · especificações compatíveis na base.`;
      } else {
        estado.veiculo = null;
        estado.ano = preco.anoModelo;
        abrirManualParaFipe({
          Marca: marcaSelect.value,
          Modelo: preco.modelo,
          AnoModelo: preco.anoModelo,
          Combustivel: preco.combustivel,
        });
        selectStatus.textContent = `Tabela FIPE (BrasilAPI) · ${detalhePreco} · complete os dados no cadastro manual.`;
      }

      limparResultado();
      return;
    }

    const seq = ++fipeSeq;
    limparEstado();
    selectStatus.textContent = 'Buscando a versão na FIPE…';

    try {
      const dados = await fipeFetch(
        `/${FIPE_TIPO[tipoAtual()]}/marcas/${fipe.marcaCodigo}/modelos/${modeloSelect.value}/anos/${anoSelect.value}`
      );
      if (seq !== fipeSeq) return;

      const local = encontrarVeiculoLocal(tipoAtual(), dados.Marca, dados.Modelo, dados.Combustivel);

      if (local) {
        estado.veiculo = local;
        estado.ano = dados.AnoModelo;
        estado.versaoFipe = `${dados.Modelo} · ${dados.Combustivel}`;
        estado.valorFipe = dados.Valor;

        const permiteGnv = Boolean(local.combustiveis.gasolina && local.tipo !== 'moto');
        gnvRow.hidden = !permiteGnv;
        gnvCheckbox.disabled = !permiteGnv;
        precoInputs.gnv.closest('label').hidden = !permiteGnv;
        if (!permiteGnv) gnvCheckbox.checked = false;

        atualizarFicha();
        selectStatus.textContent = `FIPE · ${dados.Modelo} · ${dados.AnoModelo} · ${dados.Valor} · especificações compatíveis na base.`;
      } else {
        estado.veiculo = null;
        estado.ano = dados.AnoModelo;
        abrirManualParaFipe(dados);
        selectStatus.textContent = `FIPE · ${dados.Modelo} · ${dados.AnoModelo} · ${dados.Valor} · complete os dados no cadastro manual.`;
      }

      limparResultado();
    } catch {
      if (seq !== fipeSeq) return;
      selectStatus.textContent = 'Falha ao buscar esta versão na FIPE. Tente outro ano ou use o cadastro manual.';
    }
  });

  /* Cadastro manual: cobre veículos fora da base com apenas marca, modelo e ano */

  manualToggle.addEventListener('click', () => {
    const abrir = manualFields.hidden;
    manualFields.hidden = !abrir;
    manualToggle.setAttribute('aria-expanded', String(abrir));
    if (abrir) $('#manual-marca').focus();
  });

  function estimarDadosVeiculo(tipo, textoModelo, contextoCombustivel) {
    const contexto = normalizarNome(`${textoModelo} ${contextoCombustivel || ''}`);
    const diesel = /diesel/.test(contexto);
    const soEtanol = /alcool|etanol/.test(contexto) && !/flex/.test(contexto);
    const soGasolina = /gasolina/.test(contexto) && !/flex/.test(contexto);

    if (tipo === 'moto') return { tanque: 12, combustiveis: { gasolina: 35 } };
    if (diesel) return { tanque: 65, combustiveis: { diesel: 10.5 } };
    if (soEtanol) return { tanque: 50, combustiveis: { etanol: 8.7 } };
    if (soGasolina) return { tanque: 50, combustiveis: { gasolina: 12.5 } };
    if (tipo === 'grande') return { tanque: 150, combustiveis: { diesel: 6.5 } };
    return { tanque: 50, combustiveis: { gasolina: 12.5, etanol: 8.7 } };
  }

  /* Procura a ficha técnica na base local usando marca + palavras do modelo */
  function encontrarVeiculoManualNaBase(marca, modelo, combustivelManual) {
    const alvoMarca = normalizarNome(marca);
    const alvoModelo = normalizarNome(modelo);
    if (!alvoMarca || !alvoModelo) return null;

    const deslocamento = (texto) => {
      const achado = texto.match(/\b\d\.\d\b/);
      return achado ? achado[0] : null;
    };
    const alvoCilindrada = deslocamento(modelo);
    const mapaCombustivel = { Gasolina: 'gasolina', 'Álcool': 'etanol', Etanol: 'etanol', Diesel: 'diesel', GNV: 'gnv' };
    const combustivel = mapaCombustivel[combustivelManual] || null;

    let melhor = null;
    let melhorScore = 0;

    VEICULOS.filter((v) => v.tipo === tipoAtual()).forEach((v) => {
      const marcaBase = normalizarNome(v.marca);
      if (!(alvoMarca.includes(marcaBase) || marcaBase.includes(alvoMarca))) return;

      const cilindradaBase = deslocamento(v.modelo);
      if (alvoCilindrada && cilindradaBase && alvoCilindrada !== cilindradaBase) return;
      if (combustivel && !v.combustiveis[combustivel]) return;

      const tokens = normalizarNome(v.modelo).split(' ').filter((token) => token.length > 1);
      let score = 0;

      tokens.forEach((token) => {
        if (alvoModelo === token) score += token.length + 20;
        else if (new RegExp(`^${token}\\b`).test(alvoModelo)) score += token.length + 2;
        else if (alvoModelo.includes(token)) score += token.length;
      });

      if (score > melhorScore) {
        melhorScore = score;
        melhor = v;
      }
    });

    return melhorScore >= 3 ? melhor : null;
  }

  function aplicarVeiculoManual() {
    const marca = $('#manual-marca').value.trim();
    const modelo = $('#manual-modelo').value.trim();
    const anoTexto = $('#manual-ano').value.trim();
    const ano = Number(anoTexto);
    const anoAtual = new Date().getFullYear();

    if (!marca || !modelo || !anoTexto) {
      const vazios = [
        !marca && $('#manual-marca'),
        !modelo && $('#manual-modelo'),
        !anoTexto && $('#manual-ano'),
      ].filter(Boolean);
      vazios.forEach((campo) => {
        campo.setAttribute('aria-invalid', 'true');
        campo.setAttribute('aria-describedby', 'manual-status');
      });
      manualStatus.textContent = 'Informe marca, modelo e ano do veículo.';
      manualStatus.dataset.state = 'error';
      (vazios[0] || $('#manual-marca')).focus();
      return;
    }
    if (!Number.isInteger(ano) || ano < 1900 || ano > anoAtual + 1) {
      manualStatus.textContent = `Informe um ano entre 1900 e ${anoAtual + 1}.`;
      manualStatus.dataset.state = 'error';
      $('#manual-ano').setAttribute('aria-invalid', 'true');
      $('#manual-ano').setAttribute('aria-describedby', 'manual-status');
      $('#manual-ano').focus();
      return;
    }

    const contexto = manualFields.dataset.combustivel || '';
    const base = encontrarVeiculoManualNaBase(marca, modelo, contexto);
    let permiteGnv = false;
    let mensagem = '';

    if (base) {
      estado.veiculo = { ...base };
      estado.versaoFipe = null;
      estado.valorFipe = null;
      permiteGnv = Boolean(base.combustiveis.gasolina && base.tipo !== 'moto');
      const foraDaFaixa = ano < base.anos[0] || ano > base.anos[1];
      mensagem = foraDaFaixa
        ? `Ficha encontrada: ${base.marca} ${base.modelo} (referência ${base.anos[0]}–${base.anos[1]}). O ano ${ano} está fora da faixa, confira o manual.`
        : `Ficha encontrada na base: ${base.marca} ${base.modelo}.`;
      manualStatus.dataset.state = foraDaFaixa ? '' : 'success';
    } else {
      const estimativa = estimarDadosVeiculo(tipoAtual(), modelo, contexto);
      estado.veiculo = {
        tipo: tipoAtual(),
        marca,
        modelo,
        motor: 'personalizado',
        potencia: '—',
        anos: [ano, ano],
        tanque: estimativa.tanque,
        combustiveis: estimativa.combustiveis,
        manual: true,
        estimado: true,
      };
      estado.versaoFipe = null;
      estado.valorFipe = null;
      permiteGnv = Boolean(estimativa.combustiveis.gasolina && tipoAtual() !== 'moto');
      mensagem = 'Modelo não encontrado na base: ficha estimada pela categoria do veículo. Confira tanque e consumo no manual do fabricante.';
      manualStatus.dataset.state = '';
    }

    estado.ano = ano;
    gnvRow.hidden = !permiteGnv;
    gnvCheckbox.disabled = !permiteGnv;
    precoInputs.gnv.closest('label').hidden = !permiteGnv;
    if (!permiteGnv) gnvCheckbox.checked = false;

    atualizarFicha();
    limparResultado();

    if (estado.cidade) {
      manualStatus.textContent = mensagem;
      formVeiculo.requestSubmit();
      if (calcStatus.dataset.state === 'error') manualStatus.textContent = '';
    } else {
      manualStatus.textContent = `${mensagem} Escolha a cidade e clique em calcular para ver qual combustível compensa.`;
      cidadeSelect.focus();
    }
  }

  $('#manual-apply').addEventListener('click', aplicarVeiculoManual);

  $$('#manual-fields input').forEach((input) =>
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        aplicarVeiculoManual();
      }
    })
  );

  $$('#manual-fields input').forEach((input) =>
    input.addEventListener('input', () => {
      input.removeAttribute('aria-invalid');
      if (manualStatus.dataset.state === 'error') {
        manualStatus.textContent = '';
        manualStatus.dataset.state = '';
      }
    })
  );

  /* =========================================================
     Cidade, preços e temperatura
     ========================================================= */

  const nomesCidades = Object.keys(CIDADES).sort((a, b) => a.localeCompare(b, 'pt-BR'));
  nomesCidades.forEach((nome) => addOption(cidadeSelect, nome, `${nome} · ${CIDADES[nome].uf}`));

  /* Preços médios por UF via APIs públicas (ANP), com cache e fallback silencioso */
  const precosAoVivoCache = new Map();
  let precosRequest = 0;
  let ultimaCidadeComPrecos = null;

  function dataAnp(semana, longa) {
    const partes = String(semana || '').split('-');
    if (partes.length !== 3) return '';
    return longa ? `${partes[2]}/${partes[1]}/${partes[0]}` : `${partes[2]}/${partes[1]}`;
  }

  /* Faixa plausível para qualquer combustível (R$/litro ou R$/m³) */
  const PRECO_MIN = 1.5;
  const PRECO_MAX = 15;

  function precoValido(valor) {
    const numero = parsePreco(valor);
    if (!Number.isFinite(numero) || numero <= 0) return null;
    /* fora da faixa plausível: melhor sem dado do que dado errado */
    return numero >= PRECO_MIN && numero <= PRECO_MAX ? numero : null;
  }

  async function buscarPrecosAoVivoSemCache(uf) {
    try {
      const resposta = await fetchComTimeout('https://matheusestoquenuness.github.io/precos-anp/precos.json', 4500);
      if (!resposta.ok) throw new Error('sem resposta');
      const dados = await resposta.json();
      const estadoUf = dados?.estados?.[uf];
      if (estadoUf && typeof estadoUf === 'object') {
        const precos = {};
        ['gasolina', 'etanol', 'diesel', 'gnv'].forEach((chave) => {
          const valor = precoValido(estadoUf[chave]);
          if (valor != null) precos[chave] = valor;
        });
        if (Object.keys(precos).length) {
          const semana = dataAnp(dados.semana, false);
          return {
            precos,
            fonte: 'ANP',
            semana,
            /* ANP é a origem do dado; o acesso no navegador é via espelho comunitário (o portal oficial não tem CORS) */
            rotulo: `ANP · média ${uf}${semana ? ` · semana ${semana}` : ' · sem data'} · espelho comunitário`,
            atualizado: true,
          };
        }
      }
    } catch {
      /* tenta a próxima fonte */
    }

    try {
      const resposta = await fetchComTimeout('https://combustivelapi.com.br/api/precos/', 4500);
      if (!resposta.ok) throw new Error('sem resposta');
      const dados = await resposta.json();
      const precos = {};
      ['gasolina', 'diesel'].forEach((chave) => {
        const valor = precoValido(dados?.precos?.[chave]?.[uf.toLowerCase()]);
        if (valor != null) precos[chave] = valor;
      });
      if (Object.keys(precos).length) {
        const partes = String(dados?.data_coleta || '').slice(0, 10).split('-');
        const data = partes.length === 3 ? `${partes[2]}/${partes[1]}/${partes[0]}` : '';
        return {
          precos,
          fonte: 'CombustivelAPI',
          semana: '',
          rotulo: `CombustivelAPI · ${uf}${data ? ` · coleta ${data}` : ''} · gasolina e diesel`,
          atualizado: true,
        };
      }
    } catch {
      /* mantém os preços de referência embutidos */
    }

    return null;
  }

  function buscarPrecosAoVivo(uf) {
    const chave = String(uf || '').toUpperCase();
    if (!chave) return Promise.resolve(null);
    if (!precosAoVivoCache.has(chave)) {
      const pedido = buscarPrecosAoVivoSemCache(chave).then((dados) => {
        /* falha não fica em cache: a próxima cidade da UF tenta de novo */
        if (!dados) precosAoVivoCache.delete(chave);
        return dados;
      });
      precosAoVivoCache.set(chave, pedido);
    }
    return precosAoVivoCache.get(chave);
  }

  function aplicarPrecosAoVivo(nomeCidade) {
    const cidade = CIDADES[nomeCidade];
    if (!cidade) return;
    const uf = cidade.uf;
    const req = ++precosRequest;
    const snapshot = {};
    Object.entries(precoInputs).forEach(([chave, input]) => {
      snapshot[chave] = input.value;
    });
    const cidadeMudou = ultimaCidadeComPrecos !== nomeCidade;
    ultimaCidadeComPrecos = nomeCidade;

    const rotuloReferencia = () => {
      priceOrigin.textContent = `${nomeCidade} · valores de referência embutidos (sem data)`;
    };

    buscarPrecosAoVivo(uf)
      .then((dados) => {
        if (req !== precosRequest || cidadeSelect.value !== nomeCidade) return;
        if (!dados) {
          rotuloReferencia();
          return;
        }
        const campos = Object.keys(precoInputs);
        let confiaveis = 0;
        Object.entries(dados.precos).forEach(([chave, valor]) => {
          const input = precoInputs[chave];
          if (!input) return;
          const referencia = cidade.precos?.[chave];
          /* cross-check: divergência > 60% da referência indica dado corrompido (as referências embutidas são antigas) */
          if (Number.isFinite(referencia) && referencia > 0
            && Math.abs(valor - referencia) / referencia > 0.6) return;
          confiaveis += 1;
          const podePreencher = input.value.trim() === '' || (cidadeMudou && input.value === snapshot[chave]);
          if (podePreencher) input.value = valor.toFixed(2).replace('.', ',');
        });
        if (!confiaveis) {
          rotuloReferencia();
          return;
        }
        const parcial = confiaveis < campos.length ? ' · parcial' : '';
        priceOrigin.textContent = `${dados.rotulo || `média ${uf}`}${parcial}`;
        if (!resultContent.hidden || estado.opcoes.length) limparResultado();
      })
      .catch(() => {
        if (req === precosRequest) rotuloReferencia();
      });
  }

  let tempRequest = 0;

  async function atualizarTemperatura(nomeCidade) {
    const req = ++tempRequest;
    const cidade = CIDADES[nomeCidade];
    if (!cidade) return;

    temperaturaInput.value = cidade.tempRef;
    estado.temperatura = cidade.tempRef;
    tempFonte.textContent = 'média da cidade';

    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${cidade.lat}&longitude=${cidade.lng}&current=temperature_2m&timezone=auto`;
      const resposta = await fetchComTimeout(url, 6000);
      if (!resposta.ok) throw new Error('sem resposta');
      const dados = await resposta.json();
      const temperatura = Math.round(dados?.current?.temperature_2m);
      if (req !== tempRequest || !Number.isFinite(temperatura)) return;
      temperaturaInput.value = temperatura;
      estado.temperatura = temperatura;
      tempFonte.textContent = 'agora · Open-Meteo';
    } catch {
      if (req === tempRequest) tempFonte.textContent = 'média da cidade (sem conexão)';
    }
  }

  cidadeSelect.addEventListener('change', () => {
    const nome = cidadeSelect.value;
    if (!nome) {
      tempRequest += 1;
      estado.cidade = null;
      priceOrigin.textContent = 'escolha a cidade';
      tempFonte.textContent = 'informe a temperatura';
      Object.values(precoInputs).forEach((input) => {
        input.value = '';
      });
      limparResultado();
      return;
    }
    const cidade = CIDADES[nome];
    estado.cidade = nome;
    Object.entries(precoInputs).forEach(([chave, input]) => {
      input.value = cidade.precos[chave].toFixed(2).replace('.', ',');
    });
    priceOrigin.textContent = `${nome} · valores de referência embutidos (sem data)`;
    atualizarTemperatura(nome);
    limparResultado();
    aplicarPrecosAoVivo(nome);
  });

  Object.values(precoInputs).forEach((input) => {
    input.addEventListener('blur', () => {
      const valor = parsePreco(input.value);
      if (Number.isFinite(valor)) input.value = valor.toFixed(2).replace('.', ',');
    });
    input.addEventListener('input', () => {
      if (document.activeElement !== input) return;
      if (!resultContent.hidden || estado.opcoes.length) limparResultado();
    });
  });

  temperaturaInput.addEventListener('input', () => {
    tempRequest += 1;
    if (!resultContent.hidden || estado.opcoes.length) limparResultado();
    const texto = temperaturaInput.value.trim();
    if (texto === '') {
      tempFonte.textContent = 'informe a temperatura';
      return;
    }
    const valor = Number(texto);
    if (Number.isFinite(valor)) estado.temperatura = valor;
    tempFonte.textContent = 'informada por você';
  });

  locateBtn.addEventListener('click', () => {
    if (!navigator.geolocation) {
      calcStatus.textContent = 'Seu navegador não oferece localização.';
      calcStatus.dataset.state = 'error';
      return;
    }

    locateBtn.disabled = true;
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const atual = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        let melhorCidade = null;
        let menorDistancia = Infinity;

        Object.entries(CIDADES).forEach(([nome, cidade]) => {
          const distancia = haversine(atual, cidade);
          if (distancia < menorDistancia) {
            menorDistancia = distancia;
            melhorCidade = nome;
          }
        });

        cidadeSelect.value = melhorCidade;
        cidadeSelect.dispatchEvent(new Event('change'));
        calcStatus.textContent = `Localização encontrada: usando ${melhorCidade} (${Math.round(menorDistancia)} km de distância).`;
        calcStatus.dataset.state = 'success';
        locateBtn.disabled = false;
      },
      (err) => {
        calcStatus.textContent =
          err.code === 1
            ? 'Permissão de localização negada. Escolha a cidade manualmente.'
            : 'Não foi possível obter a localização. Escolha a cidade manualmente.';
        calcStatus.dataset.state = 'error';
        locateBtn.disabled = false;
      },
      { timeout: 10000, maximumAge: 60000 }
    );
  });

  /* =========================================================
     Cálculo do melhor combustível
     ========================================================= */

  function fatorTemperatura(combustivel, temperatura) {
    const frio = Math.max(0, 15 - temperatura);
    const sensibilidade = { etanol: 0.006, gasolina: 0.0018, diesel: 0.0015, gnv: 0.0015 };
    const limite = { etanol: 0.12, gasolina: 0.05, diesel: 0.04, gnv: 0.04 };
    return 1 - Math.min(limite[combustivel] ?? 0.03, frio * (sensibilidade[combustivel] ?? 0.002));
  }

  function calcularOpcoes(veiculo, temperatura, precos, comGnv) {
    const consumos = { ...veiculo.combustiveis };
    if (comGnv && consumos.gasolina) consumos.gnv = Number((consumos.gasolina * 1.18).toFixed(1));

    return Object.entries(consumos)
      .filter(([chave]) => precos[chave])
      .map(([chave, base]) => {
        const fator = fatorTemperatura(chave, temperatura);
        const kmlCidade = consumoCidade(veiculo, base) * fator;
        const kmlEstrada = consumoEstrada(veiculo, base) * fator;
        const kml = consumoCombinado(veiculo, base) * fator;
        return {
          key: chave,
          nome: COMBUSTIVEIS[chave].nome,
          cor: COMBUSTIVEIS[chave].cor,
          preco: precos[chave],
          kml,
          kmlCidade,
          kmlEstrada,
          custoKm: precos[chave] / kml,
          autonomia: Math.round(kml * (chave === 'gnv' ? veiculo.tanque * 0.16 : veiculo.tanque)),
          perda: Math.round((1 - fator) * 100),
        };
      })
      .sort((a, b) => a.custoKm - b.custoKm);
  }

  function limparResultado() {
    resultContent.hidden = true;
    resultEmpty.hidden = false;
    estado.opcoes = [];
    estado.melhor = null;
    combustivelViagemTocado = false;
    resultLive.textContent = '';
    tripLive.textContent = '';
    combustivelViagemSelect.innerHTML = '<option value="">Faça o cálculo acima</option>';
    combustivelViagemSelect.disabled = true;
    atualizarVeiculoViagem();
    atualizarViagem();
  }

  function limparErroCalculo() {
    calcStatus.textContent = '';
    calcStatus.dataset.state = '';
    $$('[aria-invalid="true"]', formVeiculo).forEach((campo) => {
      campo.removeAttribute('aria-invalid');
      if (campo.getAttribute('aria-describedby') === 'calc-status') campo.removeAttribute('aria-describedby');
    });
  }

  function erroCalculo(mensagem, campo) {
    limparErroCalculo();
    calcStatus.textContent = mensagem;
    calcStatus.dataset.state = 'error';
    if (campo) {
      campo.setAttribute('aria-invalid', 'true');
      campo.setAttribute('aria-describedby', 'calc-status');
      campo.focus();
      campo.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  formVeiculo.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!estado.veiculo) {
      if (!manualFields.hidden) {
        const manualMarca = $('#manual-marca');
        const manualModelo = $('#manual-modelo');
        const manualAno = $('#manual-ano');
        const faltando = [
          !manualMarca.value.trim() && { nome: 'marca', campo: manualMarca },
          !manualModelo.value.trim() && { nome: 'modelo', campo: manualModelo },
          !manualAno.value.trim() && { nome: 'ano', campo: manualAno },
        ].filter(Boolean);
        if (faltando.length) {
          erroCalculo(`Informe ${faltando.map((item) => item.nome).join(', ')} no painel manual do veículo.`, faltando[0].campo);
        } else {
          erroCalculo('Clique em "Gerar ficha e escolher combustível" para usar os dados do painel manual.', $('#manual-apply'));
        }
      } else {
        const faltando = [
          !marcaSelect.value && { nome: 'marca', campo: marcaSelect },
          !modeloSelect.value && { nome: 'modelo', campo: modeloSelect },
          !anoSelect.value && { nome: 'ano', campo: anoSelect },
        ].filter(Boolean);
        erroCalculo(
          faltando.length
            ? `Escolha ${faltando.map((item) => item.nome).join(', ')} do veículo na lista.`
            : 'Aguarde a ficha do veículo ser carregada ou escolha novamente marca, modelo e ano.',
          faltando.length ? faltando[0].campo : marcaSelect
        );
      }
      return;
    }
    if (!estado.cidade) {
      erroCalculo('Escolha a cidade para usar os preços e a temperatura locais.', cidadeSelect);
      return;
    }

    const temperaturaTexto = temperaturaInput.value.trim();
    const temperatura = Number(temperaturaTexto);
    if (temperaturaTexto === '' || !Number.isFinite(temperatura) || temperatura < -10 || temperatura > 50) {
      erroCalculo('Informe uma temperatura entre -10 °C e 50 °C.', temperaturaInput);
      return;
    }

    const precos = {};
    let precoInvalido = null;
    Object.entries(precoInputs).forEach(([chave, input]) => {
      const texto = input.value.trim();
      if (!texto) return;
      const valor = parsePreco(texto);
      if (!Number.isFinite(valor) || valor <= 0) {
        precoInvalido = precoInvalido || input;
        return;
      }
      precos[chave] = valor;
    });
    if (precoInvalido) {
      erroCalculo('Preço inválido: use apenas números, por exemplo 6,09.', precoInvalido);
      return;
    }

    const opcoes = calcularOpcoes(estado.veiculo, temperatura, precos, gnvCheckbox.checked);
    if (!opcoes.length) {
      const faltante = Object.keys(estado.veiculo.combustiveis || {})
        .map((k) => precoInputs[k])
        .find((el) => el && !Number.isFinite(parsePreco(el.value)));
      erroCalculo('Informe o preço do combustível que o seu veículo usa (ex.: 6,09).', faltante || precoInputs.gasolina);
      return;
    }

    estado.temperatura = temperatura;
    estado.precos = precos;
    estado.opcoes = opcoes;
    estado.melhor = opcoes[0];
    limparErroCalculo();

    renderResultado();
    atualizarCombustivelViagem();
    atualizarViagem();
    if (window.matchMedia('(max-width: 1024px)').matches) {
      resultado.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  ['input', 'change'].forEach((evento) =>
    formVeiculo.addEventListener(evento, (event) => {
      if (event.target.matches('[aria-invalid="true"]')) limparErroCalculo();
    })
  );

  gnvCheckbox.addEventListener('change', () => {
    if (!resultContent.hidden) formVeiculo.requestSubmit();
    else limparResultado();
  });

  function renderResultado() {
    const { melhor, opcoes, veiculo, ano, cidade, temperatura } = estado;
    const pior = opcoes[opcoes.length - 1];
    const economiaPct = opcoes.length > 1 ? (1 - melhor.custoKm / pior.custoKm) * 100 : 0;
    const economia = Math.round(economiaPct);
    const maxCusto = Math.max(...opcoes.map((o) => o.custoKm));
    const etanol = opcoes.find((o) => o.key === 'etanol');
    const gasolina = opcoes.find((o) => o.key === 'gasolina');

    const linhas = opcoes
      .map(
        (o) => `
        <div class="fuel-row ${o.key === melhor.key ? 'is-best' : ''}" style="--c:${o.cor};--w:${Math.round((o.custoKm / maxCusto) * 100)}%">
          <span class="fuel-dot"></span>
          <span class="fuel-name"><strong>${o.nome}</strong><small>${fmtBRL(o.preco)}/${unidadeCombustivel(o.key).volume} · ${fmtNum(o.kmlCidade)} cidade · ${fmtNum(o.kmlEstrada)} estrada</small></span>
          <span class="fuel-cost">${fmtBRL(o.custoKm, 3)}/km</span>
          <span class="fuel-bar"><i></i></span>
        </div>`
      )
      .join('');

    const subtitulo =
      opcoes.length > 1
        ? economiaPct >= 1
          ? `${economia}% mais econômico por km que ${pior.nome} em ${cidade}.`
          : `Empate técnico com ${pior.nome}: menos de 1% de diferença por km em ${cidade}.`
        : 'Único combustível disponível para este veículo.';

    const notaTemp =
      temperatura < 15
        ? `Com ${temperatura} °C, o motor frio perde rendimento${melhor.perda ? `: cerca de ${melhor.perda}% de perda com ${melhor.nome}` : ''}. Dê alguns segundos na partida antes de sair.`
        : `Com ${temperatura} °C não há penalidade relevante de rendimento para ${melhor.nome.toLowerCase()}.`;

    let notaParidade = '';
    if (etanol && gasolina) {
      const pctPreco = (etanol.preco / gasolina.preco) * 100;
      const pctRend = (etanol.kml / gasolina.kml) * 100;
      notaParidade = `Paridade: o etanol custa ${fmtNum(pctPreco)}% do preço da gasolina e entrega ${fmtNum(pctRend)}% do rendimento. ${
        pctPreco <= pctRend ? 'Compensa abastecer de etanol.' : 'Compensa abastecer de gasolina.'
      }`;
    }

    const notaDiesel = veiculo.combustiveis.diesel
      ? 'Motor diesel: use diesel S10 de posto confiável e respeite a troca do filtro.'
      : '';

    const notaGnv = opcoes.some((o) => o.key === 'gnv')
      ? 'GNV estimado a partir do consumo de gasolina × 1,18 km/m³. Confira a regulagem do kit.'
      : '';

    resultContent.innerHTML = `
      <div class="verdict">
        <span class="verdict-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M12 2.5c3.6 4.3 6.5 8 6.5 11.4a6.5 6.5 0 1 1-13 0C5.5 10.5 8.4 6.8 12 2.5Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>
        </span>
        <p class="mono-label">Melhor escolha · ${cidade} · ${temperatura} °C</p>
        <h3>Vá de <strong>${melhor.nome}</strong></h3>
        <p>${subtitulo}</p>
      </div>

      <div class="fuel-compare">${linhas}</div>

      <div class="metrics">
        <div class="metric"><span>Custo por km</span><strong>${fmtBRL(melhor.custoKm, 3)}</strong></div>
        <div class="metric"><span>Por 100 km</span><strong>${fmtBRL(melhor.custoKm * 100)}</strong></div>
        <div class="metric"><span>Consumo combinado</span><strong>${fmtNum(melhor.kml)} km/l</strong></div>
        <div class="metric"><span>Autonomia${melhor.key === 'gnv' ? ' (estimada)' : ''}</span><strong>${melhor.autonomia} km</strong></div>
      </div>

      <p class="result-note ${temperatura < 12 ? 'result-note--warn' : ''}">${notaTemp}</p>
      ${notaParidade ? `<p class="result-note">${notaParidade}</p>` : ''}
      ${notaDiesel ? `<p class="result-note">${notaDiesel}</p>` : ''}
      ${notaGnv ? `<p class="result-note">${notaGnv}</p>` : ''}

      <p class="result-base">Base: ${escapeHtml(veiculo.manual ? `${veiculo.marca} ${veiculo.modelo} (manual${veiculo.estimado ? ', estimado' : ''})` : `${veiculo.marca} ${veiculo.modelo} · ${veiculo.motor}`)} · ${escapeHtml(ano)} · ${escapeHtml(cidade)}${veiculo.manual ? '' : ` · referência ${veiculo.anos[0]}–${veiculo.anos[1]}`}.</p>
    `;

    resultLive.textContent = `Melhor combustível: ${melhor.nome}. Custo de ${fmtBRL(melhor.custoKm, 3)} por quilômetro.`;
    resultEmpty.hidden = true;
    resultContent.hidden = false;
  }

  /* =========================================================
     Viagem
     ========================================================= */

  const locais = { origem: null, destino: null };
  const localBuscaSeq = { origem: 0, destino: 0 };
  const cacheLocais = new Map();
  const cepDebounce = { origem: null, destino: null };
  let statusSeq = 0;

  const DICA_LOCAL = 'Informe CEP, estado, cidade, bairro, rua e número. O CEP preenche o endereço automaticamente.';

  /* Unidades por combustível: GNV é medido em m³, os demais em litros */
  const unidadeCombustivel = (chave) =>
    chave === 'gnv' ? { volume: 'm³', consumo: 'km/m³' } : { volume: 'L', consumo: 'km/l' };

  /* Chave estável do endereço estruturado: identifica o local resolvido e é invalidada quando um campo muda */
  function textoEndereco(campo) {
    const c = camposEndereco[campo];
    /* HTML antigo (sem os campos novos) não deve derrubar o restante do app */
    if (!c || !c.cep) return '';
    const valor = (chave) => (c[chave] ? c[chave].value.trim() : '');
    const partes = [
      valor('local'),
      [valor('rua'), valor('numero')].filter(Boolean).join(', '),
      valor('bairro'),
      valor('cidade'),
      valor('uf'),
      valor('cep'),
    ].filter(Boolean);
    return partes.join(' · ');
  }

  /* Só usa o local resolvido se ele ainda corresponde ao endereço atual dos campos */
  const localAtual = (campo) => {
    const local = locais[campo];
    return local && local.query === textoEndereco(campo) ? local : null;
  };

  /* Coordenada aproximada (centroide de cidade, bairro etc.) não serve para decidir que dois endereços são o mesmo ponto */
  const localAproximado = (local) =>
    Boolean(local) && /aproximad|centro da cidade|centroide|cidade da base/i.test(local.fonte || '');

  function atualizarVeiculoViagem() {
    const { veiculo, ano } = estado;
    tripVehicle.textContent = veiculo
      ? `${veiculo.marca} ${veiculo.modelo}${veiculo.estimado ? ' (estimado)' : veiculo.manual ? ' (manual)' : ''} · ${ano} · tanque de ${fmtNum(veiculo.tanque)} L`
      : 'Nenhum veículo selecionado ainda.';
  }

  function atualizarCombustivelViagem() {
    if (!estado.opcoes.length) {
      combustivelViagemSelect.innerHTML = '<option value="">Faça o cálculo acima</option>';
      combustivelViagemSelect.disabled = true;
      return;
    }

    const anterior = combustivelViagemSelect.value;
    combustivelViagemSelect.innerHTML = '';
    estado.opcoes.forEach((o) =>
      addOption(combustivelViagemSelect, o.key, `${o.nome} · ${fmtBRL(o.preco)}/${unidadeCombustivel(o.key).volume}${o.key === estado.melhor.key ? ' · melhor' : ''}`)
    );
    combustivelViagemSelect.disabled = false;
    combustivelViagemSelect.value = estado.opcoes.some((o) => o.key === anterior) ? anterior : estado.melhor.key;
  }

  /* Permite usar a viagem mesmo sem clicar em "Calcular" na calculadora */
  function garantirOpcoes() {
    if (estado.opcoes.length || !estado.veiculo || !estado.cidade) return;

    const precos = {};
    Object.entries(precoInputs).forEach(([chave, input]) => {
      const valor = parsePreco(input.value);
      if (Number.isFinite(valor) && valor > 0) precos[chave] = valor;
    });

    const temperaturaTexto = temperaturaInput.value.trim();
    const temperatura = temperaturaTexto === '' ? estado.temperatura : Number(temperaturaTexto);
    const opcoes = calcularOpcoes(
      estado.veiculo,
      Number.isFinite(temperatura) ? temperatura : estado.temperatura,
      precos,
      gnvCheckbox.checked
    );
    if (!opcoes.length) return;

    estado.precos = precos;
    estado.opcoes = opcoes;
    estado.melhor = opcoes[0];
    atualizarCombustivelViagem();
  }

  /* Resolução de endereços: CEP via BrasilAPI, texto livre via Photon (OpenStreetMap) */

  const normalizarCidade = (texto) =>
    String(texto).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();


  const encontrarCidade = (texto) => {
    const alvo = normalizarCidade(texto);
    const achado = Object.keys(CIDADES)
      .sort((a, b) => b.length - a.length)
      .find((nome) => alvo.includes(normalizarCidade(nome)));
    return achado ? { nome: achado, ...CIDADES[achado] } : null;
  };

  /* Dados de CEP: BrasilAPI (com coordenadas quando existem) e ViaCEP como reserva */
  async function buscarDadosCep(cep) {
    const digitos = String(cep).replace(/\D/g, '');
    if (!/^\d{8}$/.test(digitos)) return null;
    try {
      const resposta = await fetchComTimeout(`https://brasilapi.com.br/api/cep/v2/${digitos}`);
      if (resposta.ok) {
        const json = await resposta.json();
        if (json && !json.erro && (json.street || json.city)) {
          return {
            cep: digitos,
            street: json.street || '',
            neighborhood: json.neighborhood || '',
            city: json.city || '',
            state: json.state || '',
            coords: json.location && json.location.coordinates,
          };
        }
      }
    } catch {
      /* segue para o ViaCEP */
    }
    try {
      const resposta = await fetchComTimeout(`https://viacep.com.br/ws/${digitos}/json/`);
      if (resposta.ok) {
        const json = await resposta.json();
        if (json && !json.erro && json.localidade) {
          return {
            cep: digitos,
            street: json.logradouro || '',
            neighborhood: json.bairro || '',
            city: json.localidade,
            state: json.uf || '',
            coords: null,
          };
        }
      }
    } catch {
      /* sem rede */
    }
    return null;
  }

  /* UFs do Brasil: decide país na geocodificação e municípios do IBGE */
  const UFS_BR = ['AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'];
  const UFS_NOMES = { AC: 'Acre', AL: 'Alagoas', AP: 'Amapá', AM: 'Amazonas', BA: 'Bahia', CE: 'Ceará', DF: 'Distrito Federal', ES: 'Espírito Santo', GO: 'Goiás', MA: 'Maranhão', MT: 'Mato Grosso', MS: 'Mato Grosso do Sul', MG: 'Minas Gerais', PA: 'Pará', PB: 'Paraíba', PR: 'Paraná', PE: 'Pernambuco', PI: 'Piauí', RJ: 'Rio de Janeiro', RN: 'Rio Grande do Norte', RS: 'Rio Grande do Sul', RO: 'Rondônia', RR: 'Roraima', SC: 'Santa Catarina', SP: 'São Paulo', SE: 'Sergipe', TO: 'Tocantins' };

  const ufBrasileira = (texto) => {
    const achado = String(texto || '').trim().toUpperCase().match(/^([A-Z]{2})\b/);
    return achado && UFS_BR.includes(achado[1]) ? achado[1] : null;
  };

  /* Estados via IBGE (lista estática de reserva: funciona offline) */
  let ufsCarregadas = false;
  async function carregarUfs() {
    if (!listaUfs || ufsCarregadas) return;
    ufsCarregadas = true;
    let ufs = Object.entries(UFS_NOMES).map(([sigla, nome]) => ({ sigla, nome }));
    try {
      const resposta = await fetchComTimeout('https://servicodados.ibge.gov.br/api/v1/localidades/estados', 8000);
      if (resposta.ok) {
        const dados = await resposta.json();
        if (Array.isArray(dados) && dados.length) ufs = dados.map((uf) => ({ sigla: uf.sigla, nome: uf.nome }));
      }
    } catch {
      /* usa a lista estática */
    }
    listaUfs.innerHTML = '';
    ufs
      .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'))
      .forEach((uf) => addOption(listaUfs, `${uf.sigla} - ${uf.nome}`, `${uf.sigla} - ${uf.nome}`));
  }

  /* Municípios do IBGE para a UF escolhida, na datalist de cidade do bloco */
  const municipiosCache = new Map();
  async function carregarMunicipios(campo) {
    const c = camposEndereco[campo];
    const lista = listasCidades[campo];
    if (!lista) return;
    const uf = ufBrasileira(c.uf.value);
    if (!uf) {
      lista.innerHTML = '';
      return;
    }
    try {
      let municipios = municipiosCache.get(uf);
      if (!municipios) {
        const resposta = await fetchComTimeout(`https://servicodados.ibge.gov.br/api/v1/localidades/estados/${uf}/municipios`, 8000);
        if (!resposta.ok) throw new Error('IBGE');
        const dados = await resposta.json();
        municipios = (Array.isArray(dados) ? dados : [])
          .map((municipio) => municipio.nome)
          .sort((a, b) => a.localeCompare(b, 'pt-BR'));
        municipiosCache.set(uf, municipios);
      }
      lista.innerHTML = '';
      municipios.forEach((nome) => addOption(lista, nome, nome));
    } catch {
      /* sem conexão: a cidade continua digitável */
    }
  }

  /* Sugestões de bairro/rua via Photon (geocodificador feito para busca enquanto digita) */
  const sugestoesDebounce = { origem: null, destino: null };
  const sugestoesCache = new Map();
  let photonFalhouEm = 0;

  async function sugerirCampo(campo, tipo) {
    const c = camposEndereco[campo];
    if (!c || !c.bairro) return;
    const lista = tipo === 'bairro' ? listasBairros[campo] : tipo === 'rua' ? listasRuas[campo] : listasLocais[campo];
    const input = tipo === 'bairro' ? c.bairro : tipo === 'rua' ? c.rua : c.local;
    if (!lista || !input || Date.now() - photonFalhouEm < 60000) return;

    const texto = input.value.trim();
    const cidade = c.cidade.value.trim();
    if (texto.length < 3 || !cidade) {
      lista.innerHTML = '';
      return;
    }
    const uf = c.uf.value.trim();
    const chave = `${tipo}|${texto}|${cidade}|${uf}`;

    let nomes = sugestoesCache.get(chave);
    if (!nomes) {
      try {
        const consulta = [texto, cidade, uf].filter(Boolean).join(', ');
        const resposta = await fetchComTimeout(`https://photon.komoot.io/api/?q=${encodeURIComponent(consulta)}&limit=8`, 6000);
        if (!resposta.ok) throw new Error('Photon');
        const dados = await resposta.json();
        const ufBr = ufBrasileira(uf);
        const vistos = new Set();
        nomes = [];
        (dados.features || []).forEach((feature) => {
          const p = (feature && feature.properties) || {};
          if (ufBr && p.countrycode !== 'BR') return;
          const nome = tipo === 'bairro' ? p.district || p.locality : tipo === 'rua' ? p.street || p.name : p.name;
          if (!nome || vistos.has(nome.toLowerCase())) return;
          vistos.add(nome.toLowerCase());
          nomes.push(nome);
        });
        sugestoesCache.set(chave, nomes);
      } catch {
        /* Photon fora do ar: tenta de novo só depois de 1 minuto */
        photonFalhouEm = Date.now();
        return;
      }
    }

    lista.innerHTML = '';
    nomes.forEach((nome) => addOption(lista, nome, nome));
  }

  /* Fila global do Nominatim: no máximo uma chamada a cada 1,1 s (política de uso do serviço) */  let filaNominatim = Promise.resolve();
  let ultimoNominatim = 0;
  function nominatimFetch(url) {
    const tarefa = filaNominatim.then(async () => {
      const espera = Math.max(0, 1100 - (Date.now() - ultimoNominatim));
      if (espera) await new Promise((resolver) => setTimeout(resolver, espera));
      ultimoNominatim = Date.now();
      const resposta = await fetchComTimeout(url);
      if (!resposta.ok) throw new Error(`Nominatim ${resposta.status}`);
      return resposta.json();
    });
    /* Falha não trava a fila das próximas chamadas */
    filaNominatim = tarefa.catch(() => {});
    return tarefa;
  }

  const coordenadaValida = (lat, lng) =>
    Number.isFinite(lat) && Number.isFinite(lng) && !(lat === 0 && lng === 0) && lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180;

  function candidatosPhoton(dados, cidade, ufBr) {
    return (dados.features || [])
      .filter((f) => f && f.geometry && f.properties && (!ufBr || f.properties.countrycode === 'BR'))
      .map((f) => {
        const [lng, lat] = f.geometry.coordinates || [];
        const p = f.properties || {};
        const rua = p.street ? `${p.street}${p.housenumber ? ', ' + p.housenumber : ''}` : p.name;
        return {
          label: [...new Set([rua, p.district, p.city, p.state].filter(Boolean))].join(' · '),
          curto: p.city || p.name || cidade,
          lat: Number(lat),
          lng: Number(lng),
          fonte: 'OpenStreetMap · Photon',
          nivelRua: Boolean(p.street || p.housenumber),
          cidadeResultado: p.city || '',
        };
      })
      .filter((c) => coordenadaValida(c.lat, c.lng));
  }

  function candidatosNominatim(dados, cidade) {
    return (Array.isArray(dados) ? dados : [])
      .map((item) => {
        const endereco = item.address || {};
        const nomeRua = endereco.road || endereco.pedestrian || endereco.street || item.name || '';
        return {
          label: item.display_name || [nomeRua, endereco.suburb, endereco.city, endereco.state].filter(Boolean).join(' · '),
          curto: endereco.city || endereco.town || endereco.village || cidade || item.name || '',
          lat: Number(item.lat),
          lng: Number(item.lon),
          fonte: 'OpenStreetMap · Nominatim',
          nivelRua: Boolean(endereco.road || endereco.house_number || item.addresstype === 'road' || item.addresstype === 'house'),
          cidadeResultado: endereco.city || endereco.town || endereco.village || '',
        };
      })
      .filter((c) => coordenadaValida(c.lat, c.lng));
  }

  /* Escolhe o candidato que combina com os campos informados; resultado grosseiro demais vira null */
  function escolherCandidato(candidatos, { rua, cidade, bairro }) {
    if (!candidatos.length) return null;
    const alvoCidade = cidade ? normalizarCidade(cidade) : '';
    const alvoBairro = bairro ? normalizarCidade(bairro) : '';
    const genericas = new Set(['rua', 'avenida', 'av', 'alameda', 'travessa', 'rodovia', 'estrada', 'de', 'da', 'do', 'dos', 'das']);
    const alvoRua = rua
      ? normalizarCidade(rua)
          .split(/[^a-z0-9]+/)
          .filter((t) => t.length >= 2 && !/^\d+$/.test(t) && !genericas.has(t))
      : [];

    const combinaCidade = (c) => {
      if (!alvoCidade) return true;
      const municipio = normalizarCidade(c.cidadeResultado || '');
      if (municipio) {
        return (
          municipio === alvoCidade ||
          municipio.startsWith(`${alvoCidade} `) ||
          alvoCidade.startsWith(`${municipio} `) ||
          municipio.includes(alvoCidade) ||
          alvoCidade.includes(municipio)
        );
      }
      return normalizarCidade(c.label).includes(alvoCidade);
    };

    const pontuar = (c) => {
      const nome = normalizarCidade(`${c.label} ${c.cidadeResultado}`);
      let pontos = 0;
      if (alvoCidade) {
        if (combinaCidade(c)) pontos += 4;
        else if (nome.includes(alvoCidade)) pontos += 1;
      }
      if (alvoBairro && nome.includes(alvoBairro)) pontos += 3;
      if (alvoRua.length && alvoRua.some((token) => nome.includes(token))) pontos += 3;
      if (c.nivelRua) pontos += 2;
      return pontos;
    };

    /* Cidade informada elimina candidatos de outro município antes da escolha */
    const viaveis = candidatos.filter(combinaCidade);
    const lista = viaveis.length ? viaveis : candidatos;
    const melhor = [...lista].sort((a, b) => pontuar(b) - pontuar(a))[0];
    /* Rua informada não pode ser resolvida por um resultado de nível cidade */
    if (rua && !melhor.nivelRua && !alvoRua.some((token) => normalizarCidade(melhor.label).includes(token))) return null;
    /* Bairro informado precisa aparecer no resultado: melhor sem resposta do que apontar a cidade inteira */
    if (alvoBairro && !normalizarCidade(`${melhor.label} ${melhor.cidadeResultado}`).includes(alvoBairro)) return null;
    /* Último bloqueio: nunca aceitar município diferente do informado */
    if (!combinaCidade(melhor)) return null;
    return melhor;
  }

  async function resolverEnderecoEstruturado(campo) {
    const texto = textoEndereco(campo);
    if (!texto) return null;
    if (cacheLocais.has(texto)) return cacheLocais.get(texto);

    const c = camposEndereco[campo];
    const referencia = c.local ? c.local.value.trim() : '';
    const cidade = c.cidade.value.trim();
    const bairro = c.bairro.value.trim();
    const rua = c.rua.value.trim();
    const numero = c.numero.value.trim();
    const cep = c.cep.value.replace(/\D/g, '');
    const ufBr = ufBrasileira(c.uf.value);

    let resultado = null;

    /* Só cidade: a base local resolve sem rede */
    if (cidade && !rua && !bairro && !numero && !referencia) {
      const base = encontrarCidade(cidade);
      if (base) {
        resultado = { label: `${base.nome} · ${base.uf}`, curto: base.nome, lat: base.lat, lng: base.lng, fonte: 'cidade da base' };
      }
    }

    /* Local/ponto de referência (escola, hospital…): busca por nome, com a cidade como contexto */
    if (referencia) {
      const consulta = [referencia, cidade, c.uf.value.trim()].filter(Boolean).join(', ');
      try {
        const resposta = await fetchComTimeout(`https://photon.komoot.io/api/?q=${encodeURIComponent(consulta)}&limit=5`, 6000);
        if (resposta.ok) {
          const dados = await resposta.json();
          resultado = escolherCandidato(candidatosPhoton(dados, cidade, ufBr), { rua: referencia, cidade });
        }
      } catch {
        /* segue para o Nominatim */
      }
      if (!resultado) {
        try {
          const params = new URLSearchParams({ format: 'jsonv2', limit: '5', addressdetails: '1', q: consulta });
          if (ufBr) params.set('countrycodes', 'br');
          const dados = await nominatimFetch(`https://nominatim.openstreetmap.org/search?${params.toString()}`);
          resultado = escolherCandidato(candidatosNominatim(dados, cidade), { rua: referencia, cidade });
        } catch {
          /* sem rede ou serviço fora do ar */
        }
      }
      if (resultado) cacheLocais.set(texto, resultado);
      return resultado;
    }

    /* 1) Photon (global, tolerante a erro de digitação) */
    if (!resultado) {
      try {
        const resposta = await fetchComTimeout(`https://photon.komoot.io/api/?q=${encodeURIComponent(texto)}&limit=5`, 6000);
        if (resposta.ok) {
          const dados = await resposta.json();
          resultado = escolherCandidato(candidatosPhoton(dados, cidade, ufBr), { rua, cidade, bairro });
        }
      } catch {
        /* segue para o Nominatim */
      }
    }

    /* 2) Nominatim (estruturado, global) */
    if (!resultado) {
      try {
        const params = new URLSearchParams({ format: 'jsonv2', limit: '5', addressdetails: '1' });
        const ruaNumero = [rua, numero].filter(Boolean).join(' ');
        if (ruaNumero) {
          /* Com rua o Nominatim aceita consulta estruturada */
          params.set('street', ruaNumero);
          if (cidade) params.set('city', cidade);
          if (c.uf.value.trim()) params.set('state', c.uf.value.trim());
          if (cep.length === 8) params.set('postalcode', cep);
          if (ufBr) params.set('country', 'Brazil');
        } else {
          /* Sem rua (bairro/cidade/CEP): texto livre é o único jeito de o bairro ser considerado */
          const livre = [bairro, cidade, c.uf.value.trim(), cep.length === 8 ? cep : ''].filter(Boolean).join(', ');
          params.set('q', livre || texto);
          if (ufBr) params.set('countrycodes', 'br');
        }
        const dados = await nominatimFetch(`https://nominatim.openstreetmap.org/search?${params.toString()}`);
        const lista = candidatosNominatim(dados, cidade);
        resultado = escolherCandidato(lista, { rua, cidade, bairro });
        if (!resultado && !rua && !bairro && cidade) {
          resultado = lista.find((x) => normalizarCidade(x.cidadeResultado || x.label).includes(normalizarCidade(cidade))) || lista[0] || null;
        }
      } catch {
        /* sem rede ou serviço fora do ar */
      }
    }

    if (resultado) cacheLocais.set(texto, resultado);
    return resultado;
  }

  async function atualizarLocal(campo) {
    const texto = textoEndereco(campo);
    /* Guarda global: a mensagem só é escrita pela busca mais recente, de qualquer campo */
    const seqStatus = ++statusSeq;

    if (!texto) {
      locais[campo] = null;
      if (seqStatus === statusSeq) {
        localStatus.textContent = DICA_LOCAL;
        localStatus.className = 'hint location-status';
      }
      atualizarViagem();
      return;
    }

    const seqBusca = ++localBuscaSeq[campo];
    if (seqStatus === statusSeq) {
      localStatus.textContent = `Buscando ${campo}…`;
      localStatus.className = 'hint location-status';
    }
    const resultado = await resolverEnderecoEstruturado(campo);
    if (seqBusca !== localBuscaSeq[campo]) return;
    if (textoEndereco(campo) !== texto) {
      if (seqStatus === statusSeq && localStatus.textContent === `Buscando ${campo}…`) {
        localStatus.textContent = 'Endereço alterado durante a busca: pressione Enter para buscar de novo.';
        localStatus.className = 'hint location-status';
      }
      return;
    }

    locais[campo] = resultado ? { ...resultado, query: texto } : null;
    if (campo === 'destino') {
      reiniciarGpsPercurso();
    }

    if (seqStatus === statusSeq) {
      if (resultado) {
        localStatus.textContent = `${campo === 'origem' ? 'Origem' : 'Destino'}: ${resultado.label} · ${resultado.fonte}`;
        localStatus.className = 'hint location-status is-ok';
      } else {
        localStatus.textContent = navigator.onLine
          ? 'Não encontrei esse endereço: confira cidade/rua/CEP.'
          : 'Sem conexão: confira o endereço e tente de novo quando estiver online.';
        localStatus.className = 'hint location-status is-error';
      }
    }

    atualizarViagem();
  }

  /* CEP: máscara 00000-000, preenchimento dos campos e busca automática */
  function mascaraCep(valor) {
    const digitos = String(valor).replace(/\D/g, '').slice(0, 8);
    return digitos.length > 5 ? `${digitos.slice(0, 5)}-${digitos.slice(5)}` : digitos;
  }

  function preencherCampo(input, valor) {
    if (!input || !valor) return;
    /* Não sobrescreve o que o usuário digitou à mão: só campo vazio ou preenchido automaticamente antes */
    if (input.value.trim() && input.dataset.auto !== '1') return;
    input.value = valor;
    input.dataset.auto = '1';
  }

  async function aplicarCep(campo) {
    const c = camposEndereco[campo];
    const digitos = c.cep.value.replace(/\D/g, '');
    if (digitos.length === 8) {
      const dados = await buscarDadosCep(digitos);
      if (dados) {
        preencherCampo(c.uf, dados.state);
        preencherCampo(c.cidade, dados.city);
        preencherCampo(c.bairro, dados.neighborhood);
        preencherCampo(c.rua, dados.street);
        if (ufBrasileira(c.uf.value)) carregarMunicipios(campo);
      }
    }
    atualizarLocal(campo);
  }

  /* Eventos dos campos de endereço */
  ['origem', 'destino'].forEach((campo) => {
    const c = camposEndereco[campo];
    /* HTML antigo sem os campos novos: segue sem a busca estruturada em vez de quebrar */
    if (!c || !c.cep || !c.uf) return;

    c.cep.addEventListener('input', () => {
      c.cep.value = mascaraCep(c.cep.value);
      clearTimeout(cepDebounce[campo]);
      cepDebounce[campo] = setTimeout(() => aplicarCep(campo), 700);
    });

    c.uf.addEventListener('change', () => carregarMunicipios(campo));

    Object.entries(c).forEach(([chave, input]) => {
      if (!input) return;
      input.addEventListener('input', () => {
        if (chave !== 'cep') delete input.dataset.auto;
        if (chave === 'bairro' || chave === 'rua' || chave === 'local') {
          clearTimeout(sugestoesDebounce[campo]);
          sugestoesDebounce[campo] = setTimeout(() => sugerirCampo(campo, chave), 800);
        }
      });
      input.addEventListener('keydown', (event) => {
        if (event.key !== 'Enter') return;
        event.preventDefault();
        if (chave === 'cep') {
          clearTimeout(cepDebounce[campo]);
          aplicarCep(campo);
        } else {
          atualizarLocal(campo);
        }
      });
      input.addEventListener('change', () => {
        if (!localAtual(campo)) atualizarLocal(campo);
      });
    });
  });

  carregarUfs();

  function atualizarLinkMapa(origem = localAtual('origem'), destino = localAtual('destino')) {
    const pronto = Boolean(origem && destino);
    if (pronto) {
      gpsMaps.href = `https://www.google.com/maps/dir/?api=1&origin=${origem.lat},${origem.lng}&destination=${destino.lat},${destino.lng}&travelmode=driving`;
      gpsMaps.setAttribute('target', '_blank');
    } else {
      gpsMaps.removeAttribute('href');
      gpsMaps.removeAttribute('target');
    }
    gpsMaps.setAttribute('aria-disabled', String(!pronto));
    gpsMaps.tabIndex = pronto ? 0 : -1;
    gpsMaps.title = pronto ? 'Abrir a rota no Google Maps' : 'Informe origem e destino na seção Viagem';
  }

  gpsMaps.addEventListener('click', (event) => {
    if (!gpsMaps.hasAttribute('href')) event.preventDefault();
  });

  const cacheRotas = new Map();
  const rotasEmAndamento = new Set();

  async function buscarRota(origem, destino, chave) {
    if (cacheRotas.has(chave) || rotasEmAndamento.has(chave)) return;
    rotasEmAndamento.add(chave);

    try {
      const url = `https://router.project-osrm.org/route/v1/driving/${origem.lng},${origem.lat};${destino.lng},${destino.lat}?overview=false`;
      const resposta = await fetchComTimeout(url);
      if (!resposta.ok) throw new Error('rota');
      const dados = await resposta.json();
      const rota = dados.routes && dados.routes[0];
      if (!rota || !Number.isFinite(rota.distance)) throw new Error('rota');

      cacheRotas.set(chave, {
        distancia: rota.distance / 1000,
        duracao: Number.isFinite(rota.duration) ? rota.duration / 60 : 0,
      });
      /* O cache já evita novo fetch: repinta mesmo se outra rota começou depois */
      atualizarViagem();
    } catch {
      /* falha transitória: não guarda no cache para tentar de novo na próxima atualização */
    } finally {
      rotasEmAndamento.delete(chave);
    }
  }

  function atualizarViagem() {
    atualizarLinkMapa();
    garantirOpcoes();

    const veiculo = estado.veiculo;
    /* Só usa o local resolvido se ele ainda corresponde ao texto atual do campo */
    const origem = localAtual('origem');
    const destino = localAtual('destino');

    const mostrarVazio = (mensagem) => {
      tripEmpty.hidden = false;
      tripContent.hidden = true;
      tripEmptyText.textContent = mensagem;
      tripLive.textContent = mensagem;
    };

    if (!veiculo) {
      mostrarVazio('Falta escolher o veículo na calculadora acima.');
      return;
    }
    if (!estado.cidade) {
      mostrarVazio('Falta escolher a cidade na calculadora acima (preços e temperatura).');
      return;
    }
    if (!estado.opcoes.length) {
      mostrarVazio('Falta calcular o combustível: informe os preços na calculadora acima.');
      return;
    }
    if (!origem) {
      mostrarVazio('Falta informar a origem da viagem (cidade, bairro, rua ou CEP).');
      return;
    }
    if (!destino) {
      mostrarVazio('Falta informar o destino da viagem (cidade, bairro, rua ou CEP).');
      return;
    }

    const distReta = haversine(origem, destino);
    const normalizarEndereco = (texto) => normalizarCidade(texto).replace(/[^a-z0-9]+/g, ' ').trim();
    const cepDoTexto = (local) => {
      const achado = String(local.query || '').match(/(?:^|\D)(\d{5})-?(\d{3})(?:\D|$)/);
      return achado ? achado[1] + achado[2] : null;
    };
    const cepOrigem = cepDoTexto(origem);
    const cepDestino = cepDoTexto(destino);
    const cepsDiferentes = Boolean(cepOrigem && cepDestino && cepOrigem !== cepDestino);
    const mesmoCep = Boolean(cepOrigem && cepOrigem === cepDestino);
    const textoOrigem = normalizarEndereco(origem.query || origem.label || '');
    const textoDestino = normalizarEndereco(destino.query || destino.label || '');
    const mesmoEndereco = Boolean(textoOrigem) && textoOrigem === textoDestino;
    /* Coordenada idêntica só prova mesmo ponto quando não é aproximada (centroide de cidade) nos dois lados */
    const mesmoPonto = distReta < 0.05 && !localAproximado(origem) && !localAproximado(destino);
    /* Dois CEPs completos e diferentes nunca são bloqueados por colisão de coordenadas */
    if (!cepsDiferentes && (mesmoCep || mesmoEndereco || mesmoPonto)) {
      mostrarVazio('Origem e destino são iguais: escolha outro endereço para calcular a viagem.');
      return;
    }
    const avisoProximos = distReta < 0.5 ? ' · origem e destino muito próximos: confira os endereços' : '';
    const avisoAproximado =
      localAproximado(origem) || localAproximado(destino)
        ? ' · local aproximado (centro da cidade): a distância pode variar'
        : '';

    const idaVolta = idaVoltaCheckbox.checked;
    if (
      !Number.isFinite(origem.lat) ||
      !Number.isFinite(origem.lng) ||
      !Number.isFinite(destino.lat) ||
      !Number.isFinite(destino.lng)
    ) {
      mostrarVazio('Não foi possível obter as coordenadas dos endereços: ajuste origem ou destino.');
      return;
    }
    const chaveRota = `${origem.lat.toFixed(5)},${origem.lng.toFixed(5)};${destino.lat.toFixed(5)},${destino.lng.toFixed(5)}`;
    const rota = cacheRotas.get(chaveRota) || null;
    if (!cacheRotas.has(chaveRota)) buscarRota(origem, destino, chaveRota);

    const distanciaBase = rota ? rota.distancia : distReta * 1.3;
    /* Mínimo técnico só para evitar divisão por zero em percursos curtíssimos */
    const distanciaExata = Math.max(0.1, distanciaBase * (idaVolta ? 2 : 1));
    const margem = Number(margemSelect.value) || 0;
    /* Cidade de origem/destino (prefere destino) apenas como referência regional na nota */
    const textoCidade = (local) =>
      local ? (local.label || local.curto || local.query || '').trim().toLowerCase() : '';
    const casarCidade = (texto) =>
      texto
        ? Object.keys(CIDADES).find(
            (nome) =>
              texto === nome.toLowerCase() ||
              texto.startsWith(`${nome.toLowerCase()},`) ||
              texto.startsWith(`${nome.toLowerCase()} `)
          ) || null
        : null;
    const cidadeViagem = casarCidade(textoCidade(destino)) || casarCidade(textoCidade(origem));

    const ranking = estado.opcoes
      .map((o) => {
        const litrosOpcao = (distanciaExata / o.kmlEstrada) * (1 + margem);
        return { ...o, litrosOpcao, precoOpcao: o.preco, custoOpcao: litrosOpcao * o.preco };
      })
      .sort((a, b) => a.custoOpcao - b.custoOpcao);

    const melhorViagem = ranking[0];

    if (!combustivelViagemTocado && combustivelViagemSelect.value !== melhorViagem.key) {
      combustivelViagemSelect.value = melhorViagem.key;
    }
    const opcao = ranking.find((o) => o.key === combustivelViagemSelect.value) || melhorViagem;

    const preco = opcao.preco;
    const litros = distanciaExata / opcao.kmlEstrada;
    const litrosRecomendados = litros * (1 + margem);
    const custo = litrosRecomendados * preco;
    const custoKm = custo / distanciaExata;

    /* Unidades do combustível escolhido: GNV usa o cilindro estimado, não o tanque de gasolina */
    const unidade = unidadeCombustivel(opcao.key);
    const capacidadeTanque = opcao.key === 'gnv' ? veiculo.tanque * 0.16 : veiculo.tanque;
    /* Paradas seguindo o percurso: o tanque sai cheio e cada parada repõe até 85% dele */
    const capacidadeUtil = capacidadeTanque * 0.85;
    const paradas = Math.max(0, Math.ceil((litrosRecomendados - capacidadeTanque) / capacidadeUtil));
    const ultimaParada =
      paradas === 0
        ? litrosRecomendados
        : litrosRecomendados - capacidadeTanque - (paradas - 1) * capacidadeUtil;
    const pctUltimaParada = Math.min(100, Math.round((ultimaParada / capacidadeTanque) * 100));

    tripBest.textContent = `melhor: ${melhorViagem.nome} · ${fmtBRL(melhorViagem.custoOpcao)}`;
    tripCompareList.innerHTML = ranking
      .map(
        (o, indice) => `
        <li class="trip-fuel-row${indice === 0 ? ' is-best' : ''}" style="--c:${o.cor}">
          <span class="fuel-dot"></span>
          <span class="trip-fuel-name"><strong>${o.nome}</strong><small>${fmtNum(o.litrosOpcao)} ${unidadeCombustivel(o.key).volume}</small></span>
          <span class="trip-fuel-cost">${fmtBRL(o.custoOpcao)}</span>
        </li>`
      )
      .join('');

    tripOrigem.textContent = origem.label || origem.curto;
    tripOrigem.title = origem.label || origem.curto;
    tripDestino.textContent = destino.label || destino.curto;
    tripDestino.title = destino.label || destino.curto;
    tripDist.textContent = `${fmtNum(distanciaExata)} km`;

    tripFuelName.textContent = opcao.nome;
    tripLitros.textContent = `${fmtNum(litrosRecomendados)} ${unidade.volume}`;
    tripLitrosDetalhe.textContent = `${fmtNum(distanciaExata)} km ÷ ${fmtNum(opcao.kmlEstrada)} ${unidade.consumo} na estrada + ${Math.round(margem * 100)}% de margem`;
    tripCusto.textContent = fmtBRL(custo);
    tripCustoDetalhe.textContent = `${fmtBRL(preco)}/${unidade.volume} · ${fmtBRL(custoKm, 3)}/km${
      opcao.key === melhorViagem.key ? ' · melhor opção' : ` · a melhor é ${melhorViagem.nome}`
    }`;

    tankCapacity.textContent = `${fmtNum(capacidadeTanque)} ${unidade.volume}${opcao.key === 'gnv' ? ' (estimativa)' : ''}`;
    tankPct.textContent = `${pctUltimaParada}% do tanque`;
    tankFill.style.width = `${pctUltimaParada}%`;
    tankFill.setAttribute('aria-valuenow', String(pctUltimaParada));
    tripAbastecimentos.textContent = `${fmtNum(litrosRecomendados)} ${unidade.volume} no percurso · ${
      paradas === 0
        ? 'o tanque cobre a viagem'
        : paradas === 1
          ? `1 parada de até ${fmtNum(ultimaParada)} ${unidade.volume}`
          : `${paradas} paradas de até ${fmtNum(capacidadeUtil)} ${unidade.volume} (última de ${fmtNum(ultimaParada)} ${unidade.volume})`
    } · tanque de ${fmtNum(capacidadeTanque)} ${unidade.volume} · ${fmtNum(litros)} ${unidade.volume} sem margem`;

    const fonteRota = rota
      ? `Rota real por estrada (OSRM)${rota.duracao ? ` · ~${fmtDuracao((rota.duracao * (idaVolta ? 2 : 1)) / 60)}` : ''}`
      : `Estimativa: ${Math.round(distReta * (idaVolta ? 2 : 1))} km em linha reta × 1,3`;

    tripNote.textContent = `${fonteRota}${idaVolta ? ' · ida e volta' : ''} · ${fmtNum(opcao.kmlEstrada)} ${unidade.consumo} na estrada com ${opcao.nome}${
      opcao.key === melhorViagem.key ? '' : ` · melhor opção: ${melhorViagem.nome}`
    }${cidadeViagem ? ` · média de ${cidadeViagem} (${CIDADES[cidadeViagem].uf}): ${fmtBRL(CIDADES[cidadeViagem].precos[opcao.key] ?? opcao.preco)}/${unidade.volume} (referência, não usada no cálculo)` : ''}${avisoProximos}${avisoAproximado}.`;

    tripLive.textContent = `Viagem de ${fmtNum(distanciaExata)} km. ${opcao.nome}: ${fmtNum(litrosRecomendados)} ${unidade.volume === 'm³' ? 'm³' : 'litros'}, ${fmtBRL(custo)}. Melhor opção: ${melhorViagem.nome}.`;

    tripEmpty.hidden = true;
    tripContent.hidden = false;
  }

  combustivelViagemSelect.addEventListener('change', () => {
    combustivelViagemTocado = true;
    atualizarViagem();
  });
  [margemSelect, idaVoltaCheckbox].forEach((el) => el.addEventListener('change', atualizarViagem));
  formViagem.addEventListener('submit', (event) => event.preventDefault());

  /* ---------- Troca de origem e destino ---------- */

  swapBtn.addEventListener('click', () => {
    ['cep', 'uf', 'cidade', 'bairro', 'rua', 'numero', 'local'].forEach((chave) => {
      const a = camposEndereco.origem[chave];
      const b = camposEndereco.destino[chave];
      if (!a || !b) return;
      const valor = a.value;
      const autoA = a.dataset.auto;
      const autoB = b.dataset.auto;
      a.value = b.value;
      b.value = valor;
      if (autoB) a.dataset.auto = autoB;
      else delete a.dataset.auto;
      if (autoA) b.dataset.auto = autoA;
      else delete b.dataset.auto;
    });
    const local = locais.origem;
    locais.origem = locais.destino;
    locais.destino = local;
    /* Descarta buscas em voo dos dois campos trocados */
    localBuscaSeq.origem++;
    localBuscaSeq.destino++;
    statusSeq++;
    const origemTrocada = localAtual('origem');
    const destinoTrocado = localAtual('destino');
    if (origemTrocada || destinoTrocado) {
      localStatus.textContent = [
        origemTrocada && `Origem: ${origemTrocada.label}`,
        destinoTrocado && `Destino: ${destinoTrocado.label}`,
      ]
        .filter(Boolean)
        .join(' · ');
      localStatus.className = 'hint location-status is-ok';
    } else {
      localStatus.textContent = DICA_LOCAL;
      localStatus.className = 'hint location-status';
    }
    reiniciarGpsPercurso();
    atualizarViagem();
  });

  /* =========================================================
     GPS
     ========================================================= */

  let gpsWatch = null;
  let gpsInicial = null;
  let gpsUltima = null;
  let gpsPercorrido = 0;
  let gpsInicioTempo = null;
  let gpsUltimoErro = null;
  let gpsStatusTexto = null;
  let wakeLock = null;
  const gpsRecenter = $('#gps-recenter');
  let gpsMapa = null;
  let gpsSeguir = true;
  const gpsRota = { geometry: [], steps: [], total: 0, cum: [], restante: null, percorrida: 0, fora: 0 };
  const gpsCamadas = { rota: null, usuario: null, origem: null, destino: null };

  function iconeUsuario() {
    return L.divIcon({
      className: 'gps-user-marker',
      html: '<span class="gps-user-arrow" style="display:inline-block;transition:transform .3s ease">➤</span>',
      iconSize: [26, 26],
      iconAnchor: [13, 13],
    });
  }

  /* Marcador de origem/destino desenhado em CSS: o projeto não traz as imagens padrão do Leaflet */
  function iconePonto(cor) {
    return L.divIcon({
      className: 'gps-ponto-marker',
      html: `<span style="display:block;width:14px;height:14px;border-radius:50%;background:${cor};border:2px solid #F2F1EA;box-shadow:0 1px 4px rgba(0,0,0,.45)"></span>`,
      iconSize: [14, 14],
      iconAnchor: [7, 7],
    });
  }

  function garantirMapaGps() {
    if (gpsMapa || !window.L) return gpsMapa;
    const alvo = $('#gps-map');
    if (!alvo) return null;
    gpsMapa = L.map(alvo).setView([-15.78, -47.93], 5);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(gpsMapa);
    gpsMapa.on('dragstart', () => {
      gpsSeguir = false;
      if (gpsRecenter) gpsRecenter.hidden = false;
    });
    if (gpsRecenter) {
      gpsRecenter.addEventListener('click', () => {
        gpsSeguir = true;
        gpsRecenter.hidden = true;
        if (gpsCamadas.usuario) gpsMapa.setView(gpsCamadas.usuario.getLatLng(), 16);
      });
    }
    return gpsMapa;
  }

  function projetarNaRota(lat, lng) {
    const pontos = gpsRota.geometry;
    const p = { lat, lng };
    let acumulado = 0;
    let melhor = null;
    for (let i = 0; i < pontos.length - 1; i++) {
      const a = { lat: pontos[i][0], lng: pontos[i][1] };
      const b = { lat: pontos[i + 1][0], lng: pontos[i + 1][1] };
      const comprimento = haversine(a, b);
      const cosLat = Math.cos(rad(a.lat));
      const ax = (b.lng - a.lng) * cosLat;
      const ay = b.lat - a.lat;
      const px = (lng - a.lng) * cosLat;
      const py = lat - a.lat;
      const denom = ax * ax + ay * ay;
      const t = denom > 0 ? Math.max(0, Math.min(1, (px * ax + py * ay) / denom)) : 0;
      const ponto = { lat: a.lat + (b.lat - a.lat) * t, lng: a.lng + (b.lng - a.lng) * t };
      const distancia = haversine(p, ponto);
      if (!melhor || distancia < melhor.distancia) {
        melhor = { distancia, percorrida: acumulado + comprimento * t, indiceSegmento: i };
      }
      acumulado += comprimento;
    }
    const total = gpsRota.total || acumulado * 1000;
    const percorrida = melhor ? melhor.percorrida * 1000 : 0;
    return {
      percorrida,
      restante: Math.max(0, total - percorrida),
      distanciaRota: melhor ? melhor.distancia * 1000 : Infinity,
      indiceSegmento: melhor ? melhor.indiceSegmento : 0,
    };
  }

  async function carregarRotaGps(origemOverride = null) {
    const mapa = garantirMapaGps();
    if (!mapa || !locais.destino || (!locais.origem && !origemOverride)) return null;
    const o = origemOverride ? { lat: origemOverride[0], lng: origemOverride[1] } : locais.origem;
    const d = locais.destino;
    const url = `https://router.project-osrm.org/route/v1/driving/${o.lng},${o.lat};${d.lng},${d.lat}?overview=full&geometries=geojson&steps=true`;
    try {
      const resposta = await fetchComTimeout(url);
      if (!resposta.ok) return null;
      const dados = await resposta.json();
      const rota = dados.routes && dados.routes[0];
      if (!rota || !rota.geometry || !Array.isArray(rota.geometry.coordinates)) return null;

      gpsRota.geometry = rota.geometry.coordinates.map(([lng, lat]) => [lat, lng]);
      gpsRota.steps = [];
      gpsRota.cum = [];
      let acumulada = 0;
      (rota.legs || []).forEach((leg) => {
        (leg.steps || []).forEach((passo) => {
          const m = passo.maneuver || {};
          const loc = Array.isArray(m.location) ? { lat: m.location[1], lng: m.location[0] } : null;
          gpsRota.steps.push({
            location: loc,
            type: m.type || '',
            modifier: m.modifier || '',
            name: passo.name || '',
            distance: passo.distance || 0,
          });
          gpsRota.cum.push(acumulada);
          acumulada += passo.distance || 0;
        });
      });
      gpsRota.total = Number.isFinite(rota.distance) ? rota.distance : acumulada;
      gpsRota.duracao = Number.isFinite(rota.duration) ? rota.duration : 0;
      gpsRota.restante = gpsRota.total;
      gpsRota.percorrida = 0;
      gpsRota.fora = 0;

      if (gpsCamadas.rota) gpsCamadas.rota.setLatLngs(gpsRota.geometry).addTo(mapa);
      else gpsCamadas.rota = L.polyline(gpsRota.geometry, { color: '#F25C1A', weight: 6, opacity: 0.9 }).addTo(mapa);

      const pontoO = [o.lat, o.lng];
      const pontoD = [d.lat, d.lng];
      if (gpsCamadas.origem) gpsCamadas.origem.setLatLng(pontoO).addTo(mapa);
      else gpsCamadas.origem = L.marker(pontoO, { icon: iconePonto('#3E8E5A'), title: 'Origem' }).addTo(mapa);
      if (gpsCamadas.destino) gpsCamadas.destino.setLatLng(pontoD).addTo(mapa);
      else gpsCamadas.destino = L.marker(pontoD, { icon: iconePonto('#F25C1A'), title: 'Destino' }).addTo(mapa);
      if (!gpsCamadas.usuario) {
        gpsCamadas.usuario = L.marker(pontoO, { icon: iconeUsuario(), zIndexOffset: 1000, title: 'Sua posição' }).addTo(mapa);
      }

      if (gpsRota.geometry.length > 1) mapa.fitBounds(L.latLngBounds(gpsRota.geometry).pad(0.1));
      return gpsRota;
    } catch {
      return null;
    }
  }

  async function solicitarWakeLock() {
    if (!('wakeLock' in navigator) || document.visibilityState !== 'visible' || wakeLock) return;
    try {
      wakeLock = await navigator.wakeLock.request('screen');
      wakeLock.addEventListener('release', () => {
        wakeLock = null;
      });
    } catch {
      wakeLock = null;
    }
  }

  function liberarWakeLock() {
    if (!wakeLock) return;
    try {
      wakeLock.release();
    } catch {
      /* ignore */
    }
    wakeLock = null;
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && gpsWatch !== null) solicitarWakeLock();
  });

  function setGpsStatus(mensagem, erro = false) {
    /* G18: a região aria-live não é reescrita a cada fix se o texto não mudou */
    if (mensagem === gpsStatusTexto && gpsStatus.classList.contains('is-error') === erro) return;
    gpsStatusTexto = mensagem;
    gpsStatus.textContent = mensagem;
    gpsStatus.classList.toggle('is-error', erro);
  }

  function resetGpsBotoes() {
    gpsStart.hidden = false;
    gpsStop.hidden = true;
  }

  function resetGpsLeituras() {
    gpsSpeed.textContent = '— km/h';
    gpsRemaining.textContent = '— km';
    gpsTraveled.textContent = '0 km';
    gpsEta.textContent = '—';
    gpsProgressFill.style.width = '0%';
    gpsProgressFill.setAttribute('aria-valuenow', '0');
    gpsArrow.hidden = false;
    gpsArrow.style.transform = 'rotate(0deg)';
    gpsInstruction.textContent = 'Escolha a viagem e ative o GPS para começar.';
  }

  function reiniciarGpsPercurso() {
    if (gpsWatch === null) return;
    gpsInicial = null;
    gpsUltima = null;
    gpsPercorrido = 0;
    gpsInicioTempo = Date.now();
    gpsProgressFill.style.width = '0%';
    gpsProgressFill.setAttribute('aria-valuenow', '0');
    gpsTraveled.textContent = '0 km';
    gpsEta.textContent = '—';
  }

  function pararGps(mensagem = 'GPS parado.') {
    if (gpsWatch !== null) navigator.geolocation.clearWatch(gpsWatch);
    gpsWatch = null;
    gpsInicial = null;
    gpsUltima = null;
    gpsPercorrido = 0;
    gpsInicioTempo = null;
    resetGpsBotoes();
    resetGpsLeituras();
    setGpsStatus(mensagem);
    liberarWakeLock();
    atualizarLinkMapa();
    if (gpsRecenter) gpsRecenter.hidden = true;
  }

  gpsStart.addEventListener('click', () => {
    if (!navigator.geolocation) {
      setGpsStatus('Seu navegador não oferece GPS.', true);
      return;
    }
    if (!locais.destino) {
      setGpsStatus('Informe e resolva o endereço de destino na seção Viagem antes de ativar o GPS.', true);
      return;
    }

    gpsInicial = null;
    gpsUltima = null;
    gpsInicioTempo = Date.now();
    gpsUltimoErro = null;
    try {
      if (garantirMapaGps()) carregarRotaGps();
    } catch {
      /* mapa/rota são opcionais: o GPS segue no comportamento de fallback */
    }
    gpsStart.hidden = true;
    gpsStop.hidden = false;
    setGpsStatus('Ativando GPS… aguardando sinal.');

    gpsWatch = navigator.geolocation.watchPosition(handleGps, handleGpsError, {
      enableHighAccuracy: true,
      maximumAge: 5000,
      timeout: 20000,
    });
    solicitarWakeLock();
  });

  gpsStop.addEventListener('click', () => pararGps());

  function handleGps(pos) {
    gpsUltimoErro = null;
    const destino = locais.destino;
    if (!destino) return;

    const { latitude, longitude, speed, heading, accuracy } = pos.coords;
    const atual = { lat: latitude, lng: longitude };
    const restante = haversine(atual, destino);

    if (gpsInicial === null) gpsInicial = restante;
    const percorrido = Math.max(0, gpsInicial - restante);
    const progresso = gpsInicial > 0 ? Math.min(100, (percorrido / gpsInicial) * 100) : 0;

    const rumoReal =
      heading !== null && Number.isFinite(heading)
        ? heading
        : gpsUltima
          ? bearing(gpsUltima, atual)
          : null;
    const rumo = rumoReal !== null ? rumoReal : bearing(atual, destino);
    if (gpsUltima) gpsPercorrido += haversine(gpsUltima, atual);
    gpsUltima = atual;

    if (gpsRota.geometry.length && gpsMapa) {
      if (!gpsCamadas.usuario) {
        gpsCamadas.usuario = L.marker([atual.lat, atual.lng], { icon: iconeUsuario(), zIndexOffset: 1000 }).addTo(gpsMapa);
      } else {
        gpsCamadas.usuario.setLatLng([atual.lat, atual.lng]);
      }
      const seta = gpsCamadas.usuario.getElement() && gpsCamadas.usuario.getElement().querySelector('.gps-user-arrow');
      if (seta) seta.style.transform = `rotate(${heading !== null && Number.isFinite(heading) ? normalizar(heading) : 0}deg)`;
      if (gpsSeguir) gpsMapa.setView([atual.lat, atual.lng], 16);
    }

    const bearingDestino = bearing(atual, destino);

    const velocidade = speed !== null && Number.isFinite(speed) ? Math.max(0, speed * 3.6) : null;
    const horasDecorridas = gpsInicioTempo ? (Date.now() - gpsInicioTempo) / 3600000 : 0;
    const velocidadeMedia = percorrido > 0.5 && horasDecorridas > 0.005 ? percorrido / horasDecorridas : null;
    const velocidadeBase =
      velocidade && velocidade > 5 ? velocidade : velocidadeMedia && velocidadeMedia > 5 ? velocidadeMedia : 60;
    const delta = deltaRumo(rumo, bearingDestino);

    gpsSpeed.textContent = velocidade === null ? '— km/h' : `${Math.round(velocidade)} km/h`;
    let foraDaRota = false;

    if (gpsRota.geometry.length) {
      const proj = projetarNaRota(latitude, longitude);
      gpsRota.percorrida = proj.percorrida;
      gpsRota.restante = proj.restante;
      const totalRota = gpsRota.total || proj.percorrida + proj.restante;
      const progressoRota = totalRota > 0 ? Math.min(100, (proj.percorrida / totalRota) * 100) : 0;
      const velocidadeRota =
        velocidadeBase || (gpsRota.duracao > 0 ? (gpsRota.total / gpsRota.duracao) * 3.6 : 60);

      let indice = gpsRota.cum.findIndex((inicio) => inicio > proj.percorrida);
      if (indice < 0) indice = gpsRota.steps.length ? gpsRota.steps.length - 1 : -1;
      const passo = indice >= 0 ? gpsRota.steps[indice] : null;
      const dManobra = passo ? Math.max(0, gpsRota.cum[indice] - proj.percorrida) : 0;

      gpsRemaining.textContent = `${fmtNum(proj.restante / 1000, proj.restante < 10000 ? 1 : 0)} km`;
      gpsTraveled.textContent = `${fmtNum(proj.percorrida / 1000, 1)} km`;
      gpsEta.textContent = fmtDuracao(proj.restante / 1000 / velocidadeRota);
      gpsProgressFill.style.width = `${progressoRota}%`;
      gpsProgressFill.setAttribute('aria-valuenow', String(Math.round(progressoRota)));

      if (passo) {
        let acao = 'siga em frente';
        if (passo.type === 'arrive') acao = 'você chegou ao destino';
        else if (passo.modifier === 'left' || passo.modifier === 'sharp left') acao = 'vire à esquerda';
        else if (passo.modifier === 'right' || passo.modifier === 'sharp right') acao = 'vire à direita';
        else if (passo.modifier === 'slight left') acao = 'mantenha à esquerda';
        else if (passo.modifier === 'slight right') acao = 'mantenha à direita';
        else if (passo.modifier === 'uturn') acao = 'faça o retorno';
        const via = passo.name ? ` na ${passo.name}` : '';
        gpsInstruction.textContent =
          passo.type === 'arrive' ? 'Você chegou ao destino.' : `Em ${Math.round(dManobra)} m, ${acao}${via}.`;
        gpsArrow.textContent =
          passo.type === 'arrive'
            ? '●'
            : passo.modifier === 'left' || passo.modifier === 'sharp left'
              ? '←'
              : passo.modifier === 'right' || passo.modifier === 'sharp right'
                ? '→'
                : passo.modifier === 'slight left'
                  ? '↖'
                  : passo.modifier === 'slight right'
                    ? '↗'
                    : passo.modifier === 'uturn'
                      ? '↙'
                      : '↑';
        gpsArrow.hidden = false;
        gpsArrow.style.transform = 'rotate(0deg)';
      }

      foraDaRota = proj.distanciaRota > 80;
      if (foraDaRota) {
        gpsRota.fora++;
        setGpsStatus('Fora da rota: procure a linha laranja.');
        if (gpsRota.fora >= 3) {
          gpsRota.fora = 0;
          carregarRotaGps([latitude, longitude]);
        }
      } else {
        gpsRota.fora = 0;
      }
    } else {
      gpsRemaining.textContent = `${fmtNum(restante, restante < 10 ? 1 : 0)} km`;
      gpsTraveled.textContent = `${fmtNum(gpsPercorrido, 1)} km`;
      gpsEta.textContent = fmtDuracao(restante / velocidadeBase);
      gpsProgressFill.style.width = `${progresso}%`;
      gpsProgressFill.setAttribute('aria-valuenow', String(Math.round(progresso)));
      gpsArrow.hidden = rumoReal === null;
      gpsArrow.style.transform = rumoReal !== null ? `rotate(${delta}deg)` : 'rotate(0deg)';

      if (rumoReal !== null) {
        const absoluto = Math.abs(delta);
        gpsInstruction.textContent =
          absoluto <= 12
            ? 'Siga em frente, o destino está à sua frente.'
            : absoluto > 160
              ? 'Você está de costas para o destino: procure um retorno.'
              : delta > 0
                ? 'Vire à direita para apontar ao destino.'
                : 'Vire à esquerda para apontar ao destino.';
      }
    }

    atualizarLinkMapa({ lat: latitude, lng: longitude }, destino);
    if (!foraDaRota) setGpsStatus(`Sinal ativo · precisão de ±${Math.round(accuracy)} m · destino: ${destino.curto}.`);
  }

  function handleGpsError(err) {
    const mensagem =
      err.code === 1
        ? 'Permissão de localização negada. Libere o acesso no navegador.'
        : err.code === 2
          ? 'Sinal de GPS indisponível. Tente em local aberto; o rastreio continua ativo.'
          : 'Tempo esgotado ao buscar o sinal de GPS. Aguardando nova tentativa…';

    /* TIMEOUT (3) e POSITION_UNAVAILABLE (2): o watchPosition segue tentando sozinho */
    if (err.code !== 1) {
      if (mensagem !== gpsUltimoErro) {
        gpsUltimoErro = mensagem;
        setGpsStatus(mensagem, false);
      }
      return;
    }

    if (gpsWatch !== null) {
      try {
        navigator.geolocation.clearWatch(gpsWatch);
      } catch {
        /* ignore */
      }
    }
    gpsWatch = null;
    gpsUltimoErro = null;
    liberarWakeLock();
    resetGpsBotoes();
    resetGpsLeituras();
    setGpsStatus(mensagem, true);
  }

  /* =========================================================
     Inicialização
     ========================================================= */

  carregarMarcas();
  atualizarVeiculoViagem();
  $$('[data-count-veiculos]').forEach((el) => {
    el.textContent = VEICULOS.length;
  });
  $$('[data-year]').forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
})();
