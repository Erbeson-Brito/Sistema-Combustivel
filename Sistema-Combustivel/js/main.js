/* Combustivel+ · inteligência de combustível */
(() => {
  'use strict';

  /* =========================================================
     Dados de referência (fictícios para demonstração)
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
    const h = Math.floor(horas);
    const m = Math.round((horas - h) * 60);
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

  const origemInput = $('#origem');
  const destinoInput = $('#destino');
  const listaSugestoes = $('#lista-lugares');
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
  const tankCapacity = $('#tank-capacity');
  const tankPct = $('#tank-pct');
  const tankFill = $('#tank-fill');
  const tripAbastecimentos = $('#trip-abastecimentos');
  const tripNote = $('#trip-note');
  const tripBest = $('#trip-best');
  const tripCompareList = $('#trip-compare-list');

  const gpsStart = $('#gps-start');
  const gpsStop = $('#gps-stop');
  const gpsMaps = $('#gps-maps');
  const gpsStatus = $('#gps-status');
  const gpsNeedle = $('#compass-needle');
  const gpsDest = $('#compass-dest');
  const gpsHeading = $('#gps-heading');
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
  const FIPE_API = 'https://parallelum.com.br/fipe/api/v1';
  const FIPE_TIPO = { carro: 'carros', moto: 'motos', grande: 'caminhoes' };
  const cacheFipe = new Map();
  const fipe = { ativo: false, indisponivel: false, marcas: [], modelos: [], marcaCodigo: null };
  let fipeSeq = 0;

  const normalizarNome = (texto) =>
    texto
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9 ]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

  async function fipeFetch(caminho) {
    if (cacheFipe.has(caminho)) return cacheFipe.get(caminho);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
      const resposta = await fetch(`${FIPE_API}${caminho}`, { signal: controller.signal });
      if (!resposta.ok) throw new Error('fipe');
      const dados = await resposta.json();
      cacheFipe.set(caminho, dados);
      return dados;
    } finally {
      clearTimeout(timer);
    }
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
      const marcas = await fipeFetch(`/${FIPE_TIPO[tipoAtual()]}/marcas`);
      if (seq !== fipeSeq) return;
      fipe.ativo = true;
      fipe.marcas = marcas;
      marcaSelect.innerHTML = '<option value="">Selecione…</option>';
      marcas.forEach((marca) => addOption(marcaSelect, marca.nome, marca.nome));
      marcaSelect.disabled = false;
      fipeRetry.hidden = true;
      selectStatus.textContent = `Tabela FIPE · ${marcas.length} marcas e todos os modelos do Brasil.`;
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
      if (partes[0].length > 2) chaves.push(partes[0]);

      const pesos = [300, 200, 100];
      let score = 0;

      chaves.forEach((chave, indice) => {
        if (alvoModelo.includes(chave)) score = Math.max(score, pesos[indice] + chave.length);
      });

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
    $('#manual-marca').value = dados.Marca.slice(0, 24);
    $('#manual-modelo').value = dados.Modelo.slice(0, 48);
    $('#manual-ano').value = dados.AnoModelo;

    manualStatus.textContent = `Versão FIPE (${dados.Combustivel}) encontrada. Confira marca, modelo e ano e clique em gerar a ficha — tanque e consumo são opcionais.`;
    manualStatus.dataset.state = '';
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
        ${veiculo.estimado ? '<li class="spec-full"><span>Precisão</span><strong>Estimativa pela categoria do veículo. Informe tanque e consumo reais para refinar.</strong></li>' : ''}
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
      ${estado.versaoFipe ? `<li class="spec-full"><span>Versão FIPE</span><strong>${estado.versaoFipe}${estado.valorFipe ? ` · ${estado.valorFipe}` : ''}</strong></li>` : ''}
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
      const dados = await fipeFetch(`/${FIPE_TIPO[tipoAtual()]}/marcas/${fipe.marcaCodigo}/modelos`);
      if (seq !== fipeSeq) return;
      fipe.modelos = dados.modelos;
      modeloSelect.innerHTML = '<option value="">Selecione…</option>';
      dados.modelos.forEach((m) => addOption(modeloSelect, m.codigo, m.nome));
      modeloSelect.disabled = false;
      filtroModeloInput.hidden = dados.modelos.length <= 30;
      filtroModeloInput.value = '';
      selectStatus.textContent = `${marcaSelect.value} · ${dados.modelos.length} modelos FIPE.`;
    } catch {
      if (seq !== fipeSeq) return;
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
      modeloSelect.innerHTML = '<option value="">Nenhum modelo encontrado</option>';
      modeloSelect.disabled = true;
      limparEstado();
      return;
    }

    modeloSelect.innerHTML = '<option value="">Selecione…</option>';
    filtrados.forEach((m) => addOption(modeloSelect, m.codigo, m.nome));
    modeloSelect.disabled = false;

    if (filtrados.some((m) => m.codigo === selecionado)) {
      modeloSelect.value = selecionado;
    } else {
      modeloSelect.value = '';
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
      if (!permiteGnv) gnvCheckbox.checked = false;

      atualizarFicha();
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

  /* Cadastro manual: cobre veículos fora da base */

  manualToggle.addEventListener('click', () => {
    const abrir = manualFields.hidden;
    manualFields.hidden = !abrir;
    manualToggle.setAttribute('aria-expanded', String(abrir));
  });

  function estimarDadosVeiculo(tipo, textoModelo, contextoCombustivel) {
    const contexto = normalizarNome(`${textoModelo} ${contextoCombustivel || ''}`);
    const diesel = /diesel/.test(contexto);
    const soEtanol = /alcool|etanol/.test(contexto) && !/flex/.test(contexto);
    const soGasolina = /gasolina/.test(contexto) && !/flex/.test(contexto);

    if (tipo === 'moto') return { tanque: 12, combustiveis: { gasolina: 35 } };
    if (tipo === 'grande') return { tanque: 150, combustiveis: { diesel: 6.5 } };
    if (diesel) return { tanque: 65, combustiveis: { diesel: 10.5 } };
    if (soEtanol) return { tanque: 50, combustiveis: { etanol: 8.7 } };
    if (soGasolina) return { tanque: 50, combustiveis: { gasolina: 12.5 } };
    return { tanque: 50, combustiveis: { gasolina: 12.5, etanol: 8.7 } };
  }

  $('#manual-apply').addEventListener('click', () => {
    const marca = $('#manual-marca').value.trim();
    const modelo = $('#manual-modelo').value.trim();

    if (!marca || !modelo) {
      manualStatus.textContent = 'Informe pelo menos a marca e o modelo do veículo.';
      manualStatus.dataset.state = 'error';
      return;
    }

    const estimativa = estimarDadosVeiculo(tipoAtual(), modelo, manualFields.dataset.combustivel || '');
    const tanqueInformado = Number($('#manual-tanque').value);
    const consumosInformados = {};

    ['gasolina', 'etanol', 'diesel', 'gnv'].forEach((chave) => {
      const valor = Number($(`#manual-${chave}`).value);
      if (Number.isFinite(valor) && valor > 0) consumosInformados[chave] = valor;
    });

    const temConsumoInformado = Object.keys(consumosInformados).length > 0;
    const tanque = tanqueInformado > 0 ? tanqueInformado : estimativa.tanque;
    const combustiveis = temConsumoInformado ? consumosInformados : estimativa.combustiveis;
    const estimado = !(tanqueInformado > 0) || !temConsumoInformado;

    const anoAtual = new Date().getFullYear();
    const anoInformado = Number($('#manual-ano').value);
    const ano = Number.isInteger(anoInformado) && anoInformado >= 1900 && anoInformado <= 2100 ? anoInformado : anoAtual;

    estado.veiculo = {
      tipo: tipoAtual(),
      marca,
      modelo,
      motor: 'personalizado',
      potencia: '—',
      anos: [ano, ano],
      tanque,
      combustiveis,
      manual: true,
      estimado,
    };
    estado.ano = ano;

    gnvRow.hidden = true;
    gnvCheckbox.checked = false;
    gnvCheckbox.disabled = true;
    manualStatus.textContent = estimado
      ? 'Ficha gerada com valores estimados. Ajuste tanque e consumo para maior precisão.'
      : 'Ficha pronta com os dados informados.';
    if (!estado.cidade) manualStatus.textContent += ' Escolha a cidade para calcular.';
    manualStatus.dataset.state = 'success';

    atualizarFicha();
    limparResultado();

    if (estado.cidade) formVeiculo.requestSubmit();
  });

  /* =========================================================
     Cidade, preços e temperatura
     ========================================================= */

  const nomesCidades = Object.keys(CIDADES).sort((a, b) => a.localeCompare(b, 'pt-BR'));
  nomesCidades.forEach((nome) => addOption(cidadeSelect, nome, `${nome} · ${CIDADES[nome].uf}`));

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
      const resposta = await fetch(url);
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
    if (!nome) return;
    const cidade = CIDADES[nome];
    estado.cidade = nome;
    Object.entries(precoInputs).forEach(([chave, input]) => {
      input.value = cidade.precos[chave].toFixed(2);
    });
    priceOrigin.textContent = `${nome} · referência`;
    atualizarTemperatura(nome);
    limparResultado();
  });

  temperaturaInput.addEventListener('input', () => {
    estado.temperatura = Number(temperaturaInput.value);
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
          autonomia: Math.round(kml * veiculo.tanque),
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
    combustivelViagemSelect.innerHTML = '<option value="">Calcule seu combustível primeiro</option>';
    combustivelViagemSelect.disabled = true;
    atualizarVeiculoViagem();
    atualizarViagem();
  }

  formVeiculo.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!estado.veiculo) {
      calcStatus.textContent = 'Escolha marca, modelo e ano do veículo.';
      calcStatus.dataset.state = 'error';
      return;
    }
    if (!estado.cidade) {
      calcStatus.textContent = 'Escolha a cidade para usar os preços e a temperatura locais.';
      calcStatus.dataset.state = 'error';
      return;
    }

    const temperaturaTexto = temperaturaInput.value.trim();
    const temperatura = Number(temperaturaTexto);
    if (temperaturaTexto === '' || !Number.isFinite(temperatura) || temperatura < -10 || temperatura > 50) {
      calcStatus.textContent = 'Informe uma temperatura entre -10 °C e 50 °C.';
      calcStatus.dataset.state = 'error';
      return;
    }

    const precos = {};
    Object.entries(precoInputs).forEach(([chave, input]) => {
      const valor = Number(input.value);
      if (Number.isFinite(valor) && valor > 0) precos[chave] = valor;
    });

    const opcoes = calcularOpcoes(estado.veiculo, temperatura, precos, gnvCheckbox.checked);
    if (!opcoes.length) {
      calcStatus.textContent = 'Informe o preço do combustível que o seu veículo usa.';
      calcStatus.dataset.state = 'error';
      return;
    }

    estado.temperatura = temperatura;
    estado.precos = precos;
    estado.opcoes = opcoes;
    estado.melhor = opcoes[0];
    calcStatus.textContent = '';
    calcStatus.dataset.state = '';

    renderResultado();
    atualizarCombustivelViagem();
    atualizarViagem();
  });

  function renderResultado() {
    const { melhor, opcoes, veiculo, ano, cidade, temperatura } = estado;
    const pior = opcoes[opcoes.length - 1];
    const economia = opcoes.length > 1 ? Math.round((1 - melhor.custoKm / pior.custoKm) * 100) : 0;
    const maxCusto = Math.max(...opcoes.map((o) => o.custoKm));
    const etanol = opcoes.find((o) => o.key === 'etanol');
    const gasolina = opcoes.find((o) => o.key === 'gasolina');

    const linhas = opcoes
      .map(
        (o) => `
        <div class="fuel-row ${o.key === melhor.key ? 'is-best' : ''}" style="--c:${o.cor};--w:${Math.round((o.custoKm / maxCusto) * 100)}%">
          <span class="fuel-dot"></span>
          <span class="fuel-name"><strong>${o.nome}</strong><small>${fmtBRL(o.preco)}/L · ${fmtNum(o.kmlCidade)} cidade · ${fmtNum(o.kmlEstrada)} estrada</small></span>
          <span class="fuel-cost">${fmtBRL(o.custoKm, 3)}/km</span>
          <span class="fuel-bar"><i></i></span>
        </div>`
      )
      .join('');

    const subtitulo =
      opcoes.length > 1
        ? `${economia}% mais econômico por km que ${pior.nome} em ${cidade}.`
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

    const notaGnv = !veiculo.manual && opcoes.some((o) => o.key === 'gnv')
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
        <div class="metric"><span>Autonomia</span><strong>${melhor.autonomia} km</strong></div>
      </div>

      <p class="result-note ${temperatura < 12 ? 'result-note--warn' : ''}">${notaTemp}</p>
      ${notaParidade ? `<p class="result-note">${notaParidade}</p>` : ''}
      ${notaDiesel ? `<p class="result-note">${notaDiesel}</p>` : ''}
      ${notaGnv ? `<p class="result-note">${notaGnv}</p>` : ''}

      <p class="result-base">Base: ${veiculo.manual ? `${veiculo.marca} ${veiculo.modelo} (manual${veiculo.estimado ? ', estimado' : ''})` : `${veiculo.marca} ${veiculo.modelo} · ${veiculo.motor}`} · ${ano} · ${cidade}${veiculo.manual ? '' : ` · referência ${veiculo.anos[0]}–${veiculo.anos[1]}`}.</p>
    `;

    resultEmpty.hidden = true;
    resultContent.hidden = false;
  }

  /* =========================================================
     Viagem
     ========================================================= */

  const locais = { origem: null, destino: null };
  const cacheLocais = new Map();
  let cepTimer;

  nomesCidades.forEach((nome) => {
    const option = document.createElement('option');
    option.value = nome;
    listaSugestoes.append(option);
  });

  function atualizarVeiculoViagem() {
    const { veiculo, ano } = estado;
    tripVehicle.textContent = veiculo
      ? `${veiculo.marca} ${veiculo.modelo}${veiculo.estimado ? ' (estimado)' : veiculo.manual ? ' (manual)' : ''} · ${ano} · tanque de ${veiculo.tanque} L`
      : 'Nenhum veículo selecionado ainda.';
  }

  function atualizarCombustivelViagem() {
    if (!estado.opcoes.length) {
      combustivelViagemSelect.innerHTML = '<option value="">Escolha veículo e cidade primeiro</option>';
      combustivelViagemSelect.disabled = true;
      return;
    }

    const anterior = combustivelViagemSelect.value;
    combustivelViagemSelect.innerHTML = '';
    estado.opcoes.forEach((o) =>
      addOption(combustivelViagemSelect, o.key, `${o.nome} · ${fmtBRL(o.preco)}/L${o.key === estado.melhor.key ? ' · melhor' : ''}`)
    );
    combustivelViagemSelect.disabled = false;
    combustivelViagemSelect.value = estado.opcoes.some((o) => o.key === anterior) ? anterior : estado.melhor.key;
  }

  /* Permite usar a viagem mesmo sem clicar em "Calcular" na calculadora */
  function garantirOpcoes() {
    if (estado.opcoes.length || !estado.veiculo || !estado.cidade) return;

    const precos = {};
    Object.entries(precoInputs).forEach(([chave, input]) => {
      const valor = Number(input.value);
      if (Number.isFinite(valor) && valor > 0) precos[chave] = valor;
    });

    const temperatura = Number(temperaturaInput.value);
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

  const encontrarCidade = (texto) => {
    const alvo = texto.toLowerCase();
    const achado = Object.keys(CIDADES)
      .sort((a, b) => b.length - a.length)
      .find((nome) => alvo.includes(nome.toLowerCase()));
    return achado ? { nome: achado, ...CIDADES[achado] } : null;
  };

  async function resolverCep(cep) {
    try {
      const resposta = await fetch(`https://brasilapi.com.br/api/cep/v2/${cep}`);
      if (!resposta.ok) throw new Error('cep');
      const dados = await resposta.json();
      if (dados.erro) throw new Error('cep');

      const coords = dados.location && dados.location.coordinates;
      let lat = Number(coords && coords.latitude);
      let lng = Number(coords && coords.longitude);
      let fonte = 'CEP · BrasilAPI';

      /* As coordenadas do CEP costumam ser do centro da cidade: busca a rua no OSM */
      if (dados.street) {
        const endereco = await resolverEndereco(
          [dados.street, dados.neighborhood, dados.city, dados.state].filter(Boolean).join(', ')
        );
        if (endereco) {
          lat = endereco.lat;
          lng = endereco.lng;
          fonte = 'CEP + OpenStreetMap';
        }
      }

      if ((!Number.isFinite(lat) || !Number.isFinite(lng)) && dados.city) {
        const cidade = encontrarCidade(dados.city);
        if (cidade) {
          lat = cidade.lat;
          lng = cidade.lng;
          fonte = 'CEP · centro da cidade';
        }
      }
      if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;

      const partes = [dados.street, dados.neighborhood, `${dados.city}/${dados.state}`].filter(Boolean);
      return {
        label: `${partes.join(' · ')} · CEP ${cep}`,
        curto: dados.city || dados.neighborhood || cep,
        lat,
        lng,
        fonte,
      };
    } catch {
      return null;
    }
  }

  async function resolverEndereco(texto) {
    try {
      const resposta = await fetch(`https://photon.komoot.io/api/?q=${encodeURIComponent(texto)}&limit=1`);
      if (!resposta.ok) throw new Error('endereco');
      const dados = await resposta.json();
      const feature = dados.features && dados.features[0];
      if (!feature) return null;

      const [lng, lat] = feature.geometry.coordinates;
      const p = feature.properties || {};
      const rua = p.street ? `${p.street}${p.housenumber ? ', ' + p.housenumber : ''}` : p.name;
      const partes = [...new Set([rua, p.district, p.city, p.state].filter(Boolean))];

      return {
        label: partes.join(' · '),
        curto: p.city || p.name || texto,
        lat,
        lng,
        fonte: 'OpenStreetMap',
      };
    } catch {
      return null;
    }
  }

  async function resolverLocal(texto) {
    const limpo = texto.trim();
    if (!limpo) return null;
    if (cacheLocais.has(limpo)) return cacheLocais.get(limpo);

    let resultado = null;
    const digitos = limpo.replace(/\D/g, '');
    const cidadeExata = Object.keys(CIDADES).find((nome) => nome.toLowerCase() === limpo.toLowerCase());

    if (/^\d{5}-?\d{3}$/.test(limpo)) {
      resultado = await resolverCep(digitos);
    } else if (cidadeExata) {
      const cidade = CIDADES[cidadeExata];
      resultado = {
        label: `${cidadeExata} · ${cidade.uf}`,
        curto: cidadeExata,
        lat: cidade.lat,
        lng: cidade.lng,
        fonte: 'cidade da base',
      };
    } else {
      resultado = await resolverEndereco(limpo);
      if (!resultado) {
        const cidade = encontrarCidade(limpo);
        if (cidade) {
          resultado = {
            label: `${limpo} · aprox. ${cidade.nome}/${cidade.uf}`,
            curto: cidade.nome,
            lat: cidade.lat,
            lng: cidade.lng,
            fonte: 'aproximado pela cidade',
          };
        }
      }
    }

    if (resultado) cacheLocais.set(limpo, resultado);
    return resultado;
  }

  async function atualizarLocal(campo) {
    const input = campo === 'origem' ? origemInput : destinoInput;
    const texto = input.value.trim();

    if (!texto) {
      locais[campo] = null;
      localStatus.textContent = 'Digite cidade, bairro, rua ou CEP (ex.: 01001-000).';
      localStatus.className = 'hint location-status';
      atualizarViagem();
      return;
    }

    localStatus.textContent = `Buscando ${campo}…`;
    localStatus.className = 'hint location-status';
    const resultado = await resolverLocal(texto);
    if (input.value.trim() !== texto) return;

    locais[campo] = resultado ? { ...resultado, query: texto } : null;

    if (resultado) {
      localStatus.textContent = `${campo === 'origem' ? 'Origem' : 'Destino'}: ${resultado.label} · ${resultado.fonte}`;
      localStatus.className = 'hint location-status is-ok';
    } else {
      localStatus.textContent = `Não encontrei "${texto}". Inclua a cidade ou tente um CEP.`;
      localStatus.className = 'hint location-status is-error';
    }

    atualizarViagem();
  }

  function atualizarLinkMapa(origem = locais.origem, destino = locais.destino) {
    gpsMaps.href = origem && destino
      ? `https://www.google.com/maps/dir/?api=1&origin=${origem.lat},${origem.lng}&destination=${destino.lat},${destino.lng}&travelmode=driving`
      : '#';
  }

  const cacheRotas = new Map();
  const rotasEmAndamento = new Set();
  let rotaSeq = 0;

  async function buscarRota(origem, destino, chave) {
    if (cacheRotas.has(chave) || rotasEmAndamento.has(chave)) return;
    rotasEmAndamento.add(chave);
    const seq = ++rotaSeq;

    try {
      const url = `https://router.project-osrm.org/route/v1/driving/${origem.lng},${origem.lat};${destino.lng},${destino.lat}?overview=false`;
      const resposta = await fetch(url);
      if (!resposta.ok) throw new Error('rota');
      const dados = await resposta.json();
      const rota = dados.routes && dados.routes[0];
      if (!rota) throw new Error('rota');

      cacheRotas.set(chave, { distancia: rota.distance / 1000, duracao: rota.duration / 60 });
      if (seq === rotaSeq) atualizarViagem();
    } catch {
      cacheRotas.set(chave, null);
    } finally {
      rotasEmAndamento.delete(chave);
    }
  }

  function atualizarViagem() {
    atualizarLinkMapa();
    garantirOpcoes();

    const veiculo = estado.veiculo;
    const opcao = estado.opcoes.find((o) => o.key === combustivelViagemSelect.value);
    const origem = locais.origem;
    const destino = locais.destino;

    if (!origem || !destino || !veiculo || !opcao) {
      tripEmpty.hidden = false;
      tripContent.hidden = true;
      return;
    }

    const idaVolta = idaVoltaCheckbox.checked;
    const distReta = haversine(origem, destino);
    const chaveRota = `${origem.lat.toFixed(5)},${origem.lng.toFixed(5)};${destino.lat.toFixed(5)},${destino.lng.toFixed(5)}`;
    const rota = cacheRotas.get(chaveRota) || null;
    if (!cacheRotas.has(chaveRota)) buscarRota(origem, destino, chaveRota);

    const distanciaBase = rota ? rota.distancia : distReta * 1.3;
    const distancia = Math.round(distanciaBase * (idaVolta ? 2 : 1));
    const kmlEstrada = opcao.kmlEstrada;
    const litros = distancia / kmlEstrada;
    const margem = Number(margemSelect.value) || 0;
    const litrosRecomendados = litros * (1 + margem);
    const custo = litrosRecomendados * opcao.preco;
    const pctTanque = Math.min(100, Math.round((litrosRecomendados / veiculo.tanque) * 100));
    const abastecimentos =
      litrosRecomendados <= veiculo.tanque
        ? '1 abastecimento cobre a viagem'
        : `${Math.ceil(litrosRecomendados / (veiculo.tanque * 0.85))} abastecimentos no caminho`;

    const ranking = estado.opcoes
      .map((o) => {
        const litrosOpcao = (distancia / o.kmlEstrada) * (1 + margem);
        return { ...o, litrosOpcao, custoOpcao: litrosOpcao * o.preco };
      })
      .sort((a, b) => a.custoOpcao - b.custoOpcao);

    tripBest.textContent = `melhor: ${ranking[0].nome}`;
    tripCompareList.innerHTML = ranking
      .map(
        (o, indice) => `
        <li class="trip-fuel-row${indice === 0 ? ' is-best' : ''}" style="--c:${o.cor}">
          <span class="fuel-dot"></span>
          <span class="trip-fuel-name"><strong>${o.nome}</strong><small>${fmtNum(o.litrosOpcao)} L</small></span>
          <span class="trip-fuel-cost">${fmtBRL(o.custoOpcao)}</span>
        </li>`
      )
      .join('');

    tripOrigem.textContent = origem.curto;
    tripOrigem.title = origem.label;
    tripDestino.textContent = destino.curto;
    tripDestino.title = destino.label;
    tripDist.textContent = `${distancia.toLocaleString('pt-BR')} km`;
    tripLitros.textContent = `${fmtNum(litrosRecomendados)} L`;
    tripCusto.textContent = fmtBRL(custo);
    tankCapacity.textContent = `${veiculo.tanque} L`;
    tankPct.textContent = `${pctTanque}%`;
    tankFill.style.width = `${pctTanque}%`;
    tripAbastecimentos.textContent = `${abastecimentos} · ${fmtNum(litrosRecomendados)} L com margem de ${Math.round(margem * 100)}% (${fmtNum(litros)} L sem margem)`;
    const fonteRota = rota
      ? `Rota real por estrada (OSRM)${rota.duracao ? ` · ~${fmtDuracao((rota.duracao * (idaVolta ? 2 : 1)) / 60)}` : ''}`
      : `Estimativa: ${Math.round(distReta)} km em linha reta × 1,3`;

    tripNote.textContent =
      distancia === 0
        ? 'Origem e destino são iguais: escolha outro endereço para calcular a viagem.'
        : `${fonteRota}${idaVolta ? ' · ida e volta' : ''} · ${fmtNum(kmlEstrada)} km/l na estrada com ${opcao.nome}.`;

    tripEmpty.hidden = true;
    tripContent.hidden = false;
  }

  [combustivelViagemSelect, margemSelect, idaVoltaCheckbox].forEach((el) =>
    el.addEventListener('change', atualizarViagem)
  );

  [origemInput, destinoInput].forEach((input) => {
    const campo = input === origemInput ? 'origem' : 'destino';

    input.addEventListener('change', () => atualizarLocal(campo));
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        atualizarLocal(campo);
      }
    });
    input.addEventListener('input', () => {
      clearTimeout(cepTimer);
      if (/^\d{5}-?\d{3}$/.test(input.value.trim())) cepTimer = setTimeout(() => atualizarLocal(campo), 600);
    });
  });

  swapBtn.addEventListener('click', () => {
    const valor = origemInput.value;
    origemInput.value = destinoInput.value;
    destinoInput.value = valor;
    const local = locais.origem;
    locais.origem = locais.destino;
    locais.destino = local;
    atualizarViagem();
  });

  /* =========================================================
     GPS
     ========================================================= */

  let gpsWatch = null;
  let gpsInicial = null;
  let gpsUltima = null;

  function setGpsStatus(mensagem, erro = false) {
    gpsStatus.textContent = mensagem;
    gpsStatus.classList.toggle('is-error', erro);
  }

  function resetGpsBotoes() {
    gpsStart.hidden = false;
    gpsStop.hidden = true;
  }

  function pararGps(mensagem = 'GPS parado.') {
    if (gpsWatch !== null) navigator.geolocation.clearWatch(gpsWatch);
    gpsWatch = null;
    resetGpsBotoes();
    setGpsStatus(mensagem);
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
    gpsStart.hidden = true;
    gpsStop.hidden = false;
    setGpsStatus('Ativando GPS… aguardando sinal.');

    gpsWatch = navigator.geolocation.watchPosition(handleGps, handleGpsError, {
      enableHighAccuracy: true,
      maximumAge: 5000,
      timeout: 20000,
    });
  });

  gpsStop.addEventListener('click', () => pararGps());

  function handleGps(pos) {
    const destino = locais.destino;
    if (!destino) return;

    const { latitude, longitude, speed, heading, accuracy } = pos.coords;
    const atual = { lat: latitude, lng: longitude };
    const restante = haversine(atual, destino) * 1.3;

    if (gpsInicial === null) gpsInicial = restante;
    const percorrido = Math.max(0, gpsInicial - restante);
    const progresso = gpsInicial > 0 ? Math.min(100, (percorrido / gpsInicial) * 100) : 0;

    const rumo =
      heading !== null && Number.isFinite(heading)
        ? heading
        : gpsUltima
          ? bearing(gpsUltima, atual)
          : bearing(atual, destino);
    gpsUltima = atual;

    const bearingDestino = bearing(atual, destino);
    gpsNeedle.setAttribute('transform', `rotate(${normalizar(rumo)} 100 100)`);
    gpsDest.setAttribute('transform', `rotate(${normalizar(bearingDestino)} 100 100)`);

    const velocidade = speed !== null && Number.isFinite(speed) ? Math.max(0, speed * 3.6) : null;
    const velocidadeBase = velocidade && velocidade > 5 ? velocidade : 60;
    const delta = deltaRumo(rumo, bearingDestino);

    gpsSpeed.textContent = velocidade === null ? '— km/h' : `${Math.round(velocidade)} km/h`;
    gpsRemaining.textContent = `${fmtNum(restante, 0)} km`;
    gpsTraveled.textContent = `${fmtNum(percorrido, 1)} km`;
    gpsEta.textContent = fmtDuracao(restante / velocidadeBase);
    gpsProgressFill.style.width = `${progresso}%`;
    gpsHeading.textContent = `Rumo: ${pontoCardeal(rumo)}`;
    gpsArrow.style.transform = `rotate(${delta}deg)`;

    const absoluto = Math.abs(delta);
    gpsInstruction.textContent =
      absoluto <= 12
        ? 'Siga em frente, o destino está à sua frente.'
        : absoluto > 160
          ? 'Você está de costas para o destino: procure um retorno.'
          : delta > 0
            ? 'Vire à direita para apontar ao destino.'
            : 'Vire à esquerda para apontar ao destino.';

    gpsMaps.href = `https://www.google.com/maps/dir/?api=1&origin=${latitude},${longitude}&destination=${destino.lat},${destino.lng}&travelmode=driving`;
    setGpsStatus(`Sinal ativo · precisão de ±${Math.round(accuracy)} m · destino: ${destino.curto}.`);
  }

  function handleGpsError(err) {
    const mensagem =
      err.code === 1
        ? 'Permissão de localização negada. Libere o acesso no navegador.'
        : err.code === 2
          ? 'Sinal de GPS indisponível. Tente em local aberto.'
          : 'Tempo esgotado ao buscar o sinal de GPS.';

    if (gpsWatch !== null) navigator.geolocation.clearWatch(gpsWatch);
    gpsWatch = null;
    resetGpsBotoes();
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
