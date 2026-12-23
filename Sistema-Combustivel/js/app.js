
"use strict";
/* ============ Dados ANP reais: semana de 13 a 19/12/2026 (seed do IndexedDB) ============ */
const PBE_SEED = [{"marca": "Exemplo", "modelo": "Compacto 1.0 flex", "ano": 2024, "gasolina": 12.8, "etanol": 8.9}, {"marca": "Exemplo", "modelo": "Hatch 1.6 flex", "ano": 2024, "gasolina": 11.8, "etanol": 8.2}, {"marca": "Exemplo", "modelo": "Sedã médio 2.0 flex", "ano": 2023, "gasolina": 10.9, "etanol": 7.5}, {"marca": "Exemplo", "modelo": "SUV compacto 1.3 turbo flex", "ano": 2024, "gasolina": 11.2, "etanol": 8.0}, {"marca": "Exemplo", "modelo": "SUV médio 2.0 flex", "ano": 2023, "gasolina": 10.1, "etanol": 7.1}, {"marca": "Exemplo", "modelo": "Picape compacta 1.3 flex", "ano": 2024, "gasolina": 11.4, "etanol": 7.9}, {"marca": "Exemplo", "modelo": "Picape média 2.0 flex", "ano": 2023, "gasolina": 9.6, "etanol": 6.6}, {"marca": "Exemplo", "modelo": "Utilitário 1.4 flex", "ano": 2022, "gasolina": 11.1, "etanol": 7.8}];
const PRECOS_SEED = [{"cidade": "ABAETETUBA", "uf": "PA", "produto": "diesel", "media": 7.63, "min": 7.63, "max": 7.63, "n": 1, "data": "14/12/2026"}, {"cidade": "ABAETETUBA", "uf": "PA", "produto": "diesel_s10", "media": 7.16, "min": 6.65, "max": 7.79, "n": 6, "data": "14/12/2026"}, {"cidade": "ABAETETUBA", "uf": "PA", "produto": "gasolina", "media": 6.87, "min": 6.49, "max": 7.19, "n": 6, "data": "14/12/2026"}, {"cidade": "ACAILANDIA", "uf": "MA", "produto": "diesel", "media": 6.47, "min": 6.25, "max": 6.99, "n": 9, "data": "18/12/2026"}, {"cidade": "ACAILANDIA", "uf": "MA", "produto": "diesel_s10", "media": 6.51, "min": 6.35, "max": 6.99, "n": 9, "data": "18/12/2026"}, {"cidade": "ACAILANDIA", "uf": "MA", "produto": "etanol", "media": 5.1, "min": 4.79, "max": 5.49, "n": 7, "data": "18/12/2026"}, {"cidade": "ACAILANDIA", "uf": "MA", "produto": "gasolina", "media": 6.38, "min": 5.89, "max": 6.79, "n": 10, "data": "18/12/2026"}, {"cidade": "ADAMANTINA", "uf": "SP", "produto": "diesel", "media": 6.71, "min": 6.49, "max": 7.29, "n": 4, "data": "15/12/2026"}, {"cidade": "ADAMANTINA", "uf": "SP", "produto": "diesel_s10", "media": 6.89, "min": 6.69, "max": 7.29, "n": 7, "data": "15/12/2026"}, {"cidade": "ADAMANTINA", "uf": "SP", "produto": "etanol", "media": 3.81, "min": 3.66, "max": 4.39, "n": 8, "data": "15/12/2026"}, {"cidade": "ADAMANTINA", "uf": "SP", "produto": "gasolina", "media": 6.21, "min": 5.88, "max": 6.69, "n": 8, "data": "15/12/2026"}, {"cidade": "AGUAS LINDAS DE GOIAS", "uf": "GO", "produto": "diesel", "media": 7.03, "min": 6.95, "max": 7.29, "n": 5, "data": "14/12/2026"}, {"cidade": "AGUAS LINDAS DE GOIAS", "uf": "GO", "produto": "diesel_s10", "media": 7.15, "min": 6.95, "max": 7.59, "n": 7, "data": "14/12/2026"}, {"cidade": "AGUAS LINDAS DE GOIAS", "uf": "GO", "produto": "etanol", "media": 4.02, "min": 3.89, "max": 4.59, "n": 7, "data": "14/12/2026"}, {"cidade": "AGUAS LINDAS DE GOIAS", "uf": "GO", "produto": "gasolina", "media": 5.98, "min": 5.79, "max": 6.49, "n": 8, "data": "14/12/2026"}, {"cidade": "ALAGOINHAS", "uf": "BA", "produto": "diesel", "media": 6.33, "min": 6.14, "max": 6.85, "n": 6, "data": "15/12/2026"}, {"cidade": "ALAGOINHAS", "uf": "BA", "produto": "diesel_s10", "media": 6.44, "min": 6.19, "max": 6.95, "n": 7, "data": "15/12/2026"}, {"cidade": "ALAGOINHAS", "uf": "BA", "produto": "etanol", "media": 4.51, "min": 4.35, "max": 4.79, "n": 7, "data": "15/12/2026"}, {"cidade": "ALAGOINHAS", "uf": "BA", "produto": "gasolina", "media": 6.18, "min": 6.09, "max": 6.3, "n": 8, "data": "15/12/2026"}, {"cidade": "ALEGRETE", "uf": "RS", "produto": "diesel", "media": 7.06, "min": 6.89, "max": 7.29, "n": 3, "data": "17/12/2026"}, {"cidade": "ALEGRETE", "uf": "RS", "produto": "diesel_s10", "media": 7.19, "min": 7.19, "max": 7.19, "n": 1, "data": "17/12/2026"}, {"cidade": "ALEGRETE", "uf": "RS", "produto": "etanol", "media": 5.14, "min": 5.14, "max": 5.14, "n": 1, "data": "17/12/2026"}, {"cidade": "ALEGRETE", "uf": "RS", "produto": "gasolina", "media": 6.59, "min": 6.49, "max": 6.89, "n": 4, "data": "17/12/2026"}, {"cidade": "ALFENAS", "uf": "MG", "produto": "diesel", "media": 7.07, "min": 6.94, "max": 7.19, "n": 2, "data": "15/12/2026"}, {"cidade": "ALFENAS", "uf": "MG", "produto": "diesel_s10", "media": 7.38, "min": 6.79, "max": 7.79, "n": 7, "data": "17/12/2026"}, {"cidade": "ALFENAS", "uf": "MG", "produto": "etanol", "media": 4.4, "min": 4.15, "max": 4.69, "n": 9, "data": "17/12/2026"}, {"cidade": "ALFENAS", "uf": "MG", "produto": "gasolina", "media": 6.44, "min": 6.25, "max": 6.69, "n": 9, "data": "17/12/2026"}, {"cidade": "ALTA FLORESTA", "uf": "MT", "produto": "diesel", "media": 7.57, "min": 7.5, "max": 7.65, "n": 6, "data": "17/12/2026"}, {"cidade": "ALTA FLORESTA", "uf": "MT", "produto": "diesel_s10", "media": 7.77, "min": 7.7, "max": 7.85, "n": 3, "data": "17/12/2026"}, {"cidade": "ALTA FLORESTA", "uf": "MT", "produto": "etanol", "media": 4.21, "min": 4.12, "max": 4.32, "n": 8, "data": "17/12/2026"}, {"cidade": "ALTA FLORESTA", "uf": "MT", "produto": "gasolina", "media": 6.71, "min": 6.43, "max": 7.07, "n": 8, "data": "17/12/2026"}, {"cidade": "ALTAMIRA", "uf": "PA", "produto": "diesel", "media": 7.86, "min": 7.52, "max": 8.33, "n": 9, "data": "16/12/2026"}, {"cidade": "ALTAMIRA", "uf": "PA", "produto": "diesel_s10", "media": 8.11, "min": 7.52, "max": 8.53, "n": 10, "data": "16/12/2026"}, {"cidade": "ALTAMIRA", "uf": "PA", "produto": "etanol", "media": 5.71, "min": 5.68, "max": 5.82, "n": 5, "data": "16/12/2026"}, {"cidade": "ALTAMIRA", "uf": "PA", "produto": "gasolina", "media": 7.26, "min": 6.79, "max": 7.42, "n": 10, "data": "16/12/2026"}, {"cidade": "ALVORADA", "uf": "RS", "produto": "diesel", "media": 6.79, "min": 6.59, "max": 6.99, "n": 4, "data": "15/12/2026"}, {"cidade": "ALVORADA", "uf": "RS", "produto": "diesel_s10", "media": 6.92, "min": 6.89, "max": 6.99, "n": 3, "data": "15/12/2026"}, {"cidade": "ALVORADA", "uf": "RS", "produto": "etanol", "media": 4.76, "min": 4.59, "max": 4.99, "n": 3, "data": "15/12/2026"}, {"cidade": "ALVORADA", "uf": "RS", "produto": "gasolina", "media": 6.22, "min": 6.09, "max": 6.39, "n": 6, "data": "15/12/2026"}, {"cidade": "ANANINDEUA", "uf": "PA", "produto": "diesel_s10", "media": 6.83, "min": 6.39, "max": 7.59, "n": 6, "data": "15/12/2026"}, {"cidade": "ANANINDEUA", "uf": "PA", "produto": "etanol", "media": 4.47, "min": 4.24, "max": 5.25, "n": 7, "data": "15/12/2026"}, {"cidade": "ANANINDEUA", "uf": "PA", "produto": "gasolina", "media": 5.79, "min": 5.59, "max": 5.95, "n": 11, "data": "15/12/2026"}, {"cidade": "ANAPOLIS", "uf": "GO", "produto": "diesel", "media": 6.34, "min": 6.07, "max": 6.69, "n": 9, "data": "17/12/2026"}, {"cidade": "ANAPOLIS", "uf": "GO", "produto": "diesel_s10", "media": 6.55, "min": 6.07, "max": 7.0, "n": 12, "data": "17/12/2026"}, {"cidade": "ANAPOLIS", "uf": "GO", "produto": "etanol", "media": 4.67, "min": 4.59, "max": 4.69, "n": 15, "data": "17/12/2026"}, {"cidade": "ANAPOLIS", "uf": "GO", "produto": "gasolina", "media": 6.67, "min": 6.49, "max": 6.69, "n": 16, "data": "17/12/2026"}, {"cidade": "ANGRA DOS REIS", "uf": "RJ", "produto": "diesel", "media": 7.43, "min": 7.29, "max": 7.49, "n": 4, "data": "16/12/2026"}, {"cidade": "ANGRA DOS REIS", "uf": "RJ", "produto": "diesel_s10", "media": 7.85, "min": 7.79, "max": 7.89, "n": 4, "data": "16/12/2026"}, {"cidade": "ANGRA DOS REIS", "uf": "RJ", "produto": "etanol", "media": 5.7, "min": 5.59, "max": 5.79, "n": 5, "data": "16/12/2026"}, {"cidade": "ANGRA DOS REIS", "uf": "RJ", "produto": "gasolina", "media": 7.18, "min": 6.93, "max": 7.59, "n": 8, "data": "16/12/2026"}, {"cidade": "APARECIDA DE GOIANIA", "uf": "GO", "produto": "diesel", "media": 6.41, "min": 5.75, "max": 7.95, "n": 12, "data": "16/12/2026"}, {"cidade": "APARECIDA DE GOIANIA", "uf": "GO", "produto": "diesel_s10", "media": 6.5, "min": 5.79, "max": 7.99, "n": 17, "data": "16/12/2026"}, {"cidade": "APARECIDA DE GOIANIA", "uf": "GO", "produto": "etanol", "media": 4.56, "min": 3.99, "max": 4.94, "n": 19, "data": "16/12/2026"}, {"cidade": "APARECIDA DE GOIANIA", "uf": "GO", "produto": "gasolina", "media": 6.56, "min": 5.99, "max": 6.84, "n": 19, "data": "16/12/2026"}, {"cidade": "APUCARANA", "uf": "PR", "produto": "diesel", "media": 6.94, "min": 6.89, "max": 6.99, "n": 2, "data": "17/12/2026"}, {"cidade": "APUCARANA", "uf": "PR", "produto": "diesel_s10", "media": 7.44, "min": 7.09, "max": 7.79, "n": 2, "data": "17/12/2026"}, {"cidade": "APUCARANA", "uf": "PR", "produto": "etanol", "media": 4.28, "min": 4.27, "max": 4.29, "n": 2, "data": "17/12/2026"}, {"cidade": "APUCARANA", "uf": "PR", "produto": "gasolina", "media": 6.53, "min": 6.52, "max": 6.54, "n": 2, "data": "17/12/2026"}, {"cidade": "ARACAJU", "uf": "SE", "produto": "diesel_s10", "media": 7.08, "min": 6.77, "max": 7.39, "n": 2, "data": "16/12/2026"}, {"cidade": "ARACAJU", "uf": "SE", "produto": "etanol", "media": 5.12, "min": 5.1, "max": 5.15, "n": 9, "data": "16/12/2026"}, {"cidade": "ARACAJU", "uf": "SE", "produto": "gasolina", "media": 6.84, "min": 6.82, "max": 6.89, "n": 16, "data": "16/12/2026"}, {"cidade": "ARACATUBA", "uf": "SP", "produto": "diesel", "media": 6.46, "min": 6.29, "max": 6.79, "n": 3, "data": "15/12/2026"}, {"cidade": "ARACATUBA", "uf": "SP", "produto": "diesel_s10", "media": 6.75, "min": 6.39, "max": 7.39, "n": 8, "data": "15/12/2026"}, {"cidade": "ARACATUBA", "uf": "SP", "produto": "etanol", "media": 3.91, "min": 3.77, "max": 4.09, "n": 14, "data": "15/12/2026"}, {"cidade": "ARACATUBA", "uf": "SP", "produto": "gasolina", "media": 6.22, "min": 5.69, "max": 6.59, "n": 13, "data": "15/12/2026"}, {"cidade": "ARACRUZ", "uf": "ES", "produto": "diesel", "media": 6.99, "min": 6.99, "max": 6.99, "n": 2, "data": "18/12/2026"}, {"cidade": "ARACRUZ", "uf": "ES", "produto": "diesel_s10", "media": 7.09, "min": 7.09, "max": 7.09, "n": 2, "data": "18/12/2026"}, {"cidade": "ARACRUZ", "uf": "ES", "produto": "etanol", "media": 5.19, "min": 5.19, "max": 5.19, "n": 1, "data": "18/12/2026"}, {"cidade": "ARACRUZ", "uf": "ES", "produto": "gasolina", "media": 6.67, "min": 6.64, "max": 6.69, "n": 2, "data": "18/12/2026"}, {"cidade": "ARAGUAINA", "uf": "TO", "produto": "diesel", "media": 6.69, "min": 6.39, "max": 6.99, "n": 7, "data": "17/12/2026"}, {"cidade": "ARAGUAINA", "uf": "TO", "produto": "diesel_s10", "media": 6.77, "min": 6.49, "max": 6.99, "n": 10, "data": "17/12/2026"}, {"cidade": "ARAGUAINA", "uf": "TO", "produto": "etanol", "media": 4.91, "min": 4.57, "max": 5.34, "n": 9, "data": "17/12/2026"}, {"cidade": "ARAGUAINA", "uf": "TO", "produto": "gasolina", "media": 6.25, "min": 5.85, "max": 6.69, "n": 11, "data": "17/12/2026"}, {"cidade": "ARAGUARI", "uf": "MG", "produto": "diesel", "media": 6.43, "min": 6.24, "max": 6.89, "n": 7, "data": "18/12/2026"}, {"cidade": "ARAGUARI", "uf": "MG", "produto": "diesel_s10", "media": 6.56, "min": 6.34, "max": 6.89, "n": 7, "data": "18/12/2026"}, {"cidade": "ARAGUARI", "uf": "MG", "produto": "etanol", "media": 4.22, "min": 4.09, "max": 4.59, "n": 10, "data": "18/12/2026"}, {"cidade": "ARAGUARI", "uf": "MG", "produto": "gasolina", "media": 6.14, "min": 5.75, "max": 6.99, "n": 7, "data": "18/12/2026"}, {"cidade": "ARAPIRACA", "uf": "AL", "produto": "diesel", "media": 7.39, "min": 7.39, "max": 7.39, "n": 1, "data": "15/12/2026"}, {"cidade": "ARAPIRACA", "uf": "AL", "produto": "diesel_s10", "media": 7.33, "min": 7.07, "max": 7.69, "n": 6, "data": "15/12/2026"}, {"cidade": "ARAPIRACA", "uf": "AL", "produto": "etanol", "media": 4.9, "min": 4.69, "max": 5.39, "n": 11, "data": "15/12/2026"}, {"cidade": "ARAPIRACA", "uf": "AL", "produto": "gasolina", "media": 6.38, "min": 6.22, "max": 6.99, "n": 15, "data": "15/12/2026"}, {"cidade": "ARAPONGAS", "uf": "PR", "produto": "diesel", "media": 6.43, "min": 6.19, "max": 6.89, "n": 6, "data": "17/12/2026"}, {"cidade": "ARAPONGAS", "uf": "PR", "produto": "diesel_s10", "media": 7.31, "min": 6.49, "max": 7.89, "n": 6, "data": "17/12/2026"}, {"cidade": "ARAPONGAS", "uf": "PR", "produto": "etanol", "media": 4.3, "min": 4.19, "max": 4.39, "n": 9, "data": "17/12/2026"}, {"cidade": "ARAPONGAS", "uf": "PR", "produto": "gasolina", "media": 6.34, "min": 6.21, "max": 6.39, "n": 9, "data": "17/12/2026"}, {"cidade": "ARARANGUA", "uf": "SC", "produto": "diesel", "media": 6.89, "min": 6.89, "max": 6.89, "n": 2, "data": "14/12/2026"}, {"cidade": "ARARANGUA", "uf": "SC", "produto": "diesel_s10", "media": 6.96, "min": 6.89, "max": 6.99, "n": 4, "data": "16/12/2026"}, {"cidade": "ARARANGUA", "uf": "SC", "produto": "etanol", "media": 5.06, "min": 4.99, "max": 5.19, "n": 3, "data": "16/12/2026"}, {"cidade": "ARARANGUA", "uf": "SC", "produto": "gasolina", "media": 6.4, "min": 6.25, "max": 6.69, "n": 8, "data": "16/12/2026"}, {"cidade": "ARARAQUARA", "uf": "SP", "produto": "diesel", "media": 6.97, "min": 6.37, "max": 7.79, "n": 9, "data": "14/12/2026"}, {"cidade": "ARARAQUARA", "uf": "SP", "produto": "diesel_s10", "media": 7.13, "min": 6.39, "max": 7.79, "n": 15, "data": "15/12/2026"}, {"cidade": "ARARAQUARA", "uf": "SP", "produto": "etanol", "media": 4.17, "min": 3.74, "max": 4.49, "n": 17, "data": "15/12/2026"}, {"cidade": "ARARAQUARA", "uf": "SP", "produto": "gasolina", "media": 6.25, "min": 5.39, "max": 6.79, "n": 17, "data": "15/12/2026"}, {"cidade": "ARARAS", "uf": "SP", "produto": "diesel", "media": 7.05, "min": 6.89, "max": 7.33, "n": 7, "data": "14/12/2026"}, {"cidade": "ARARAS", "uf": "SP", "produto": "diesel_s10", "media": 7.26, "min": 6.99, "max": 7.53, "n": 7, "data": "14/12/2026"}, {"cidade": "ARARAS", "uf": "SP", "produto": "etanol", "media": 4.02, "min": 3.67, "max": 4.37, "n": 9, "data": "14/12/2026"}, {"cidade": "ARARAS", "uf": "SP", "produto": "gasolina", "media": 6.32, "min": 5.89, "max": 6.79, "n": 11, "data": "14/12/2026"}, {"cidade": "ARARIPINA", "uf": "PE", "produto": "diesel_s10", "media": 6.66, "min": 6.29, "max": 7.69, "n": 9, "data": "15/12/2026"}, {"cidade": "ARARIPINA", "uf": "PE", "produto": "etanol", "media": 4.99, "min": 4.99, "max": 4.99, "n": 4, "data": "15/12/2026"}, {"cidade": "ARARIPINA", "uf": "PE", "produto": "gasolina", "media": 6.98, "min": 6.89, "max": 6.99, "n": 10, "data": "15/12/2026"}, {"cidade": "ARARUAMA", "uf": "RJ", "produto": "diesel", "media": 6.91, "min": 6.87, "max": 6.99, "n": 3, "data": "15/12/2026"}, {"cidade": "ARARUAMA", "uf": "RJ", "produto": "diesel_s10", "media": 7.4, "min": 7.19, "max": 7.59, "n": 7, "data": "15/12/2026"}, {"cidade": "ARARUAMA", "uf": "RJ", "produto": "etanol", "media": 5.05, "min": 4.99, "max": 5.29, "n": 7, "data": "15/12/2026"}, {"cidade": "ARARUAMA", "uf": "RJ", "produto": "gasolina", "media": 6.92, "min": 6.59, "max": 6.99, "n": 7, "data": "15/12/2026"}, {"cidade": "ARAXA", "uf": "MG", "produto": "diesel", "media": 6.48, "min": 6.39, "max": 6.59, "n": 8, "data": "15/12/2026"}, {"cidade": "ARAXA", "uf": "MG", "produto": "diesel_s10", "media": 6.69, "min": 6.58, "max": 6.89, "n": 7, "data": "15/12/2026"}, {"cidade": "ARAXA", "uf": "MG", "produto": "etanol", "media": 4.5, "min": 4.19, "max": 5.12, "n": 10, "data": "15/12/2026"}, {"cidade": "ARAXA", "uf": "MG", "produto": "gasolina", "media": 6.25, "min": 5.95, "max": 6.71, "n": 10, "data": "15/12/2026"}, {"cidade": "ARCOVERDE", "uf": "PE", "produto": "diesel", "media": 6.68, "min": 6.68, "max": 6.68, "n": 1, "data": "15/12/2026"}, {"cidade": "ARCOVERDE", "uf": "PE", "produto": "diesel_s10", "media": 6.84, "min": 6.59, "max": 7.69, "n": 8, "data": "17/12/2026"}, {"cidade": "ARCOVERDE", "uf": "PE", "produto": "etanol", "media": 5.11, "min": 4.79, "max": 6.09, "n": 7, "data": "17/12/2026"}, {"cidade": "ARCOVERDE", "uf": "PE", "produto": "gasolina", "media": 6.41, "min": 6.25, "max": 7.29, "n": 8, "data": "17/12/2026"}, {"cidade": "ARIQUEMES", "uf": "RO", "produto": "diesel", "media": 7.33, "min": 6.71, "max": 7.88, "n": 8, "data": "15/12/2026"}, {"cidade": "ARIQUEMES", "uf": "RO", "produto": "diesel_s10", "media": 7.48, "min": 6.79, "max": 7.94, "n": 7, "data": "15/12/2026"}, {"cidade": "ARIQUEMES", "uf": "RO", "produto": "etanol", "media": 5.27, "min": 5.25, "max": 5.29, "n": 3, "data": "15/12/2026"}, {"cidade": "ARIQUEMES", "uf": "RO", "produto": "gasolina", "media": 7.34, "min": 7.15, "max": 7.38, "n": 9, "data": "15/12/2026"}, {"cidade": "ASSIS", "uf": "SP", "produto": "diesel", "media": 7.39, "min": 7.39, "max": 7.39, "n": 1, "data": "15/12/2026"}, {"cidade": "ASSIS", "uf": "SP", "produto": "diesel_s10", "media": 7.55, "min": 6.24, "max": 8.09, "n": 9, "data": "15/12/2026"}, {"cidade": "ASSIS", "uf": "SP", "produto": "etanol", "media": 4.43, "min": 3.77, "max": 4.89, "n": 10, "data": "15/12/2026"}, {"cidade": "ASSIS", "uf": "SP", "produto": "gasolina", "media": 6.52, "min": 5.44, "max": 6.99, "n": 10, "data": "15/12/2026"}, {"cidade": "ATIBAIA", "uf": "SP", "produto": "diesel", "media": 6.98, "min": 6.39, "max": 7.49, "n": 7, "data": "15/12/2026"}, {"cidade": "ATIBAIA", "uf": "SP", "produto": "diesel_s10", "media": 7.58, "min": 6.69, "max": 7.99, "n": 12, "data": "15/12/2026"}, {"cidade": "ATIBAIA", "uf": "SP", "produto": "etanol", "media": 4.76, "min": 4.08, "max": 5.19, "n": 14, "data": "15/12/2026"}, {"cidade": "ATIBAIA", "uf": "SP", "produto": "gasolina", "media": 6.9, "min": 6.18, "max": 7.49, "n": 14, "data": "15/12/2026"}, {"cidade": "AVARE", "uf": "SP", "produto": "diesel", "media": 7.45, "min": 6.89, "max": 8.39, "n": 4, "data": "17/12/2026"}, {"cidade": "AVARE", "uf": "SP", "produto": "diesel_s10", "media": 7.33, "min": 6.49, "max": 8.59, "n": 7, "data": "17/12/2026"}, {"cidade": "AVARE", "uf": "SP", "produto": "etanol", "media": 4.19, "min": 3.77, "max": 4.49, "n": 8, "data": "17/12/2026"}, {"cidade": "AVARE", "uf": "SP", "produto": "gasolina", "media": 6.24, "min": 5.49, "max": 6.69, "n": 8, "data": "17/12/2026"}, {"cidade": "BACABAL", "uf": "MA", "produto": "diesel", "media": 6.71, "min": 6.65, "max": 6.79, "n": 3, "data": "16/12/2026"}, {"cidade": "BACABAL", "uf": "MA", "produto": "diesel_s10", "media": 6.82, "min": 6.65, "max": 7.15, "n": 8, "data": "16/12/2026"}, {"cidade": "BACABAL", "uf": "MA", "produto": "etanol", "media": 4.72, "min": 4.72, "max": 4.72, "n": 1, "data": "16/12/2026"}, {"cidade": "BACABAL", "uf": "MA", "produto": "gasolina", "media": 6.1, "min": 6.08, "max": 6.11, "n": 8, "data": "16/12/2026"}, {"cidade": "BAGE", "uf": "RS", "produto": "diesel", "media": 7.64, "min": 7.56, "max": 7.67, "n": 4, "data": "16/12/2026"}, {"cidade": "BAGE", "uf": "RS", "produto": "diesel_s10", "media": 7.78, "min": 7.69, "max": 7.89, "n": 5, "data": "16/12/2026"}, {"cidade": "BAGE", "uf": "RS", "produto": "etanol", "media": 5.29, "min": 5.29, "max": 5.29, "n": 5, "data": "16/12/2026"}, {"cidade": "BAGE", "uf": "RS", "produto": "gasolina", "media": 7.07, "min": 6.86, "max": 7.43, "n": 9, "data": "16/12/2026"}, {"cidade": "BALSAS", "uf": "MA", "produto": "diesel", "media": 7.25, "min": 6.79, "max": 7.89, "n": 8, "data": "17/12/2026"}, {"cidade": "BALSAS", "uf": "MA", "produto": "diesel_s10", "media": 7.31, "min": 6.89, "max": 7.99, "n": 9, "data": "17/12/2026"}, {"cidade": "BALSAS", "uf": "MA", "produto": "etanol", "media": 5.32, "min": 4.99, "max": 5.69, "n": 7, "data": "17/12/2026"}, {"cidade": "BALSAS", "uf": "MA", "produto": "gasolina", "media": 6.9, "min": 6.84, "max": 7.05, "n": 9, "data": "17/12/2026"}, {"cidade": "BARBACENA", "uf": "MG", "produto": "etanol", "media": 4.19, "min": 4.19, "max": 4.19, "n": 3, "data": "15/12/2026"}, {"cidade": "BARBACENA", "uf": "MG", "produto": "gasolina", "media": 6.59, "min": 6.59, "max": 6.59, "n": 4, "data": "15/12/2026"}, {"cidade": "BARRA DO CORDA", "uf": "MA", "produto": "diesel", "media": 6.83, "min": 6.44, "max": 7.1, "n": 7, "data": "17/12/2026"}, {"cidade": "BARRA DO CORDA", "uf": "MA", "produto": "diesel_s10", "media": 6.96, "min": 6.44, "max": 7.59, "n": 9, "data": "17/12/2026"}, {"cidade": "BARRA DO CORDA", "uf": "MA", "produto": "etanol", "media": 5.49, "min": 5.4, "max": 5.58, "n": 2, "data": "15/12/2026"}, {"cidade": "BARRA DO CORDA", "uf": "MA", "produto": "gasolina", "media": 6.21, "min": 6.09, "max": 6.49, "n": 9, "data": "17/12/2026"}, {"cidade": "BARRA DO PIRAI", "uf": "RJ", "produto": "diesel", "media": 7.63, "min": 7.59, "max": 7.65, "n": 4, "data": "18/12/2026"}, {"cidade": "BARRA DO PIRAI", "uf": "RJ", "produto": "diesel_s10", "media": 7.45, "min": 6.99, "max": 7.69, "n": 6, "data": "18/12/2026"}, {"cidade": "BARRA DO PIRAI", "uf": "RJ", "produto": "etanol", "media": 5.15, "min": 4.89, "max": 5.29, "n": 6, "data": "18/12/2026"}, {"cidade": "BARRA DO PIRAI", "uf": "RJ", "produto": "gasolina", "media": 6.91, "min": 6.69, "max": 6.99, "n": 8, "data": "18/12/2026"}, {"cidade": "BARRA MANSA", "uf": "RJ", "produto": "diesel", "media": 7.05, "min": 6.89, "max": 7.19, "n": 5, "data": "14/12/2026"}, {"cidade": "BARRA MANSA", "uf": "RJ", "produto": "diesel_s10", "media": 7.24, "min": 6.99, "max": 7.48, "n": 7, "data": "14/12/2026"}, {"cidade": "BARRA MANSA", "uf": "RJ", "produto": "etanol", "media": 4.96, "min": 4.79, "max": 5.19, "n": 10, "data": "14/12/2026"}, {"cidade": "BARRA MANSA", "uf": "RJ", "produto": "gasolina", "media": 6.63, "min": 6.49, "max": 6.9, "n": 10, "data": "14/12/2026"}, {"cidade": "BARREIRAS", "uf": "BA", "produto": "diesel", "media": 7.17, "min": 6.79, "max": 7.79, "n": 8, "data": "17/12/2026"}, {"cidade": "BARREIRAS", "uf": "BA", "produto": "diesel_s10", "media": 7.23, "min": 6.89, "max": 7.99, "n": 9, "data": "17/12/2026"}, {"cidade": "BARREIRAS", "uf": "BA", "produto": "etanol", "media": 4.49, "min": 4.39, "max": 4.59, "n": 6, "data": "17/12/2026"}, {"cidade": "BARREIRAS", "uf": "BA", "produto": "gasolina", "media": 6.61, "min": 6.49, "max": 6.79, "n": 8, "data": "17/12/2026"}, {"cidade": "BARRETOS", "uf": "SP", "produto": "diesel", "media": 6.99, "min": 6.49, "max": 7.89, "n": 3, "data": "14/12/2026"}, {"cidade": "BARRETOS", "uf": "SP", "produto": "diesel_s10", "media": 7.12, "min": 6.69, "max": 7.99, "n": 9, "data": "14/12/2026"}, {"cidade": "BARRETOS", "uf": "SP", "produto": "etanol", "media": 4.14, "min": 3.69, "max": 4.49, "n": 9, "data": "14/12/2026"}, {"cidade": "BARRETOS", "uf": "SP", "produto": "gasolina", "media": 6.56, "min": 6.19, "max": 7.09, "n": 10, "data": "14/12/2026"}, {"cidade": "BARUERI", "uf": "SP", "produto": "diesel", "media": 6.66, "min": 6.39, "max": 7.09, "n": 3, "data": "14/12/2026"}, {"cidade": "BARUERI", "uf": "SP", "produto": "diesel_s10", "media": 7.13, "min": 6.59, "max": 7.59, "n": 11, "data": "16/12/2026"}, {"cidade": "BARUERI", "uf": "SP", "produto": "etanol", "media": 4.35, "min": 3.99, "max": 5.99, "n": 14, "data": "16/12/2026"}, {"cidade": "BARUERI", "uf": "SP", "produto": "gasolina", "media": 6.38, "min": 5.99, "max": 7.79, "n": 14, "data": "16/12/2026"}, {"cidade": "BAURU", "uf": "SP", "produto": "diesel", "media": 6.55, "min": 6.43, "max": 6.69, "n": 4, "data": "14/12/2026"}, {"cidade": "BAURU", "uf": "SP", "produto": "diesel_s10", "media": 6.87, "min": 6.69, "max": 7.19, "n": 4, "data": "14/12/2026"}, {"cidade": "BAURU", "uf": "SP", "produto": "etanol", "media": 4.05, "min": 3.71, "max": 4.19, "n": 17, "data": "14/12/2026"}, {"cidade": "BAURU", "uf": "SP", "produto": "gasolina", "media": 6.25, "min": 5.51, "max": 6.49, "n": 17, "data": "14/12/2026"}, {"cidade": "BAYEUX", "uf": "PB", "produto": "diesel_s10", "media": 7.0, "min": 6.99, "max": 7.09, "n": 8, "data": "14/12/2026"}, {"cidade": "BAYEUX", "uf": "PB", "produto": "etanol", "media": 4.3, "min": 4.24, "max": 4.49, "n": 7, "data": "14/12/2026"}, {"cidade": "BAYEUX", "uf": "PB", "produto": "gasolina", "media": 6.19, "min": 6.17, "max": 6.29, "n": 8, "data": "14/12/2026"}, {"cidade": "BEBEDOURO", "uf": "SP", "produto": "diesel", "media": 6.81, "min": 6.59, "max": 6.99, "n": 4, "data": "15/12/2026"}, {"cidade": "BEBEDOURO", "uf": "SP", "produto": "diesel_s10", "media": 6.8, "min": 6.79, "max": 6.85, "n": 4, "data": "15/12/2026"}, {"cidade": "BEBEDOURO", "uf": "SP", "produto": "etanol", "media": 4.09, "min": 3.94, "max": 4.19, "n": 6, "data": "15/12/2026"}, {"cidade": "BEBEDOURO", "uf": "SP", "produto": "gasolina", "media": 6.27, "min": 6.08, "max": 6.49, "n": 7, "data": "15/12/2026"}, {"cidade": "BELEM", "uf": "PA", "produto": "diesel_s10", "media": 7.0, "min": 6.71, "max": 7.39, "n": 4, "data": "14/12/2026"}, {"cidade": "BELEM", "uf": "PA", "produto": "etanol", "media": 4.49, "min": 4.13, "max": 4.99, "n": 9, "data": "14/12/2026"}, {"cidade": "BELEM", "uf": "PA", "produto": "gasolina", "media": 6.27, "min": 5.57, "max": 6.59, "n": 19, "data": "14/12/2026"}, {"cidade": "BELFORD ROXO", "uf": "RJ", "produto": "diesel", "media": 6.88, "min": 6.88, "max": 6.89, "n": 2, "data": "14/12/2026"}, {"cidade": "BELFORD ROXO", "uf": "RJ", "produto": "diesel_s10", "media": 6.88, "min": 6.69, "max": 6.99, "n": 6, "data": "14/12/2026"}, {"cidade": "BELFORD ROXO", "uf": "RJ", "produto": "etanol", "media": 4.79, "min": 4.55, "max": 4.99, "n": 8, "data": "14/12/2026"}, {"cidade": "BELFORD ROXO", "uf": "RJ", "produto": "gasolina", "media": 6.39, "min": 6.29, "max": 6.49, "n": 8, "data": "14/12/2026"}, {"cidade": "BELO HORIZONTE", "uf": "MG", "produto": "diesel", "media": 6.55, "min": 6.28, "max": 6.99, "n": 5, "data": "15/12/2026"}, {"cidade": "BELO HORIZONTE", "uf": "MG", "produto": "diesel_s10", "media": 6.87, "min": 6.58, "max": 7.49, "n": 19, "data": "15/12/2026"}, {"cidade": "BELO HORIZONTE", "uf": "MG", "produto": "etanol", "media": 4.49, "min": 4.15, "max": 4.89, "n": 39, "data": "15/12/2026"}, {"cidade": "BELO HORIZONTE", "uf": "MG", "produto": "gasolina", "media": 6.49, "min": 6.15, "max": 6.99, "n": 41, "data": "15/12/2026"}, {"cidade": "BENTO GONCALVES", "uf": "RS", "produto": "diesel", "media": 6.79, "min": 6.59, "max": 7.12, "n": 7, "data": "14/12/2026"}, {"cidade": "BENTO GONCALVES", "uf": "RS", "produto": "diesel_s10", "media": 6.92, "min": 6.79, "max": 7.12, "n": 8, "data": "14/12/2026"}, {"cidade": "BENTO GONCALVES", "uf": "RS", "produto": "etanol", "media": 4.77, "min": 4.29, "max": 4.99, "n": 5, "data": "14/12/2026"}, {"cidade": "BENTO GONCALVES", "uf": "RS", "produto": "gasolina", "media": 6.25, "min": 6.09, "max": 6.29, "n": 10, "data": "14/12/2026"}, {"cidade": "BETIM", "uf": "MG", "produto": "diesel", "media": 6.37, "min": 6.25, "max": 6.49, "n": 2, "data": "17/12/2026"}, {"cidade": "BETIM", "uf": "MG", "produto": "diesel_s10", "media": 6.67, "min": 6.55, "max": 6.79, "n": 2, "data": "17/12/2026"}, {"cidade": "BETIM", "uf": "MG", "produto": "etanol", "media": 4.41, "min": 4.19, "max": 4.59, "n": 10, "data": "17/12/2026"}, {"cidade": "BETIM", "uf": "MG", "produto": "gasolina", "media": 6.27, "min": 5.95, "max": 6.49, "n": 10, "data": "17/12/2026"}, {"cidade": "BIRIGUI", "uf": "SP", "produto": "diesel", "media": 6.59, "min": 6.29, "max": 7.09, "n": 6, "data": "18/12/2026"}, {"cidade": "BIRIGUI", "uf": "SP", "produto": "diesel_s10", "media": 6.56, "min": 6.39, "max": 6.79, "n": 4, "data": "18/12/2026"}, {"cidade": "BIRIGUI", "uf": "SP", "produto": "etanol", "media": 4.07, "min": 3.89, "max": 4.39, "n": 10, "data": "18/12/2026"}, {"cidade": "BIRIGUI", "uf": "SP", "produto": "gasolina", "media": 6.55, "min": 5.99, "max": 6.99, "n": 10, "data": "18/12/2026"}, {"cidade": "BLUMENAU", "uf": "SC", "produto": "diesel", "media": 6.59, "min": 6.55, "max": 6.64, "n": 2, "data": "14/12/2026"}, {"cidade": "BLUMENAU", "uf": "SC", "produto": "diesel_s10", "media": 7.1, "min": 6.81, "max": 7.49, "n": 6, "data": "14/12/2026"}, {"cidade": "BLUMENAU", "uf": "SC", "produto": "etanol", "media": 4.54, "min": 4.17, "max": 4.69, "n": 9, "data": "14/12/2026"}, {"cidade": "BLUMENAU", "uf": "SC", "produto": "gasolina", "media": 6.29, "min": 5.79, "max": 6.49, "n": 16, "data": "14/12/2026"}, {"cidade": "BOA VISTA", "uf": "RR", "produto": "diesel", "media": 7.38, "min": 7.26, "max": 7.55, "n": 13, "data": "15/12/2026"}, {"cidade": "BOA VISTA", "uf": "RR", "produto": "diesel_s10", "media": 7.54, "min": 7.38, "max": 7.65, "n": 11, "data": "15/12/2026"}, {"cidade": "BOA VISTA", "uf": "RR", "produto": "etanol", "media": 5.38, "min": 5.37, "max": 5.4, "n": 8, "data": "15/12/2026"}, {"cidade": "BOA VISTA", "uf": "RR", "produto": "gasolina", "media": 7.57, "min": 7.57, "max": 7.57, "n": 15, "data": "15/12/2026"}, {"cidade": "BOTUCATU", "uf": "SP", "produto": "diesel", "media": 6.65, "min": 6.49, "max": 6.79, "n": 3, "data": "16/12/2026"}, {"cidade": "BOTUCATU", "uf": "SP", "produto": "diesel_s10", "media": 7.04, "min": 6.59, "max": 7.85, "n": 9, "data": "16/12/2026"}, {"cidade": "BOTUCATU", "uf": "SP", "produto": "etanol", "media": 4.12, "min": 3.88, "max": 4.49, "n": 9, "data": "16/12/2026"}, {"cidade": "BOTUCATU", "uf": "SP", "produto": "gasolina", "media": 6.12, "min": 5.59, "max": 6.77, "n": 10, "data": "16/12/2026"}, {"cidade": "BRAGANCA PAULISTA", "uf": "SP", "produto": "diesel", "media": 7.14, "min": 6.69, "max": 7.88, "n": 4, "data": "16/12/2026"}, {"cidade": "BRAGANCA PAULISTA", "uf": "SP", "produto": "diesel_s10", "media": 7.53, "min": 6.97, "max": 7.99, "n": 7, "data": "16/12/2026"}, {"cidade": "BRAGANCA PAULISTA", "uf": "SP", "produto": "etanol", "media": 4.32, "min": 3.97, "max": 4.79, "n": 10, "data": "16/12/2026"}, {"cidade": "BRAGANCA PAULISTA", "uf": "SP", "produto": "gasolina", "media": 6.36, "min": 6.09, "max": 6.59, "n": 10, "data": "16/12/2026"}, {"cidade": "BRASILIA", "uf": "DF", "produto": "diesel", "media": 7.07, "min": 6.59, "max": 7.48, "n": 16, "data": "15/12/2026"}, {"cidade": "BRASILIA", "uf": "DF", "produto": "diesel_s10", "media": 7.2, "min": 6.84, "max": 7.59, "n": 22, "data": "16/12/2026"}, {"cidade": "BRASILIA", "uf": "DF", "produto": "etanol", "media": 4.47, "min": 4.25, "max": 4.79, "n": 30, "data": "16/12/2026"}, {"cidade": "BRASILIA", "uf": "DF", "produto": "gasolina", "media": 6.51, "min": 6.18, "max": 6.69, "n": 50, "data": "16/12/2026"}, {"cidade": "BRUMADO", "uf": "BA", "produto": "diesel", "media": 7.03, "min": 6.6, "max": 8.89, "n": 11, "data": "16/12/2026"}, {"cidade": "BRUMADO", "uf": "BA", "produto": "diesel_s10", "media": 7.06, "min": 6.65, "max": 8.99, "n": 13, "data": "16/12/2026"}, {"cidade": "BRUMADO", "uf": "BA", "produto": "etanol", "media": 4.62, "min": 4.49, "max": 4.89, "n": 14, "data": "16/12/2026"}, {"cidade": "BRUMADO", "uf": "BA", "produto": "gasolina", "media": 6.57, "min": 6.49, "max": 6.99, "n": 14, "data": "16/12/2026"}, {"cidade": "BRUSQUE", "uf": "SC", "produto": "diesel", "media": 6.98, "min": 6.97, "max": 6.98, "n": 3, "data": "14/12/2026"}, {"cidade": "BRUSQUE", "uf": "SC", "produto": "diesel_s10", "media": 7.49, "min": 7.12, "max": 7.79, "n": 6, "data": "16/12/2026"}, {"cidade": "BRUSQUE", "uf": "SC", "produto": "etanol", "media": 4.69, "min": 4.39, "max": 4.89, "n": 7, "data": "16/12/2026"}, {"cidade": "BRUSQUE", "uf": "SC", "produto": "gasolina", "media": 6.34, "min": 6.27, "max": 6.39, "n": 10, "data": "16/12/2026"}, {"cidade": "CABEDELO", "uf": "PB", "produto": "diesel", "media": 7.22, "min": 6.99, "max": 7.39, "n": 3, "data": "15/12/2026"}, {"cidade": "CABEDELO", "uf": "PB", "produto": "diesel_s10", "media": 7.26, "min": 6.92, "max": 7.48, "n": 3, "data": "15/12/2026"}, {"cidade": "CABEDELO", "uf": "PB", "produto": "etanol", "media": 4.62, "min": 4.39, "max": 5.13, "n": 7, "data": "15/12/2026"}, {"cidade": "CABEDELO", "uf": "PB", "produto": "gasolina", "media": 6.29, "min": 6.18, "max": 6.47, "n": 8, "data": "15/12/2026"}, {"cidade": "CABO DE SANTO AGOSTINHO", "uf": "PE", "produto": "diesel_s10", "media": 6.67, "min": 6.57, "max": 6.99, "n": 7, "data": "15/12/2026"}, {"cidade": "CABO DE SANTO AGOSTINHO", "uf": "PE", "produto": "etanol", "media": 4.95, "min": 4.93, "max": 4.95, "n": 5, "data": "15/12/2026"}, {"cidade": "CABO DE SANTO AGOSTINHO", "uf": "PE", "produto": "gasolina", "media": 6.74, "min": 6.67, "max": 6.78, "n": 7, "data": "15/12/2026"}, {"cidade": "CABO FRIO", "uf": "RJ", "produto": "diesel", "media": 7.36, "min": 7.19, "max": 7.59, "n": 3, "data": "14/12/2026"}, {"cidade": "CABO FRIO", "uf": "RJ", "produto": "diesel_s10", "media": 7.29, "min": 7.08, "max": 7.49, "n": 3, "data": "14/12/2026"}, {"cidade": "CABO FRIO", "uf": "RJ", "produto": "etanol", "media": 5.08, "min": 4.87, "max": 5.37, "n": 8, "data": "14/12/2026"}, {"cidade": "CABO FRIO", "uf": "RJ", "produto": "gasolina", "media": 6.86, "min": 6.78, "max": 6.97, "n": 8, "data": "14/12/2026"}, {"cidade": "CACADOR", "uf": "SC", "produto": "diesel", "media": 6.87, "min": 6.58, "max": 6.99, "n": 5, "data": "15/12/2026"}, {"cidade": "CACADOR", "uf": "SC", "produto": "diesel_s10", "media": 7.34, "min": 7.09, "max": 7.79, "n": 8, "data": "15/12/2026"}, {"cidade": "CACADOR", "uf": "SC", "produto": "etanol", "media": 4.92, "min": 4.79, "max": 5.19, "n": 6, "data": "15/12/2026"}, {"cidade": "CACADOR", "uf": "SC", "produto": "gasolina", "media": 6.64, "min": 6.59, "max": 6.99, "n": 8, "data": "15/12/2026"}, {"cidade": "CACAPAVA", "uf": "SP", "produto": "diesel", "media": 6.5, "min": 6.14, "max": 6.79, "n": 4, "data": "17/12/2026"}, {"cidade": "CACAPAVA", "uf": "SP", "produto": "diesel_s10", "media": 7.1, "min": 6.49, "max": 8.19, "n": 7, "data": "17/12/2026"}, {"cidade": "CACAPAVA", "uf": "SP", "produto": "etanol", "media": 4.43, "min": 3.99, "max": 4.99, "n": 7, "data": "17/12/2026"}, {"cidade": "CACAPAVA", "uf": "SP", "produto": "gasolina", "media": 6.44, "min": 6.07, "max": 6.99, "n": 8, "data": "17/12/2026"}, {"cidade": "CACERES", "uf": "MT", "produto": "diesel", "media": 6.72, "min": 6.59, "max": 6.97, "n": 5, "data": "16/12/2026"}, {"cidade": "CACERES", "uf": "MT", "produto": "diesel_s10", "media": 6.83, "min": 6.59, "max": 6.99, "n": 8, "data": "16/12/2026"}, {"cidade": "CACERES", "uf": "MT", "produto": "etanol", "media": 4.35, "min": 4.35, "max": 4.35, "n": 8, "data": "16/12/2026"}, {"cidade": "CACERES", "uf": "MT", "produto": "gasolina", "media": 6.64, "min": 6.63, "max": 6.67, "n": 8, "data": "16/12/2026"}, {"cidade": "CACHOEIRA DO SUL", "uf": "RS", "produto": "diesel", "media": 6.62, "min": 6.39, "max": 6.79, "n": 6, "data": "16/12/2026"}, {"cidade": "CACHOEIRA DO SUL", "uf": "RS", "produto": "diesel_s10", "media": 6.82, "min": 6.69, "max": 6.99, "n": 5, "data": "16/12/2026"}, {"cidade": "CACHOEIRA DO SUL", "uf": "RS", "produto": "etanol", "media": 4.76, "min": 4.75, "max": 4.77, "n": 2, "data": "16/12/2026"}, {"cidade": "CACHOEIRA DO SUL", "uf": "RS", "produto": "gasolina", "media": 5.95, "min": 5.85, "max": 5.99, "n": 8, "data": "16/12/2026"}, {"cidade": "CACHOEIRINHA", "uf": "RS", "produto": "diesel", "media": 6.72, "min": 6.59, "max": 6.89, "n": 3, "data": "17/12/2026"}, {"cidade": "CACHOEIRINHA", "uf": "RS", "produto": "diesel_s10", "media": 6.82, "min": 6.79, "max": 6.89, "n": 3, "data": "17/12/2026"}, {"cidade": "CACHOEIRINHA", "uf": "RS", "produto": "etanol", "media": 4.59, "min": 4.49, "max": 4.69, "n": 2, "data": "17/12/2026"}, {"cidade": "CACHOEIRINHA", "uf": "RS", "produto": "gasolina", "media": 6.42, "min": 6.19, "max": 6.49, "n": 5, "data": "17/12/2026"}, {"cidade": "CACOAL", "uf": "RO", "produto": "diesel", "media": 7.13, "min": 6.74, "max": 7.49, "n": 4, "data": "16/12/2026"}, {"cidade": "CACOAL", "uf": "RO", "produto": "diesel_s10", "media": 7.47, "min": 6.81, "max": 7.99, "n": 6, "data": "16/12/2026"}, {"cidade": "CACOAL", "uf": "RO", "produto": "etanol", "media": 5.08, "min": 4.97, "max": 5.39, "n": 7, "data": "16/12/2026"}, {"cidade": "CACOAL", "uf": "RO", "produto": "gasolina", "media": 7.35, "min": 7.11, "max": 7.4, "n": 8, "data": "16/12/2026"}, {"cidade": "CAETITE", "uf": "BA", "produto": "diesel", "media": 7.19, "min": 7.18, "max": 7.19, "n": 6, "data": "16/12/2026"}, {"cidade": "CAETITE", "uf": "BA", "produto": "diesel_s10", "media": 7.29, "min": 7.28, "max": 7.29, "n": 5, "data": "16/12/2026"}, {"cidade": "CAETITE", "uf": "BA", "produto": "etanol", "media": 4.89, "min": 4.88, "max": 4.89, "n": 7, "data": "16/12/2026"}, {"cidade": "CAETITE", "uf": "BA", "produto": "gasolina", "media": 6.89, "min": 6.88, "max": 6.92, "n": 8, "data": "16/12/2026"}, {"cidade": "CAICO", "uf": "RN", "produto": "diesel", "media": 7.54, "min": 7.39, "max": 7.79, "n": 6, "data": "17/12/2026"}, {"cidade": "CAICO", "uf": "RN", "produto": "diesel_s10", "media": 7.59, "min": 7.39, "max": 7.99, "n": 8, "data": "17/12/2026"}, {"cidade": "CAICO", "uf": "RN", "produto": "etanol", "media": 6.03, "min": 5.95, "max": 6.25, "n": 6, "data": "17/12/2026"}, {"cidade": "CAICO", "uf": "RN", "produto": "gasolina", "media": 6.55, "min": 6.29, "max": 6.79, "n": 8, "data": "17/12/2026"}, {"cidade": "CALDAS NOVAS", "uf": "GO", "produto": "diesel", "media": 6.88, "min": 6.44, "max": 6.99, "n": 6, "data": "16/12/2026"}, {"cidade": "CALDAS NOVAS", "uf": "GO", "produto": "diesel_s10", "media": 6.87, "min": 6.55, "max": 6.99, "n": 5, "data": "16/12/2026"}, {"cidade": "CALDAS NOVAS", "uf": "GO", "produto": "etanol", "media": 4.39, "min": 4.29, "max": 4.49, "n": 9, "data": "16/12/2026"}, {"cidade": "CALDAS NOVAS", "uf": "GO", "produto": "gasolina", "media": 6.53, "min": 6.19, "max": 6.79, "n": 10, "data": "16/12/2026"}, {"cidade": "CAMBE", "uf": "PR", "produto": "diesel", "media": 6.97, "min": 6.79, "max": 7.29, "n": 6, "data": "17/12/2026"}, {"cidade": "CAMBE", "uf": "PR", "produto": "diesel_s10", "media": 7.46, "min": 6.99, "max": 7.89, "n": 3, "data": "17/12/2026"}, {"cidade": "CAMBE", "uf": "PR", "produto": "etanol", "media": 4.29, "min": 3.99, "max": 4.39, "n": 8, "data": "17/12/2026"}, {"cidade": "CAMBE", "uf": "PR", "produto": "gasolina", "media": 6.53, "min": 5.89, "max": 6.79, "n": 8, "data": "17/12/2026"}, {"cidade": "CAMPINA GRANDE", "uf": "PB", "produto": "diesel", "media": 6.99, "min": 6.79, "max": 7.39, "n": 12, "data": "16/12/2026"}, {"cidade": "CAMPINA GRANDE", "uf": "PB", "produto": "diesel_s10", "media": 7.16, "min": 6.79, "max": 7.59, "n": 15, "data": "16/12/2026"}, {"cidade": "CAMPINA GRANDE", "uf": "PB", "produto": "etanol", "media": 4.67, "min": 4.25, "max": 4.79, "n": 16, "data": "16/12/2026"}, {"cidade": "CAMPINA GRANDE", "uf": "PB", "produto": "gasolina", "media": 6.29, "min": 6.04, "max": 6.39, "n": 16, "data": "16/12/2026"}, {"cidade": "CAMPINAS", "uf": "SP", "produto": "diesel", "media": 7.03, "min": 6.59, "max": 7.99, "n": 8, "data": "16/12/2026"}, {"cidade": "CAMPINAS", "uf": "SP", "produto": "diesel_s10", "media": 7.27, "min": 6.27, "max": 8.39, "n": 19, "data": "18/12/2026"}, {"cidade": "CAMPINAS", "uf": "SP", "produto": "etanol", "media": 4.3, "min": 3.95, "max": 4.79, "n": 25, "data": "18/12/2026"}, {"cidade": "CAMPINAS", "uf": "SP", "produto": "gasolina", "media": 6.41, "min": 5.67, "max": 6.99, "n": 24, "data": "18/12/2026"}, {"cidade": "CAMPO BELO", "uf": "MG", "produto": "diesel", "media": 7.19, "min": 6.89, "max": 7.49, "n": 2, "data": "16/12/2026"}, {"cidade": "CAMPO BELO", "uf": "MG", "produto": "diesel_s10", "media": 7.16, "min": 6.89, "max": 7.69, "n": 3, "data": "16/12/2026"}, {"cidade": "CAMPO BELO", "uf": "MG", "produto": "etanol", "media": 4.48, "min": 4.39, "max": 4.49, "n": 7, "data": "16/12/2026"}, {"cidade": "CAMPO BELO", "uf": "MG", "produto": "gasolina", "media": 6.19, "min": 6.09, "max": 6.87, "n": 8, "data": "16/12/2026"}, {"cidade": "CAMPO GRANDE", "uf": "MS", "produto": "diesel", "media": 6.66, "min": 6.48, "max": 6.89, "n": 11, "data": "16/12/2026"}, {"cidade": "CAMPO GRANDE", "uf": "MS", "produto": "diesel_s10", "media": 7.18, "min": 6.5, "max": 7.59, "n": 16, "data": "16/12/2026"}, {"cidade": "CAMPO GRANDE", "uf": "MS", "produto": "etanol", "media": 4.1, "min": 3.94, "max": 4.25, "n": 18, "data": "16/12/2026"}, {"cidade": "CAMPO GRANDE", "uf": "MS", "produto": "gasolina", "media": 6.27, "min": 6.05, "max": 6.49, "n": 23, "data": "16/12/2026"}, {"cidade": "CAMPO MOURAO", "uf": "PR", "produto": "diesel", "media": 6.46, "min": 6.29, "max": 6.59, "n": 3, "data": "17/12/2026"}, {"cidade": "CAMPO MOURAO", "uf": "PR", "produto": "diesel_s10", "media": 6.97, "min": 6.64, "max": 7.19, "n": 4, "data": "17/12/2026"}, {"cidade": "CAMPO MOURAO", "uf": "PR", "produto": "etanol", "media": 4.06, "min": 3.94, "max": 4.19, "n": 6, "data": "17/12/2026"}, {"cidade": "CAMPO MOURAO", "uf": "PR", "produto": "gasolina", "media": 6.02, "min": 5.87, "max": 6.29, "n": 6, "data": "17/12/2026"}, {"cidade": "CAMPOS DOS GOYTACAZES", "uf": "RJ", "produto": "diesel", "media": 6.39, "min": 6.19, "max": 6.69, "n": 3, "data": "17/12/2026"}, {"cidade": "CAMPOS DOS GOYTACAZES", "uf": "RJ", "produto": "diesel_s10", "media": 6.74, "min": 6.69, "max": 6.79, "n": 2, "data": "17/12/2026"}, {"cidade": "CAMPOS DOS GOYTACAZES", "uf": "RJ", "produto": "etanol", "media": 4.88, "min": 4.69, "max": 5.05, "n": 3, "data": "17/12/2026"}, {"cidade": "CAMPOS DOS GOYTACAZES", "uf": "RJ", "produto": "gasolina", "media": 6.47, "min": 6.19, "max": 6.74, "n": 3, "data": "17/12/2026"}, {"cidade": "CANOAS", "uf": "RS", "produto": "diesel", "media": 6.76, "min": 6.39, "max": 6.99, "n": 5, "data": "16/12/2026"}, {"cidade": "CANOAS", "uf": "RS", "produto": "diesel_s10", "media": 7.08, "min": 6.69, "max": 7.96, "n": 5, "data": "16/12/2026"}, {"cidade": "CANOAS", "uf": "RS", "produto": "etanol", "media": 4.66, "min": 4.29, "max": 4.99, "n": 8, "data": "16/12/2026"}, {"cidade": "CANOAS", "uf": "RS", "produto": "gasolina", "media": 6.23, "min": 5.99, "max": 6.39, "n": 15, "data": "16/12/2026"}, {"cidade": "CARAGUATATUBA", "uf": "SP", "produto": "diesel", "media": 7.25, "min": 6.99, "max": 7.39, "n": 5, "data": "17/12/2026"}, {"cidade": "CARAGUATATUBA", "uf": "SP", "produto": "diesel_s10", "media": 7.55, "min": 7.09, "max": 7.79, "n": 5, "data": "17/12/2026"}, {"cidade": "CARAGUATATUBA", "uf": "SP", "produto": "etanol", "media": 4.62, "min": 4.37, "max": 4.69, "n": 9, "data": "17/12/2026"}, {"cidade": "CARAGUATATUBA", "uf": "SP", "produto": "gasolina", "media": 6.85, "min": 6.39, "max": 6.99, "n": 9, "data": "17/12/2026"}, {"cidade": "CARAPICUIBA", "uf": "SP", "produto": "diesel_s10", "media": 7.1, "min": 6.68, "max": 7.59, "n": 8, "data": "14/12/2026"}, {"cidade": "CARAPICUIBA", "uf": "SP", "produto": "etanol", "media": 4.23, "min": 3.88, "max": 4.99, "n": 10, "data": "14/12/2026"}, {"cidade": "CARAPICUIBA", "uf": "SP", "produto": "gasolina", "media": 6.25, "min": 5.79, "max": 6.99, "n": 10, "data": "14/12/2026"}, {"cidade": "CARATINGA", "uf": "MG", "produto": "diesel", "media": 6.69, "min": 6.59, "max": 6.79, "n": 3, "data": "15/12/2026"}, {"cidade": "CARATINGA", "uf": "MG", "produto": "diesel_s10", "media": 7.02, "min": 6.89, "max": 7.19, "n": 4, "data": "15/12/2026"}, {"cidade": "CARATINGA", "uf": "MG", "produto": "etanol", "media": 4.44, "min": 4.37, "max": 4.49, "n": 7, "data": "15/12/2026"}, {"cidade": "CARATINGA", "uf": "MG", "produto": "gasolina", "media": 6.37, "min": 6.29, "max": 6.39, "n": 7, "data": "15/12/2026"}, {"cidade": "CARIACICA", "uf": "ES", "produto": "diesel", "media": 6.67, "min": 6.59, "max": 6.76, "n": 4, "data": "16/12/2026"}, {"cidade": "CARIACICA", "uf": "ES", "produto": "diesel_s10", "media": 6.83, "min": 6.69, "max": 6.99, "n": 8, "data": "16/12/2026"}, {"cidade": "CARIACICA", "uf": "ES", "produto": "etanol", "media": 4.88, "min": 4.54, "max": 4.99, "n": 11, "data": "16/12/2026"}, {"cidade": "CARIACICA", "uf": "ES", "produto": "gasolina", "media": 6.27, "min": 6.09, "max": 6.47, "n": 12, "data": "16/12/2026"}, {"cidade": "CARUARU", "uf": "PE", "produto": "diesel_s10", "media": 6.77, "min": 6.55, "max": 7.19, "n": 15, "data": "15/12/2026"}, {"cidade": "CARUARU", "uf": "PE", "produto": "etanol", "media": 4.7, "min": 4.39, "max": 4.89, "n": 15, "data": "15/12/2026"}, {"cidade": "CARUARU", "uf": "PE", "produto": "gasolina", "media": 6.48, "min": 6.45, "max": 6.64, "n": 17, "data": "15/12/2026"}, {"cidade": "CASTANHAL", "uf": "PA", "produto": "diesel", "media": 6.88, "min": 6.79, "max": 7.23, "n": 5, "data": "14/12/2026"}, {"cidade": "CASTANHAL", "uf": "PA", "produto": "diesel_s10", "media": 6.9, "min": 6.33, "max": 7.5, "n": 6, "data": "15/12/2026"}, {"cidade": "CASTANHAL", "uf": "PA", "produto": "etanol", "media": 4.74, "min": 4.59, "max": 4.99, "n": 6, "data": "16/12/2026"}, {"cidade": "CASTANHAL", "uf": "PA", "produto": "gasolina", "media": 6.22, "min": 5.57, "max": 6.74, "n": 7, "data": "15/12/2026"}, {"cidade": "CASTRO", "uf": "PR", "produto": "diesel", "media": 6.86, "min": 6.59, "max": 7.19, "n": 6, "data": "17/12/2026"}, {"cidade": "CASTRO", "uf": "PR", "produto": "diesel_s10", "media": 7.49, "min": 6.99, "max": 7.89, "n": 6, "data": "17/12/2026"}, {"cidade": "CASTRO", "uf": "PR", "produto": "etanol", "media": 4.93, "min": 4.83, "max": 4.99, "n": 6, "data": "17/12/2026"}, {"cidade": "CASTRO", "uf": "PR", "produto": "gasolina", "media": 6.95, "min": 6.86, "max": 7.09, "n": 8, "data": "17/12/2026"}, {"cidade": "CATALAO", "uf": "GO", "produto": "diesel", "media": 7.09, "min": 6.99, "max": 7.19, "n": 2, "data": "17/12/2026"}, {"cidade": "CATALAO", "uf": "GO", "produto": "diesel_s10", "media": 7.12, "min": 6.69, "max": 7.39, "n": 4, "data": "17/12/2026"}, {"cidade": "CATALAO", "uf": "GO", "produto": "etanol", "media": 4.27, "min": 4.19, "max": 4.29, "n": 6, "data": "17/12/2026"}, {"cidade": "CATALAO", "uf": "GO", "produto": "gasolina", "media": 6.37, "min": 6.29, "max": 6.49, "n": 6, "data": "17/12/2026"}, {"cidade": "CATANDUVA", "uf": "SP", "produto": "diesel", "media": 7.44, "min": 7.09, "max": 7.79, "n": 2, "data": "17/12/2026"}, {"cidade": "CATANDUVA", "uf": "SP", "produto": "diesel_s10", "media": 7.17, "min": 6.59, "max": 7.99, "n": 8, "data": "17/12/2026"}, {"cidade": "CATANDUVA", "uf": "SP", "produto": "etanol", "media": 4.21, "min": 3.99, "max": 4.49, "n": 10, "data": "17/12/2026"}, {"cidade": "CATANDUVA", "uf": "SP", "produto": "gasolina", "media": 6.45, "min": 5.99, "max": 6.79, "n": 10, "data": "17/12/2026"}, {"cidade": "CAUCAIA", "uf": "CE", "produto": "diesel_s10", "media": 6.94, "min": 6.65, "max": 7.75, "n": 13, "data": "17/12/2026"}, {"cidade": "CAUCAIA", "uf": "CE", "produto": "etanol", "media": 4.82, "min": 4.69, "max": 4.99, "n": 14, "data": "17/12/2026"}, {"cidade": "CAUCAIA", "uf": "CE", "produto": "gasolina", "media": 6.58, "min": 6.29, "max": 6.99, "n": 14, "data": "17/12/2026"}, {"cidade": "CAXIAS DO SUL", "uf": "RS", "produto": "diesel", "media": 6.79, "min": 6.64, "max": 6.94, "n": 9, "data": "16/12/2026"}, {"cidade": "CAXIAS DO SUL", "uf": "RS", "produto": "diesel_s10", "media": 6.97, "min": 6.85, "max": 7.04, "n": 10, "data": "16/12/2026"}, {"cidade": "CAXIAS DO SUL", "uf": "RS", "produto": "etanol", "media": 4.81, "min": 4.29, "max": 5.19, "n": 12, "data": "16/12/2026"}, {"cidade": "CAXIAS DO SUL", "uf": "RS", "produto": "gasolina", "media": 6.21, "min": 5.99, "max": 6.39, "n": 19, "data": "16/12/2026"}, {"cidade": "CHAPECO", "uf": "SC", "produto": "diesel", "media": 6.85, "min": 6.69, "max": 7.15, "n": 5, "data": "14/12/2026"}, {"cidade": "CHAPECO", "uf": "SC", "produto": "diesel_s10", "media": 7.07, "min": 6.79, "max": 7.46, "n": 12, "data": "15/12/2026"}, {"cidade": "CHAPECO", "uf": "SC", "produto": "etanol", "media": 4.88, "min": 4.65, "max": 5.28, "n": 10, "data": "15/12/2026"}, {"cidade": "CHAPECO", "uf": "SC", "produto": "gasolina", "media": 6.41, "min": 6.29, "max": 6.94, "n": 13, "data": "15/12/2026"}, {"cidade": "CIANORTE", "uf": "PR", "produto": "diesel", "media": 6.61, "min": 6.29, "max": 6.75, "n": 4, "data": "15/12/2026"}, {"cidade": "CIANORTE", "uf": "PR", "produto": "diesel_s10", "media": 7.1, "min": 6.99, "max": 7.29, "n": 5, "data": "15/12/2026"}, {"cidade": "CIANORTE", "uf": "PR", "produto": "etanol", "media": 4.12, "min": 3.89, "max": 4.39, "n": 9, "data": "15/12/2026"}, {"cidade": "CIANORTE", "uf": "PR", "produto": "gasolina", "media": 6.02, "min": 5.89, "max": 6.19, "n": 9, "data": "15/12/2026"}, {"cidade": "CODO", "uf": "MA", "produto": "diesel", "media": 7.78, "min": 7.6, "max": 7.91, "n": 5, "data": "15/12/2026"}, {"cidade": "CODO", "uf": "MA", "produto": "diesel_s10", "media": 7.83, "min": 7.64, "max": 7.98, "n": 7, "data": "15/12/2026"}, {"cidade": "CODO", "uf": "MA", "produto": "etanol", "media": 5.43, "min": 5.05, "max": 5.89, "n": 5, "data": "15/12/2026"}, {"cidade": "CODO", "uf": "MA", "produto": "gasolina", "media": 7.03, "min": 6.95, "max": 7.09, "n": 7, "data": "15/12/2026"}, {"cidade": "COLATINA", "uf": "ES", "produto": "diesel", "media": 6.78, "min": 6.55, "max": 6.89, "n": 6, "data": "16/12/2026"}, {"cidade": "COLATINA", "uf": "ES", "produto": "diesel_s10", "media": 6.82, "min": 6.65, "max": 6.99, "n": 4, "data": "16/12/2026"}, {"cidade": "COLATINA", "uf": "ES", "produto": "etanol", "media": 5.07, "min": 4.59, "max": 5.29, "n": 5, "data": "16/12/2026"}, {"cidade": "COLATINA", "uf": "ES", "produto": "gasolina", "media": 6.67, "min": 6.55, "max": 6.79, "n": 8, "data": "16/12/2026"}, {"cidade": "COLOMBO", "uf": "PR", "produto": "diesel", "media": 6.66, "min": 6.49, "max": 6.79, "n": 3, "data": "15/12/2026"}, {"cidade": "COLOMBO", "uf": "PR", "produto": "diesel_s10", "media": 7.23, "min": 6.87, "max": 7.49, "n": 7, "data": "15/12/2026"}, {"cidade": "COLOMBO", "uf": "PR", "produto": "etanol", "media": 4.95, "min": 4.89, "max": 4.99, "n": 10, "data": "15/12/2026"}, {"cidade": "COLOMBO", "uf": "PR", "produto": "gasolina", "media": 6.95, "min": 6.89, "max": 6.99, "n": 10, "data": "15/12/2026"}, {"cidade": "CONCEICAO DO ARAGUAIA", "uf": "PA", "produto": "diesel", "media": 7.43, "min": 6.99, "max": 7.89, "n": 4, "data": "17/12/2026"}, {"cidade": "CONCEICAO DO ARAGUAIA", "uf": "PA", "produto": "diesel_s10", "media": 7.52, "min": 6.99, "max": 7.99, "n": 4, "data": "17/12/2026"}, {"cidade": "CONCEICAO DO ARAGUAIA", "uf": "PA", "produto": "etanol", "media": 5.6, "min": 5.45, "max": 5.75, "n": 2, "data": "17/12/2026"}, {"cidade": "CONCEICAO DO ARAGUAIA", "uf": "PA", "produto": "gasolina", "media": 6.75, "min": 6.67, "max": 6.99, "n": 6, "data": "17/12/2026"}, {"cidade": "CONCORDIA", "uf": "SC", "produto": "diesel", "media": 7.13, "min": 6.89, "max": 7.85, "n": 7, "data": "15/12/2026"}, {"cidade": "CONCORDIA", "uf": "SC", "produto": "diesel_s10", "media": 7.27, "min": 6.99, "max": 7.87, "n": 7, "data": "15/12/2026"}, {"cidade": "CONCORDIA", "uf": "SC", "produto": "etanol", "media": 5.12, "min": 4.59, "max": 5.37, "n": 5, "data": "15/12/2026"}, {"cidade": "CONCORDIA", "uf": "SC", "produto": "gasolina", "media": 6.52, "min": 6.39, "max": 6.78, "n": 8, "data": "15/12/2026"}, {"cidade": "CONTAGEM", "uf": "MG", "produto": "diesel", "media": 6.42, "min": 6.39, "max": 6.49, "n": 3, "data": "15/12/2026"}, {"cidade": "CONTAGEM", "uf": "MG", "produto": "diesel_s10", "media": 6.79, "min": 6.69, "max": 6.99, "n": 3, "data": "15/12/2026"}, {"cidade": "CONTAGEM", "uf": "MG", "produto": "etanol", "media": 4.25, "min": 4.17, "max": 4.49, "n": 9, "data": "15/12/2026"}, {"cidade": "CONTAGEM", "uf": "MG", "produto": "gasolina", "media": 6.32, "min": 6.16, "max": 6.49, "n": 9, "data": "15/12/2026"}, {"cidade": "CORNELIO PROCOPIO", "uf": "PR", "produto": "diesel", "media": 7.09, "min": 6.79, "max": 7.39, "n": 4, "data": "15/12/2026"}, {"cidade": "CORNELIO PROCOPIO", "uf": "PR", "produto": "diesel_s10", "media": 7.77, "min": 7.69, "max": 7.84, "n": 3, "data": "15/12/2026"}, {"cidade": "CORNELIO PROCOPIO", "uf": "PR", "produto": "etanol", "media": 4.71, "min": 4.39, "max": 4.89, "n": 8, "data": "15/12/2026"}, {"cidade": "CORNELIO PROCOPIO", "uf": "PR", "produto": "gasolina", "media": 6.71, "min": 6.39, "max": 6.89, "n": 8, "data": "15/12/2026"}, {"cidade": "CORONEL FABRICIANO", "uf": "MG", "produto": "diesel", "media": 6.23, "min": 6.2, "max": 6.29, "n": 4, "data": "17/12/2026"}, {"cidade": "CORONEL FABRICIANO", "uf": "MG", "produto": "diesel_s10", "media": 6.72, "min": 6.69, "max": 6.77, "n": 3, "data": "17/12/2026"}, {"cidade": "CORONEL FABRICIANO", "uf": "MG", "produto": "etanol", "media": 4.36, "min": 4.17, "max": 4.49, "n": 5, "data": "17/12/2026"}, {"cidade": "CORONEL FABRICIANO", "uf": "MG", "produto": "gasolina", "media": 6.18, "min": 6.15, "max": 6.26, "n": 7, "data": "17/12/2026"}, {"cidade": "CORUMBA", "uf": "MS", "produto": "diesel", "media": 7.58, "min": 7.58, "max": 7.58, "n": 1, "data": "14/12/2026"}, {"cidade": "CORUMBA", "uf": "MS", "produto": "etanol", "media": 4.97, "min": 4.97, "max": 4.97, "n": 1, "data": "14/12/2026"}, {"cidade": "CORUMBA", "uf": "MS", "produto": "gasolina", "media": 6.98, "min": 6.89, "max": 7.06, "n": 6, "data": "14/12/2026"}, {"cidade": "COSMOPOLIS", "uf": "SP", "produto": "diesel", "media": 7.29, "min": 7.19, "max": 7.39, "n": 3, "data": "17/12/2026"}, {"cidade": "COSMOPOLIS", "uf": "SP", "produto": "etanol", "media": 4.16, "min": 4.09, "max": 4.34, "n": 8, "data": "17/12/2026"}, {"cidade": "COSMOPOLIS", "uf": "SP", "produto": "gasolina", "media": 6.21, "min": 6.18, "max": 6.29, "n": 8, "data": "17/12/2026"}, {"cidade": "COTIA", "uf": "SP", "produto": "diesel", "media": 6.85, "min": 6.59, "max": 7.37, "n": 5, "data": "17/12/2026"}, {"cidade": "COTIA", "uf": "SP", "produto": "diesel_s10", "media": 7.15, "min": 6.94, "max": 7.69, "n": 10, "data": "17/12/2026"}, {"cidade": "COTIA", "uf": "SP", "produto": "etanol", "media": 4.28, "min": 4.07, "max": 4.49, "n": 12, "data": "17/12/2026"}, {"cidade": "COTIA", "uf": "SP", "produto": "gasolina", "media": 6.25, "min": 5.89, "max": 6.69, "n": 12, "data": "17/12/2026"}, {"cidade": "CRATEUS", "uf": "CE", "produto": "diesel", "media": 6.7, "min": 6.34, "max": 7.09, "n": 5, "data": "18/12/2026"}, {"cidade": "CRATEUS", "uf": "CE", "produto": "diesel_s10", "media": 7.37, "min": 6.39, "max": 8.4, "n": 8, "data": "18/12/2026"}, {"cidade": "CRATEUS", "uf": "CE", "produto": "etanol", "media": 5.75, "min": 5.29, "max": 6.19, "n": 6, "data": "18/12/2026"}, {"cidade": "CRATEUS", "uf": "CE", "produto": "gasolina", "media": 6.18, "min": 5.62, "max": 6.39, "n": 8, "data": "18/12/2026"}, {"cidade": "CRICIUMA", "uf": "SC", "produto": "diesel", "media": 6.83, "min": 6.69, "max": 7.49, "n": 8, "data": "17/12/2026"}, {"cidade": "CRICIUMA", "uf": "SC", "produto": "diesel_s10", "media": 7.06, "min": 6.79, "max": 7.99, "n": 6, "data": "17/12/2026"}, {"cidade": "CRICIUMA", "uf": "SC", "produto": "etanol", "media": 4.81, "min": 4.69, "max": 5.19, "n": 9, "data": "17/12/2026"}, {"cidade": "CRICIUMA", "uf": "SC", "produto": "gasolina", "media": 6.32, "min": 6.27, "max": 6.57, "n": 11, "data": "17/12/2026"}, {"cidade": "CRUZEIRO", "uf": "SP", "produto": "diesel", "media": 7.27, "min": 6.99, "max": 7.54, "n": 2, "data": "15/12/2026"}, {"cidade": "CRUZEIRO", "uf": "SP", "produto": "diesel_s10", "media": 7.35, "min": 6.99, "max": 7.84, "n": 4, "data": "17/12/2026"}, {"cidade": "CRUZEIRO", "uf": "SP", "produto": "etanol", "media": 4.28, "min": 4.09, "max": 4.39, "n": 5, "data": "17/12/2026"}, {"cidade": "CRUZEIRO", "uf": "SP", "produto": "gasolina", "media": 6.27, "min": 6.15, "max": 6.49, "n": 7, "data": "17/12/2026"}, {"cidade": "CRUZEIRO DO SUL", "uf": "AC", "produto": "diesel", "media": 8.75, "min": 8.75, "max": 8.75, "n": 2, "data": "15/12/2026"}, {"cidade": "CRUZEIRO DO SUL", "uf": "AC", "produto": "etanol", "media": 6.49, "min": 6.39, "max": 6.6, "n": 2, "data": "15/12/2026"}, {"cidade": "CRUZEIRO DO SUL", "uf": "AC", "produto": "gasolina", "media": 8.24, "min": 8.23, "max": 8.26, "n": 3, "data": "15/12/2026"}, {"cidade": "CUBATAO", "uf": "SP", "produto": "diesel", "media": 7.73, "min": 7.68, "max": 7.79, "n": 2, "data": "14/12/2026"}, {"cidade": "CUBATAO", "uf": "SP", "produto": "diesel_s10", "media": 7.77, "min": 7.49, "max": 7.99, "n": 6, "data": "14/12/2026"}, {"cidade": "CUBATAO", "uf": "SP", "produto": "etanol", "media": 4.81, "min": 4.39, "max": 4.99, "n": 8, "data": "14/12/2026"}, {"cidade": "CUBATAO", "uf": "SP", "produto": "gasolina", "media": 6.88, "min": 6.59, "max": 6.99, "n": 8, "data": "14/12/2026"}, {"cidade": "CUIABA", "uf": "MT", "produto": "diesel", "media": 7.12, "min": 6.45, "max": 7.69, "n": 9, "data": "15/12/2026"}, {"cidade": "CUIABA", "uf": "MT", "produto": "diesel_s10", "media": 7.35, "min": 6.97, "max": 7.79, "n": 9, "data": "15/12/2026"}, {"cidade": "CUIABA", "uf": "MT", "produto": "etanol", "media": 4.35, "min": 4.17, "max": 4.39, "n": 19, "data": "15/12/2026"}, {"cidade": "CUIABA", "uf": "MT", "produto": "gasolina", "media": 6.92, "min": 6.59, "max": 6.99, "n": 19, "data": "15/12/2026"}, {"cidade": "CURITIBA", "uf": "PR", "produto": "diesel", "media": 6.49, "min": 6.39, "max": 6.59, "n": 2, "data": "17/12/2026"}, {"cidade": "CURITIBA", "uf": "PR", "produto": "diesel_s10", "media": 7.15, "min": 6.49, "max": 7.69, "n": 23, "data": "18/12/2026"}, {"cidade": "CURITIBA", "uf": "PR", "produto": "etanol", "media": 4.93, "min": 4.05, "max": 4.99, "n": 43, "data": "18/12/2026"}, {"cidade": "CURITIBA", "uf": "PR", "produto": "gasolina", "media": 6.93, "min": 6.0, "max": 6.99, "n": 48, "data": "18/12/2026"}, {"cidade": "CURVELO", "uf": "MG", "produto": "diesel", "media": 6.72, "min": 6.39, "max": 6.87, "n": 6, "data": "15/12/2026"}, {"cidade": "CURVELO", "uf": "MG", "produto": "diesel_s10", "media": 6.96, "min": 6.58, "max": 7.14, "n": 6, "data": "15/12/2026"}, {"cidade": "CURVELO", "uf": "MG", "produto": "etanol", "media": 4.45, "min": 4.29, "max": 4.59, "n": 8, "data": "15/12/2026"}, {"cidade": "CURVELO", "uf": "MG", "produto": "gasolina", "media": 6.44, "min": 6.37, "max": 6.49, "n": 7, "data": "15/12/2026"}, {"cidade": "DELMIRO GOUVEIA", "uf": "AL", "produto": "diesel", "media": 7.99, "min": 7.99, "max": 7.99, "n": 5, "data": "14/12/2026"}, {"cidade": "DELMIRO GOUVEIA", "uf": "AL", "produto": "diesel_s10", "media": 8.05, "min": 7.94, "max": 8.09, "n": 8, "data": "14/12/2026"}, {"cidade": "DELMIRO GOUVEIA", "uf": "AL", "produto": "etanol", "media": 5.35, "min": 4.88, "max": 5.98, "n": 10, "data": "14/12/2026"}, {"cidade": "DELMIRO GOUVEIA", "uf": "AL", "produto": "gasolina", "media": 7.61, "min": 7.32, "max": 7.67, "n": 10, "data": "14/12/2026"}, {"cidade": "DIADEMA", "uf": "SP", "produto": "diesel", "media": 6.63, "min": 6.48, "max": 6.79, "n": 2, "data": "14/12/2026"}, {"cidade": "DIADEMA", "uf": "SP", "produto": "diesel_s10", "media": 7.11, "min": 6.57, "max": 7.69, "n": 7, "data": "14/12/2026"}, {"cidade": "DIADEMA", "uf": "SP", "produto": "etanol", "media": 4.3, "min": 3.89, "max": 4.77, "n": 14, "data": "14/12/2026"}, {"cidade": "DIADEMA", "uf": "SP", "produto": "gasolina", "media": 6.34, "min": 5.69, "max": 6.99, "n": 14, "data": "14/12/2026"}, {"cidade": "DIVINOPOLIS", "uf": "MG", "produto": "diesel", "media": 6.73, "min": 6.49, "max": 6.89, "n": 4, "data": "15/12/2026"}, {"cidade": "DIVINOPOLIS", "uf": "MG", "produto": "diesel_s10", "media": 6.97, "min": 6.79, "max": 7.19, "n": 6, "data": "15/12/2026"}, {"cidade": "DIVINOPOLIS", "uf": "MG", "produto": "etanol", "media": 4.24, "min": 4.04, "max": 4.59, "n": 13, "data": "15/12/2026"}, {"cidade": "DIVINOPOLIS", "uf": "MG", "produto": "gasolina", "media": 6.05, "min": 5.89, "max": 6.39, "n": 14, "data": "15/12/2026"}, {"cidade": "DOURADOS", "uf": "MS", "produto": "diesel", "media": 6.99, "min": 6.69, "max": 7.56, "n": 10, "data": "14/12/2026"}, {"cidade": "DOURADOS", "uf": "MS", "produto": "diesel_s10", "media": 7.36, "min": 7.09, "max": 7.79, "n": 10, "data": "14/12/2026"}, {"cidade": "DOURADOS", "uf": "MS", "produto": "etanol", "media": 4.28, "min": 4.07, "max": 4.7, "n": 11, "data": "14/12/2026"}, {"cidade": "DOURADOS", "uf": "MS", "produto": "gasolina", "media": 6.67, "min": 6.55, "max": 7.29, "n": 14, "data": "14/12/2026"}, {"cidade": "DUQUE DE CAXIAS", "uf": "RJ", "produto": "diesel", "media": 7.26, "min": 6.89, "max": 7.89, "n": 3, "data": "15/12/2026"}, {"cidade": "DUQUE DE CAXIAS", "uf": "RJ", "produto": "diesel_s10", "media": 7.06, "min": 6.58, "max": 7.99, "n": 12, "data": "15/12/2026"}, {"cidade": "DUQUE DE CAXIAS", "uf": "RJ", "produto": "etanol", "media": 4.92, "min": 4.57, "max": 5.19, "n": 12, "data": "15/12/2026"}, {"cidade": "DUQUE DE CAXIAS", "uf": "RJ", "produto": "gasolina", "media": 6.48, "min": 6.29, "max": 6.79, "n": 14, "data": "15/12/2026"}, {"cidade": "EMBU DAS ARTES", "uf": "SP", "produto": "diesel", "media": 6.96, "min": 6.75, "max": 7.09, "n": 4, "data": "17/12/2026"}, {"cidade": "EMBU DAS ARTES", "uf": "SP", "produto": "diesel_s10", "media": 7.18, "min": 6.85, "max": 7.69, "n": 3, "data": "17/12/2026"}, {"cidade": "EMBU DAS ARTES", "uf": "SP", "produto": "etanol", "media": 4.44, "min": 4.23, "max": 4.89, "n": 8, "data": "17/12/2026"}, {"cidade": "EMBU DAS ARTES", "uf": "SP", "produto": "gasolina", "media": 6.47, "min": 5.93, "max": 6.99, "n": 7, "data": "17/12/2026"}, {"cidade": "ERECHIM", "uf": "RS", "produto": "diesel", "media": 6.94, "min": 6.69, "max": 7.25, "n": 7, "data": "15/12/2026"}, {"cidade": "ERECHIM", "uf": "RS", "produto": "diesel_s10", "media": 7.1, "min": 6.9, "max": 7.35, "n": 6, "data": "15/12/2026"}, {"cidade": "ERECHIM", "uf": "RS", "produto": "etanol", "media": 5.17, "min": 4.99, "max": 5.35, "n": 2, "data": "14/12/2026"}, {"cidade": "ERECHIM", "uf": "RS", "produto": "gasolina", "media": 6.32, "min": 6.09, "max": 6.59, "n": 11, "data": "15/12/2026"}, {"cidade": "ESTEIO", "uf": "RS", "produto": "diesel", "media": 6.82, "min": 6.29, "max": 7.39, "n": 6, "data": "17/12/2026"}, {"cidade": "ESTEIO", "uf": "RS", "produto": "diesel_s10", "media": 6.85, "min": 6.69, "max": 6.99, "n": 5, "data": "17/12/2026"}, {"cidade": "ESTEIO", "uf": "RS", "produto": "etanol", "media": 4.73, "min": 4.47, "max": 4.99, "n": 5, "data": "17/12/2026"}, {"cidade": "ESTEIO", "uf": "RS", "produto": "gasolina", "media": 6.43, "min": 6.23, "max": 6.49, "n": 8, "data": "17/12/2026"}, {"cidade": "FEIRA DE SANTANA", "uf": "BA", "produto": "diesel", "media": 6.43, "min": 5.89, "max": 7.39, "n": 6, "data": "17/12/2026"}, {"cidade": "FEIRA DE SANTANA", "uf": "BA", "produto": "diesel_s10", "media": 6.38, "min": 5.99, "max": 7.49, "n": 14, "data": "17/12/2026"}, {"cidade": "FEIRA DE SANTANA", "uf": "BA", "produto": "etanol", "media": 4.66, "min": 4.39, "max": 4.79, "n": 17, "data": "17/12/2026"}, {"cidade": "FEIRA DE SANTANA", "uf": "BA", "produto": "gasolina", "media": 5.97, "min": 5.88, "max": 6.19, "n": 18, "data": "17/12/2026"}, {"cidade": "FLORIANOPOLIS", "uf": "SC", "produto": "diesel_s10", "media": 7.36, "min": 7.19, "max": 7.69, "n": 3, "data": "15/12/2026"}, {"cidade": "FLORIANOPOLIS", "uf": "SC", "produto": "etanol", "media": 4.82, "min": 4.39, "max": 4.99, "n": 12, "data": "15/12/2026"}, {"cidade": "FLORIANOPOLIS", "uf": "SC", "produto": "gasolina", "media": 6.51, "min": 5.99, "max": 6.89, "n": 16, "data": "15/12/2026"}, {"cidade": "FORMIGA", "uf": "MG", "produto": "diesel", "media": 6.77, "min": 6.49, "max": 7.29, "n": 4, "data": "17/12/2026"}, {"cidade": "FORMIGA", "uf": "MG", "produto": "diesel_s10", "media": 6.89, "min": 6.69, "max": 6.99, "n": 3, "data": "17/12/2026"}, {"cidade": "FORMIGA", "uf": "MG", "produto": "etanol", "media": 4.43, "min": 4.29, "max": 4.69, "n": 7, "data": "17/12/2026"}, {"cidade": "FORMIGA", "uf": "MG", "produto": "gasolina", "media": 6.28, "min": 6.07, "max": 6.59, "n": 8, "data": "17/12/2026"}, {"cidade": "FORMOSA", "uf": "GO", "produto": "diesel", "media": 6.58, "min": 6.55, "max": 6.59, "n": 3, "data": "16/12/2026"}, {"cidade": "FORMOSA", "uf": "GO", "produto": "diesel_s10", "media": 6.87, "min": 6.76, "max": 7.05, "n": 5, "data": "16/12/2026"}, {"cidade": "FORMOSA", "uf": "GO", "produto": "etanol", "media": 4.11, "min": 3.99, "max": 4.49, "n": 5, "data": "16/12/2026"}, {"cidade": "FORMOSA", "uf": "GO", "produto": "gasolina", "media": 6.05, "min": 5.89, "max": 6.49, "n": 6, "data": "16/12/2026"}, {"cidade": "FORTALEZA", "uf": "CE", "produto": "diesel_s10", "media": 6.96, "min": 6.66, "max": 7.19, "n": 38, "data": "14/12/2026"}, {"cidade": "FORTALEZA", "uf": "CE", "produto": "etanol", "media": 4.82, "min": 4.64, "max": 5.09, "n": 47, "data": "14/12/2026"}, {"cidade": "FORTALEZA", "uf": "CE", "produto": "gasolina", "media": 6.79, "min": 6.66, "max": 7.09, "n": 44, "data": "14/12/2026"}, {"cidade": "FOZ DO IGUACU", "uf": "PR", "produto": "diesel", "media": 6.97, "min": 6.69, "max": 7.09, "n": 7, "data": "15/12/2026"}, {"cidade": "FOZ DO IGUACU", "uf": "PR", "produto": "diesel_s10", "media": 7.59, "min": 6.99, "max": 7.97, "n": 11, "data": "15/12/2026"}, {"cidade": "FOZ DO IGUACU", "uf": "PR", "produto": "etanol", "media": 4.14, "min": 3.94, "max": 4.29, "n": 14, "data": "15/12/2026"}, {"cidade": "FOZ DO IGUACU", "uf": "PR", "produto": "gasolina", "media": 6.48, "min": 6.19, "max": 6.69, "n": 14, "data": "15/12/2026"}, {"cidade": "FRANCA", "uf": "SP", "produto": "diesel", "media": 6.73, "min": 6.49, "max": 6.99, "n": 9, "data": "16/12/2026"}, {"cidade": "FRANCA", "uf": "SP", "produto": "diesel_s10", "media": 6.97, "min": 6.59, "max": 7.49, "n": 11, "data": "16/12/2026"}, {"cidade": "FRANCA", "uf": "SP", "produto": "etanol", "media": 4.31, "min": 3.99, "max": 4.39, "n": 14, "data": "16/12/2026"}, {"cidade": "FRANCA", "uf": "SP", "produto": "gasolina", "media": 6.57, "min": 5.99, "max": 6.79, "n": 14, "data": "16/12/2026"}, {"cidade": "FRANCISCO BELTRAO", "uf": "PR", "produto": "diesel", "media": 6.76, "min": 6.57, "max": 7.09, "n": 4, "data": "17/12/2026"}, {"cidade": "FRANCISCO BELTRAO", "uf": "PR", "produto": "diesel_s10", "media": 7.17, "min": 6.99, "max": 7.39, "n": 6, "data": "17/12/2026"}, {"cidade": "FRANCISCO BELTRAO", "uf": "PR", "produto": "etanol", "media": 4.36, "min": 4.29, "max": 4.49, "n": 8, "data": "17/12/2026"}, {"cidade": "FRANCISCO BELTRAO", "uf": "PR", "produto": "gasolina", "media": 6.34, "min": 6.09, "max": 6.48, "n": 8, "data": "17/12/2026"}, {"cidade": "GARANHUNS", "uf": "PE", "produto": "diesel_s10", "media": 6.65, "min": 6.63, "max": 6.66, "n": 6, "data": "16/12/2026"}, {"cidade": "GARANHUNS", "uf": "PE", "produto": "etanol", "media": 4.74, "min": 4.71, "max": 4.76, "n": 8, "data": "16/12/2026"}, {"cidade": "GARANHUNS", "uf": "PE", "produto": "gasolina", "media": 6.06, "min": 6.03, "max": 6.09, "n": 10, "data": "16/12/2026"}, {"cidade": "GARCA", "uf": "SP", "produto": "diesel", "media": 6.69, "min": 6.39, "max": 6.99, "n": 4, "data": "16/12/2026"}, {"cidade": "GARCA", "uf": "SP", "produto": "diesel_s10", "media": 6.86, "min": 6.69, "max": 7.09, "n": 6, "data": "16/12/2026"}, {"cidade": "GARCA", "uf": "SP", "produto": "etanol", "media": 3.98, "min": 3.75, "max": 4.19, "n": 8, "data": "16/12/2026"}, {"cidade": "GARCA", "uf": "SP", "produto": "gasolina", "media": 6.18, "min": 5.89, "max": 6.39, "n": 8, "data": "16/12/2026"}, {"cidade": "GOIANA", "uf": "PE", "produto": "diesel", "media": 6.59, "min": 6.59, "max": 6.59, "n": 1, "data": "16/12/2026"}, {"cidade": "GOIANA", "uf": "PE", "produto": "diesel_s10", "media": 6.59, "min": 6.59, "max": 6.59, "n": 5, "data": "17/12/2026"}, {"cidade": "GOIANA", "uf": "PE", "produto": "etanol", "media": 4.95, "min": 4.95, "max": 4.95, "n": 6, "data": "17/12/2026"}, {"cidade": "GOIANA", "uf": "PE", "produto": "gasolina", "media": 6.72, "min": 6.65, "max": 6.75, "n": 6, "data": "17/12/2026"}, {"cidade": "GOIANIA", "uf": "GO", "produto": "diesel", "media": 6.56, "min": 5.79, "max": 6.99, "n": 12, "data": "15/12/2026"}, {"cidade": "GOIANIA", "uf": "GO", "produto": "diesel_s10", "media": 6.8, "min": 5.84, "max": 7.69, "n": 39, "data": "15/12/2026"}, {"cidade": "GOIANIA", "uf": "GO", "produto": "etanol", "media": 4.48, "min": 3.84, "max": 4.97, "n": 44, "data": "15/12/2026"}, {"cidade": "GOIANIA", "uf": "GO", "produto": "gasolina", "media": 6.59, "min": 5.85, "max": 6.87, "n": 43, "data": "15/12/2026"}, {"cidade": "GOIATUBA", "uf": "GO", "produto": "diesel", "media": 5.89, "min": 5.89, "max": 5.89, "n": 1, "data": "15/12/2026"}, {"cidade": "GOIATUBA", "uf": "GO", "produto": "diesel_s10", "media": 6.41, "min": 5.89, "max": 6.99, "n": 3, "data": "15/12/2026"}, {"cidade": "GOIATUBA", "uf": "GO", "produto": "etanol", "media": 3.77, "min": 3.59, "max": 3.99, "n": 4, "data": "15/12/2026"}, {"cidade": "GOIATUBA", "uf": "GO", "produto": "gasolina", "media": 5.41, "min": 5.19, "max": 5.84, "n": 3, "data": "15/12/2026"}, {"cidade": "GOVERNADOR VALADARES", "uf": "MG", "produto": "diesel", "media": 6.62, "min": 6.59, "max": 6.65, "n": 2, "data": "17/12/2026"}, {"cidade": "GOVERNADOR VALADARES", "uf": "MG", "produto": "diesel_s10", "media": 6.93, "min": 6.69, "max": 7.19, "n": 7, "data": "17/12/2026"}, {"cidade": "GOVERNADOR VALADARES", "uf": "MG", "produto": "etanol", "media": 4.25, "min": 4.08, "max": 4.39, "n": 9, "data": "17/12/2026"}, {"cidade": "GOVERNADOR VALADARES", "uf": "MG", "produto": "gasolina", "media": 6.15, "min": 5.97, "max": 6.49, "n": 9, "data": "17/12/2026"}, {"cidade": "GRAMADO", "uf": "RS", "produto": "etanol", "media": 5.31, "min": 5.09, "max": 5.59, "n": 5, "data": "16/12/2026"}, {"cidade": "GRAMADO", "uf": "RS", "produto": "gasolina", "media": 6.64, "min": 6.49, "max": 6.89, "n": 7, "data": "16/12/2026"}, {"cidade": "GRAVATAI", "uf": "RS", "produto": "diesel", "media": 6.68, "min": 6.55, "max": 6.89, "n": 3, "data": "17/12/2026"}, {"cidade": "GRAVATAI", "uf": "RS", "produto": "diesel_s10", "media": 6.84, "min": 6.69, "max": 6.99, "n": 2, "data": "17/12/2026"}, {"cidade": "GRAVATAI", "uf": "RS", "produto": "etanol", "media": 4.56, "min": 4.56, "max": 4.56, "n": 1, "data": "17/12/2026"}, {"cidade": "GRAVATAI", "uf": "RS", "produto": "gasolina", "media": 6.48, "min": 6.46, "max": 6.49, "n": 5, "data": "17/12/2026"}, {"cidade": "GUAIBA", "uf": "RS", "produto": "diesel", "media": 6.8, "min": 6.54, "max": 6.89, "n": 6, "data": "15/12/2026"}, {"cidade": "GUAIBA", "uf": "RS", "produto": "diesel_s10", "media": 6.95, "min": 6.79, "max": 6.99, "n": 8, "data": "15/12/2026"}, {"cidade": "GUAIBA", "uf": "RS", "produto": "etanol", "media": 4.98, "min": 4.89, "max": 4.99, "n": 7, "data": "15/12/2026"}, {"cidade": "GUAIBA", "uf": "RS", "produto": "gasolina", "media": 6.09, "min": 5.99, "max": 6.19, "n": 8, "data": "15/12/2026"}, {"cidade": "GUANAMBI", "uf": "BA", "produto": "diesel", "media": 7.02, "min": 6.55, "max": 7.59, "n": 7, "data": "14/12/2026"}, {"cidade": "GUANAMBI", "uf": "BA", "produto": "diesel_s10", "media": 7.03, "min": 6.6, "max": 7.35, "n": 7, "data": "14/12/2026"}, {"cidade": "GUANAMBI", "uf": "BA", "produto": "etanol", "media": 4.57, "min": 4.29, "max": 4.79, "n": 8, "data": "14/12/2026"}, {"cidade": "GUANAMBI", "uf": "BA", "produto": "gasolina", "media": 6.52, "min": 6.49, "max": 6.59, "n": 8, "data": "14/12/2026"}, {"cidade": "GUARAPARI", "uf": "ES", "produto": "diesel", "media": 7.39, "min": 7.39, "max": 7.39, "n": 1, "data": "14/12/2026"}, {"cidade": "GUARAPARI", "uf": "ES", "produto": "diesel_s10", "media": 7.34, "min": 7.19, "max": 7.49, "n": 4, "data": "14/12/2026"}, {"cidade": "GUARAPARI", "uf": "ES", "produto": "etanol", "media": 5.54, "min": 5.28, "max": 5.99, "n": 4, "data": "14/12/2026"}, {"cidade": "GUARAPARI", "uf": "ES", "produto": "gasolina", "media": 7.02, "min": 6.74, "max": 7.19, "n": 8, "data": "14/12/2026"}, {"cidade": "GUARAPUAVA", "uf": "PR", "produto": "diesel", "media": 6.6, "min": 6.19, "max": 7.09, "n": 9, "data": "17/12/2026"}, {"cidade": "GUARAPUAVA", "uf": "PR", "produto": "diesel_s10", "media": 7.01, "min": 6.39, "max": 7.79, "n": 11, "data": "17/12/2026"}, {"cidade": "GUARAPUAVA", "uf": "PR", "produto": "etanol", "media": 4.25, "min": 3.97, "max": 4.39, "n": 14, "data": "17/12/2026"}, {"cidade": "GUARAPUAVA", "uf": "PR", "produto": "gasolina", "media": 6.1, "min": 5.57, "max": 6.39, "n": 14, "data": "17/12/2026"}, {"cidade": "GUARATINGUETA", "uf": "SP", "produto": "diesel", "media": 6.51, "min": 6.19, "max": 7.04, "n": 3, "data": "17/12/2026"}, {"cidade": "GUARATINGUETA", "uf": "SP", "produto": "diesel_s10", "media": 7.18, "min": 6.49, "max": 7.88, "n": 6, "data": "17/12/2026"}, {"cidade": "GUARATINGUETA", "uf": "SP", "produto": "etanol", "media": 4.4, "min": 4.19, "max": 4.69, "n": 8, "data": "17/12/2026"}, {"cidade": "GUARATINGUETA", "uf": "SP", "produto": "gasolina", "media": 6.65, "min": 6.19, "max": 6.99, "n": 9, "data": "17/12/2026"}, {"cidade": "GUARUJA", "uf": "SP", "produto": "diesel", "media": 7.23, "min": 6.71, "max": 7.79, "n": 3, "data": "14/12/2026"}, {"cidade": "GUARUJA", "uf": "SP", "produto": "diesel_s10", "media": 7.7, "min": 7.09, "max": 8.49, "n": 9, "data": "14/12/2026"}, {"cidade": "GUARUJA", "uf": "SP", "produto": "etanol", "media": 4.58, "min": 3.89, "max": 5.19, "n": 9, "data": "14/12/2026"}, {"cidade": "GUARUJA", "uf": "SP", "produto": "gasolina", "media": 6.87, "min": 6.09, "max": 7.99, "n": 10, "data": "14/12/2026"}, {"cidade": "GUARULHOS", "uf": "SP", "produto": "diesel", "media": 6.98, "min": 6.44, "max": 7.29, "n": 9, "data": "15/12/2026"}, {"cidade": "GUARULHOS", "uf": "SP", "produto": "diesel_s10", "media": 7.03, "min": 6.39, "max": 7.69, "n": 20, "data": "15/12/2026"}, {"cidade": "GUARULHOS", "uf": "SP", "produto": "etanol", "media": 4.23, "min": 3.79, "max": 4.79, "n": 24, "data": "15/12/2026"}, {"cidade": "GUARULHOS", "uf": "SP", "produto": "gasolina", "media": 6.35, "min": 5.69, "max": 6.99, "n": 24, "data": "15/12/2026"}, {"cidade": "GUAXUPE", "uf": "MG", "produto": "diesel", "media": 6.81, "min": 6.59, "max": 7.09, "n": 5, "data": "17/12/2026"}, {"cidade": "GUAXUPE", "uf": "MG", "produto": "diesel_s10", "media": 6.94, "min": 6.65, "max": 7.29, "n": 8, "data": "17/12/2026"}, {"cidade": "GUAXUPE", "uf": "MG", "produto": "etanol", "media": 4.2, "min": 4.09, "max": 4.49, "n": 8, "data": "17/12/2026"}, {"cidade": "GUAXUPE", "uf": "MG", "produto": "gasolina", "media": 6.12, "min": 6.07, "max": 6.39, "n": 8, "data": "17/12/2026"}, {"cidade": "GURUPI", "uf": "TO", "produto": "diesel", "media": 7.54, "min": 7.49, "max": 7.7, "n": 6, "data": "14/12/2026"}, {"cidade": "GURUPI", "uf": "TO", "produto": "diesel_s10", "media": 7.61, "min": 7.49, "max": 7.99, "n": 7, "data": "14/12/2026"}, {"cidade": "GURUPI", "uf": "TO", "produto": "etanol", "media": 4.91, "min": 4.7, "max": 4.99, "n": 8, "data": "14/12/2026"}, {"cidade": "GURUPI", "uf": "TO", "produto": "gasolina", "media": 6.88, "min": 6.79, "max": 6.99, "n": 9, "data": "14/12/2026"}, {"cidade": "IBITINGA", "uf": "SP", "produto": "diesel", "media": 6.88, "min": 6.39, "max": 7.19, "n": 6, "data": "16/12/2026"}, {"cidade": "IBITINGA", "uf": "SP", "produto": "diesel_s10", "media": 7.33, "min": 6.39, "max": 7.69, "n": 8, "data": "16/12/2026"}, {"cidade": "IBITINGA", "uf": "SP", "produto": "etanol", "media": 4.3, "min": 3.99, "max": 4.59, "n": 8, "data": "16/12/2026"}, {"cidade": "IBITINGA", "uf": "SP", "produto": "gasolina", "media": 6.38, "min": 5.89, "max": 6.59, "n": 8, "data": "16/12/2026"}, {"cidade": "ICO", "uf": "CE", "produto": "diesel", "media": 7.89, "min": 7.79, "max": 7.99, "n": 3, "data": "16/12/2026"}, {"cidade": "ICO", "uf": "CE", "produto": "diesel_s10", "media": 7.89, "min": 7.78, "max": 7.99, "n": 5, "data": "16/12/2026"}, {"cidade": "ICO", "uf": "CE", "produto": "etanol", "media": 5.69, "min": 5.48, "max": 5.79, "n": 5, "data": "16/12/2026"}, {"cidade": "ICO", "uf": "CE", "produto": "gasolina", "media": 6.83, "min": 6.75, "max": 6.95, "n": 9, "data": "16/12/2026"}, {"cidade": "IGARASSU", "uf": "PE", "produto": "diesel_s10", "media": 6.64, "min": 6.59, "max": 6.79, "n": 7, "data": "16/12/2026"}, {"cidade": "IGARASSU", "uf": "PE", "produto": "etanol", "media": 4.95, "min": 4.93, "max": 4.95, "n": 7, "data": "16/12/2026"}, {"cidade": "IGARASSU", "uf": "PE", "produto": "gasolina", "media": 6.74, "min": 6.63, "max": 6.75, "n": 8, "data": "16/12/2026"}, {"cidade": "IGUATU", "uf": "CE", "produto": "diesel", "media": 7.16, "min": 6.99, "max": 7.29, "n": 3, "data": "14/12/2026"}, {"cidade": "IGUATU", "uf": "CE", "produto": "diesel_s10", "media": 7.19, "min": 6.99, "max": 7.39, "n": 9, "data": "14/12/2026"}, {"cidade": "IGUATU", "uf": "CE", "produto": "etanol", "media": 5.15, "min": 4.99, "max": 5.39, "n": 5, "data": "14/12/2026"}, {"cidade": "IGUATU", "uf": "CE", "produto": "gasolina", "media": 7.06, "min": 6.99, "max": 7.09, "n": 10, "data": "14/12/2026"}, {"cidade": "IJUI", "uf": "RS", "produto": "diesel", "media": 6.93, "min": 6.54, "max": 7.49, "n": 9, "data": "15/12/2026"}, {"cidade": "IJUI", "uf": "RS", "produto": "diesel_s10", "media": 7.07, "min": 6.64, "max": 7.49, "n": 8, "data": "15/12/2026"}, {"cidade": "IJUI", "uf": "RS", "produto": "etanol", "media": 5.41, "min": 4.99, "max": 5.83, "n": 2, "data": "15/12/2026"}, {"cidade": "IJUI", "uf": "RS", "produto": "gasolina", "media": 6.24, "min": 6.09, "max": 6.42, "n": 8, "data": "15/12/2026"}, {"cidade": "ILHEUS", "uf": "BA", "produto": "diesel", "media": 6.95, "min": 6.95, "max": 6.95, "n": 2, "data": "15/12/2026"}, {"cidade": "ILHEUS", "uf": "BA", "produto": "diesel_s10", "media": 6.99, "min": 6.99, "max": 6.99, "n": 3, "data": "16/12/2026"}, {"cidade": "ILHEUS", "uf": "BA", "produto": "etanol", "media": 4.73, "min": 4.67, "max": 4.99, "n": 7, "data": "16/12/2026"}, {"cidade": "ILHEUS", "uf": "BA", "produto": "gasolina", "media": 6.79, "min": 6.77, "max": 6.79, "n": 7, "data": "16/12/2026"}, {"cidade": "IMPERATRIZ", "uf": "MA", "produto": "diesel", "media": 6.83, "min": 6.69, "max": 6.99, "n": 7, "data": "14/12/2026"}, {"cidade": "IMPERATRIZ", "uf": "MA", "produto": "diesel_s10", "media": 6.96, "min": 6.66, "max": 7.49, "n": 12, "data": "14/12/2026"}, {"cidade": "IMPERATRIZ", "uf": "MA", "produto": "etanol", "media": 5.15, "min": 4.89, "max": 5.49, "n": 13, "data": "14/12/2026"}, {"cidade": "IMPERATRIZ", "uf": "MA", "produto": "gasolina", "media": 6.14, "min": 5.81, "max": 6.99, "n": 16, "data": "14/12/2026"}, {"cidade": "INDAIATUBA", "uf": "SP", "produto": "diesel", "media": 6.67, "min": 6.39, "max": 6.99, "n": 5, "data": "16/12/2026"}, {"cidade": "INDAIATUBA", "uf": "SP", "produto": "diesel_s10", "media": 7.07, "min": 6.67, "max": 7.49, "n": 9, "data": "16/12/2026"}, {"cidade": "INDAIATUBA", "uf": "SP", "produto": "etanol", "media": 4.2, "min": 3.74, "max": 4.39, "n": 12, "data": "16/12/2026"}, {"cidade": "INDAIATUBA", "uf": "SP", "produto": "gasolina", "media": 6.23, "min": 5.74, "max": 6.59, "n": 12, "data": "16/12/2026"}, {"cidade": "IPATINGA", "uf": "MG", "produto": "diesel", "media": 6.27, "min": 6.27, "max": 6.27, "n": 3, "data": "14/12/2026"}, {"cidade": "IPATINGA", "uf": "MG", "produto": "diesel_s10", "media": 6.79, "min": 6.77, "max": 6.87, "n": 4, "data": "14/12/2026"}, {"cidade": "IPATINGA", "uf": "MG", "produto": "etanol", "media": 4.46, "min": 4.19, "max": 4.59, "n": 6, "data": "14/12/2026"}, {"cidade": "IPATINGA", "uf": "MG", "produto": "gasolina", "media": 6.23, "min": 6.09, "max": 6.29, "n": 9, "data": "17/12/2026"}, {"cidade": "IPIRA", "uf": "BA", "produto": "diesel", "media": 6.46, "min": 6.46, "max": 6.46, "n": 1, "data": "16/12/2026"}, {"cidade": "IPIRA", "uf": "BA", "produto": "diesel_s10", "media": 6.51, "min": 6.51, "max": 6.51, "n": 1, "data": "16/12/2026"}, {"cidade": "IPIRA", "uf": "BA", "produto": "etanol", "media": 4.36, "min": 4.36, "max": 4.36, "n": 1, "data": "16/12/2026"}, {"cidade": "IPIRA", "uf": "BA", "produto": "gasolina", "media": 5.99, "min": 5.99, "max": 5.99, "n": 1, "data": "16/12/2026"}, {"cidade": "IRECE", "uf": "BA", "produto": "diesel", "media": 7.58, "min": 7.29, "max": 7.86, "n": 6, "data": "17/12/2026"}, {"cidade": "IRECE", "uf": "BA", "produto": "diesel_s10", "media": 7.66, "min": 7.39, "max": 8.09, "n": 7, "data": "17/12/2026"}, {"cidade": "IRECE", "uf": "BA", "produto": "etanol", "media": 4.55, "min": 4.35, "max": 4.7, "n": 5, "data": "17/12/2026"}, {"cidade": "IRECE", "uf": "BA", "produto": "gasolina", "media": 6.48, "min": 6.37, "max": 6.8, "n": 7, "data": "17/12/2026"}, {"cidade": "ITABAIANA", "uf": "SE", "produto": "diesel", "media": 6.79, "min": 6.69, "max": 7.27, "n": 6, "data": "15/12/2026"}, {"cidade": "ITABAIANA", "uf": "SE", "produto": "diesel_s10", "media": 6.77, "min": 6.77, "max": 6.77, "n": 7, "data": "15/12/2026"}, {"cidade": "ITABAIANA", "uf": "SE", "produto": "etanol", "media": 5.29, "min": 5.29, "max": 5.29, "n": 2, "data": "15/12/2026"}, {"cidade": "ITABAIANA", "uf": "SE", "produto": "gasolina", "media": 6.7, "min": 6.7, "max": 6.7, "n": 8, "data": "15/12/2026"}, {"cidade": "ITABORAI", "uf": "RJ", "produto": "diesel", "media": 7.11, "min": 6.69, "max": 7.89, "n": 9, "data": "14/12/2026"}, {"cidade": "ITABORAI", "uf": "RJ", "produto": "diesel_s10", "media": 7.32, "min": 6.99, "max": 7.99, "n": 10, "data": "14/12/2026"}, {"cidade": "ITABORAI", "uf": "RJ", "produto": "etanol", "media": 5.02, "min": 4.79, "max": 5.39, "n": 9, "data": "14/12/2026"}, {"cidade": "ITABORAI", "uf": "RJ", "produto": "gasolina", "media": 6.55, "min": 6.39, "max": 6.79, "n": 10, "data": "14/12/2026"}, {"cidade": "ITABUNA", "uf": "BA", "produto": "diesel", "media": 6.65, "min": 6.29, "max": 7.32, "n": 3, "data": "18/12/2026"}, {"cidade": "ITABUNA", "uf": "BA", "produto": "diesel_s10", "media": 6.69, "min": 6.35, "max": 7.33, "n": 3, "data": "18/12/2026"}, {"cidade": "ITABUNA", "uf": "BA", "produto": "etanol", "media": 4.54, "min": 4.43, "max": 4.73, "n": 4, "data": "18/12/2026"}, {"cidade": "ITABUNA", "uf": "BA", "produto": "gasolina", "media": 6.47, "min": 6.43, "max": 6.53, "n": 4, "data": "18/12/2026"}, {"cidade": "ITAJAI", "uf": "SC", "produto": "diesel", "media": 6.96, "min": 6.66, "max": 7.19, "n": 5, "data": "15/12/2026"}, {"cidade": "ITAJAI", "uf": "SC", "produto": "diesel_s10", "media": 7.29, "min": 6.99, "max": 7.59, "n": 11, "data": "15/12/2026"}, {"cidade": "ITAJAI", "uf": "SC", "produto": "etanol", "media": 4.57, "min": 4.28, "max": 4.69, "n": 13, "data": "15/12/2026"}, {"cidade": "ITAJAI", "uf": "SC", "produto": "gasolina", "media": 6.56, "min": 6.16, "max": 6.69, "n": 14, "data": "15/12/2026"}, {"cidade": "ITAJUBA", "uf": "MG", "produto": "diesel", "media": 6.9, "min": 6.89, "max": 6.93, "n": 3, "data": "17/12/2026"}, {"cidade": "ITAJUBA", "uf": "MG", "produto": "diesel_s10", "media": 7.09, "min": 6.86, "max": 7.44, "n": 6, "data": "17/12/2026"}, {"cidade": "ITAJUBA", "uf": "MG", "produto": "etanol", "media": 4.48, "min": 4.42, "max": 4.5, "n": 5, "data": "17/12/2026"}, {"cidade": "ITAJUBA", "uf": "MG", "produto": "gasolina", "media": 6.44, "min": 6.33, "max": 6.49, "n": 6, "data": "17/12/2026"}, {"cidade": "ITAMARAJU", "uf": "BA", "produto": "diesel", "media": 6.47, "min": 6.39, "max": 6.55, "n": 4, "data": "17/12/2026"}, {"cidade": "ITAMARAJU", "uf": "BA", "produto": "diesel_s10", "media": 6.73, "min": 6.44, "max": 7.39, "n": 4, "data": "17/12/2026"}, {"cidade": "ITAMARAJU", "uf": "BA", "produto": "etanol", "media": 4.72, "min": 4.44, "max": 4.99, "n": 6, "data": "17/12/2026"}, {"cidade": "ITAMARAJU", "uf": "BA", "produto": "gasolina", "media": 6.84, "min": 6.64, "max": 6.99, "n": 7, "data": "17/12/2026"}, {"cidade": "ITANHAEM", "uf": "SP", "produto": "diesel", "media": 7.69, "min": 7.69, "max": 7.69, "n": 3, "data": "15/12/2026"}, {"cidade": "ITANHAEM", "uf": "SP", "produto": "diesel_s10", "media": 7.71, "min": 7.29, "max": 7.99, "n": 5, "data": "15/12/2026"}, {"cidade": "ITANHAEM", "uf": "SP", "produto": "etanol", "media": 4.77, "min": 3.99, "max": 5.25, "n": 8, "data": "15/12/2026"}, {"cidade": "ITANHAEM", "uf": "SP", "produto": "gasolina", "media": 6.69, "min": 6.09, "max": 7.15, "n": 8, "data": "15/12/2026"}, {"cidade": "ITAPECERICA DA SERRA", "uf": "SP", "produto": "diesel", "media": 6.64, "min": 6.34, "max": 6.89, "n": 3, "data": "17/12/2026"}, {"cidade": "ITAPECERICA DA SERRA", "uf": "SP", "produto": "diesel_s10", "media": 7.05, "min": 6.73, "max": 7.39, "n": 8, "data": "17/12/2026"}, {"cidade": "ITAPECERICA DA SERRA", "uf": "SP", "produto": "etanol", "media": 4.26, "min": 4.09, "max": 4.49, "n": 8, "data": "17/12/2026"}, {"cidade": "ITAPECERICA DA SERRA", "uf": "SP", "produto": "gasolina", "media": 6.28, "min": 5.69, "max": 6.84, "n": 8, "data": "17/12/2026"}, {"cidade": "ITAPERUNA", "uf": "RJ", "produto": "diesel", "media": 7.07, "min": 6.89, "max": 7.59, "n": 5, "data": "16/12/2026"}, {"cidade": "ITAPERUNA", "uf": "RJ", "produto": "diesel_s10", "media": 7.62, "min": 7.59, "max": 7.69, "n": 4, "data": "16/12/2026"}, {"cidade": "ITAPERUNA", "uf": "RJ", "produto": "etanol", "media": 4.96, "min": 4.89, "max": 5.09, "n": 6, "data": "16/12/2026"}, {"cidade": "ITAPERUNA", "uf": "RJ", "produto": "gasolina", "media": 6.79, "min": 6.59, "max": 6.89, "n": 6, "data": "16/12/2026"}, {"cidade": "ITAPETININGA", "uf": "SP", "produto": "diesel", "media": 6.69, "min": 6.09, "max": 7.59, "n": 3, "data": "14/12/2026"}, {"cidade": "ITAPETININGA", "uf": "SP", "produto": "diesel_s10", "media": 6.83, "min": 6.09, "max": 7.69, "n": 9, "data": "15/12/2026"}, {"cidade": "ITAPETININGA", "uf": "SP", "produto": "etanol", "media": 4.26, "min": 3.64, "max": 4.79, "n": 10, "data": "15/12/2026"}, {"cidade": "ITAPETININGA", "uf": "SP", "produto": "gasolina", "media": 6.25, "min": 5.49, "max": 6.99, "n": 10, "data": "15/12/2026"}, {"cidade": "ITAPEVA", "uf": "SP", "produto": "diesel", "media": 6.83, "min": 6.6, "max": 7.59, "n": 5, "data": "14/12/2026"}, {"cidade": "ITAPEVA", "uf": "SP", "produto": "diesel_s10", "media": 6.89, "min": 6.59, "max": 7.59, "n": 6, "data": "14/12/2026"}, {"cidade": "ITAPEVA", "uf": "SP", "produto": "etanol", "media": 4.3, "min": 4.09, "max": 4.79, "n": 8, "data": "14/12/2026"}, {"cidade": "ITAPEVA", "uf": "SP", "produto": "gasolina", "media": 6.45, "min": 6.19, "max": 6.89, "n": 8, "data": "14/12/2026"}, {"cidade": "ITAPIPOCA", "uf": "CE", "produto": "diesel_s10", "media": 7.87, "min": 7.67, "max": 7.95, "n": 8, "data": "15/12/2026"}, {"cidade": "ITAPIPOCA", "uf": "CE", "produto": "etanol", "media": 5.58, "min": 5.48, "max": 5.88, "n": 9, "data": "15/12/2026"}, {"cidade": "ITAPIPOCA", "uf": "CE", "produto": "gasolina", "media": 7.19, "min": 7.18, "max": 7.2, "n": 8, "data": "15/12/2026"}, {"cidade": "ITAPIRA", "uf": "SP", "produto": "diesel", "media": 6.86, "min": 6.27, "max": 7.29, "n": 5, "data": "14/12/2026"}, {"cidade": "ITAPIRA", "uf": "SP", "produto": "diesel_s10", "media": 7.14, "min": 6.29, "max": 7.79, "n": 7, "data": "14/12/2026"}, {"cidade": "ITAPIRA", "uf": "SP", "produto": "etanol", "media": 4.43, "min": 4.09, "max": 4.79, "n": 8, "data": "14/12/2026"}, {"cidade": "ITAPIRA", "uf": "SP", "produto": "gasolina", "media": 6.62, "min": 6.09, "max": 6.99, "n": 8, "data": "14/12/2026"}, {"cidade": "ITAPOLIS", "uf": "SP", "produto": "diesel", "media": 6.93, "min": 6.75, "max": 7.09, "n": 4, "data": "17/12/2026"}, {"cidade": "ITAPOLIS", "uf": "SP", "produto": "diesel_s10", "media": 6.94, "min": 6.75, "max": 7.19, "n": 5, "data": "17/12/2026"}, {"cidade": "ITAPOLIS", "uf": "SP", "produto": "etanol", "media": 4.01, "min": 3.79, "max": 4.39, "n": 6, "data": "17/12/2026"}, {"cidade": "ITAPOLIS", "uf": "SP", "produto": "gasolina", "media": 6.08, "min": 5.79, "max": 6.59, "n": 6, "data": "17/12/2026"}, {"cidade": "ITAUNA", "uf": "MG", "produto": "diesel", "media": 6.59, "min": 6.49, "max": 6.79, "n": 3, "data": "17/12/2026"}, {"cidade": "ITAUNA", "uf": "MG", "produto": "diesel_s10", "media": 6.95, "min": 6.69, "max": 7.37, "n": 8, "data": "17/12/2026"}, {"cidade": "ITAUNA", "uf": "MG", "produto": "etanol", "media": 4.4, "min": 4.29, "max": 4.58, "n": 8, "data": "17/12/2026"}, {"cidade": "ITAUNA", "uf": "MG", "produto": "gasolina", "media": 6.25, "min": 6.09, "max": 6.29, "n": 8, "data": "17/12/2026"}, {"cidade": "ITU", "uf": "SP", "produto": "diesel", "media": 6.63, "min": 6.29, "max": 6.89, "n": 5, "data": "14/12/2026"}, {"cidade": "ITU", "uf": "SP", "produto": "diesel_s10", "media": 6.88, "min": 6.29, "max": 7.29, "n": 8, "data": "14/12/2026"}, {"cidade": "ITU", "uf": "SP", "produto": "etanol", "media": 4.12, "min": 3.79, "max": 4.39, "n": 9, "data": "14/12/2026"}, {"cidade": "ITU", "uf": "SP", "produto": "gasolina", "media": 6.25, "min": 5.59, "max": 6.69, "n": 10, "data": "16/12/2026"}, {"cidade": "ITUIUTABA", "uf": "MG", "produto": "diesel", "media": 6.65, "min": 6.39, "max": 6.89, "n": 6, "data": "16/12/2026"}, {"cidade": "ITUIUTABA", "uf": "MG", "produto": "diesel_s10", "media": 6.86, "min": 6.39, "max": 7.39, "n": 8, "data": "16/12/2026"}, {"cidade": "ITUIUTABA", "uf": "MG", "produto": "etanol", "media": 4.23, "min": 4.09, "max": 4.49, "n": 10, "data": "16/12/2026"}, {"cidade": "ITUIUTABA", "uf": "MG", "produto": "gasolina", "media": 6.1, "min": 5.99, "max": 6.39, "n": 10, "data": "16/12/2026"}, {"cidade": "ITUMBIARA", "uf": "GO", "produto": "diesel", "media": 6.25, "min": 6.09, "max": 6.49, "n": 8, "data": "15/12/2026"}, {"cidade": "ITUMBIARA", "uf": "GO", "produto": "diesel_s10", "media": 6.38, "min": 6.14, "max": 6.59, "n": 8, "data": "15/12/2026"}, {"cidade": "ITUMBIARA", "uf": "GO", "produto": "etanol", "media": 4.12, "min": 3.89, "max": 4.29, "n": 10, "data": "15/12/2026"}, {"cidade": "ITUMBIARA", "uf": "GO", "produto": "gasolina", "media": 6.11, "min": 5.65, "max": 6.27, "n": 10, "data": "15/12/2026"}, {"cidade": "JABOATAO DOS GUARARAPES", "uf": "PE", "produto": "diesel_s10", "media": 6.79, "min": 6.59, "max": 6.99, "n": 11, "data": "17/12/2026"}, {"cidade": "JABOATAO DOS GUARARAPES", "uf": "PE", "produto": "etanol", "media": 4.95, "min": 4.79, "max": 4.99, "n": 14, "data": "17/12/2026"}, {"cidade": "JABOATAO DOS GUARARAPES", "uf": "PE", "produto": "gasolina", "media": 6.75, "min": 6.59, "max": 6.79, "n": 14, "data": "17/12/2026"}, {"cidade": "JACAREI", "uf": "SP", "produto": "diesel", "media": 6.59, "min": 6.29, "max": 6.79, "n": 3, "data": "17/12/2026"}, {"cidade": "JACAREI", "uf": "SP", "produto": "diesel_s10", "media": 7.1, "min": 6.99, "max": 7.23, "n": 4, "data": "17/12/2026"}, {"cidade": "JACAREI", "uf": "SP", "produto": "etanol", "media": 4.16, "min": 3.99, "max": 4.29, "n": 12, "data": "17/12/2026"}, {"cidade": "JACAREI", "uf": "SP", "produto": "gasolina", "media": 6.15, "min": 5.96, "max": 6.59, "n": 12, "data": "17/12/2026"}, {"cidade": "JAGUAQUARA", "uf": "BA", "produto": "diesel", "media": 7.03, "min": 6.19, "max": 7.89, "n": 6, "data": "14/12/2026"}, {"cidade": "JAGUAQUARA", "uf": "BA", "produto": "diesel_s10", "media": 7.13, "min": 6.29, "max": 7.99, "n": 6, "data": "14/12/2026"}, {"cidade": "JAGUAQUARA", "uf": "BA", "produto": "etanol", "media": 4.6, "min": 4.22, "max": 5.59, "n": 6, "data": "14/12/2026"}, {"cidade": "JAGUAQUARA", "uf": "BA", "produto": "gasolina", "media": 6.36, "min": 6.19, "max": 6.59, "n": 7, "data": "14/12/2026"}, {"cidade": "JALES", "uf": "SP", "produto": "diesel", "media": 6.86, "min": 6.19, "max": 7.39, "n": 7, "data": "14/12/2026"}, {"cidade": "JALES", "uf": "SP", "produto": "diesel_s10", "media": 7.15, "min": 6.39, "max": 7.59, "n": 7, "data": "14/12/2026"}, {"cidade": "JALES", "uf": "SP", "produto": "etanol", "media": 4.1, "min": 3.97, "max": 4.29, "n": 8, "data": "14/12/2026"}, {"cidade": "JALES", "uf": "SP", "produto": "gasolina", "media": 6.46, "min": 5.99, "max": 6.79, "n": 7, "data": "14/12/2026"}, {"cidade": "JANAUBA", "uf": "MG", "produto": "diesel", "media": 7.0, "min": 6.59, "max": 7.59, "n": 5, "data": "14/12/2026"}, {"cidade": "JANAUBA", "uf": "MG", "produto": "diesel_s10", "media": 7.28, "min": 6.79, "max": 7.99, "n": 6, "data": "14/12/2026"}, {"cidade": "JANAUBA", "uf": "MG", "produto": "etanol", "media": 4.35, "min": 4.05, "max": 4.99, "n": 6, "data": "14/12/2026"}, {"cidade": "JANAUBA", "uf": "MG", "produto": "gasolina", "media": 6.13, "min": 5.85, "max": 6.99, "n": 6, "data": "14/12/2026"}, {"cidade": "JANUARIA", "uf": "MG", "produto": "diesel", "media": 7.0, "min": 6.95, "max": 7.09, "n": 8, "data": "14/12/2026"}, {"cidade": "JANUARIA", "uf": "MG", "produto": "diesel_s10", "media": 7.48, "min": 7.39, "max": 7.69, "n": 7, "data": "14/12/2026"}, {"cidade": "JANUARIA", "uf": "MG", "produto": "etanol", "media": 4.38, "min": 4.29, "max": 4.49, "n": 8, "data": "14/12/2026"}, {"cidade": "JANUARIA", "uf": "MG", "produto": "gasolina", "media": 6.49, "min": 6.47, "max": 6.49, "n": 8, "data": "14/12/2026"}, {"cidade": "JAU", "uf": "SP", "produto": "diesel", "media": 6.91, "min": 6.79, "max": 6.99, "n": 5, "data": "16/12/2026"}, {"cidade": "JAU", "uf": "SP", "produto": "diesel_s10", "media": 7.03, "min": 6.99, "max": 7.09, "n": 7, "data": "16/12/2026"}, {"cidade": "JAU", "uf": "SP", "produto": "etanol", "media": 4.18, "min": 3.99, "max": 4.29, "n": 10, "data": "16/12/2026"}, {"cidade": "JAU", "uf": "SP", "produto": "gasolina", "media": 6.5, "min": 6.39, "max": 6.65, "n": 10, "data": "16/12/2026"}, {"cidade": "JEQUIE", "uf": "BA", "produto": "diesel", "media": 7.31, "min": 6.59, "max": 8.49, "n": 8, "data": "14/12/2026"}, {"cidade": "JEQUIE", "uf": "BA", "produto": "diesel_s10", "media": 7.39, "min": 6.69, "max": 8.59, "n": 8, "data": "14/12/2026"}, {"cidade": "JEQUIE", "uf": "BA", "produto": "etanol", "media": 4.45, "min": 4.15, "max": 4.99, "n": 12, "data": "14/12/2026"}, {"cidade": "JEQUIE", "uf": "BA", "produto": "gasolina", "media": 6.54, "min": 6.4, "max": 6.99, "n": 12, "data": "14/12/2026"}, {"cidade": "JI-PARANA", "uf": "RO", "produto": "diesel", "media": 7.49, "min": 6.84, "max": 7.94, "n": 12, "data": "16/12/2026"}, {"cidade": "JI-PARANA", "uf": "RO", "produto": "diesel_s10", "media": 7.87, "min": 7.65, "max": 7.99, "n": 7, "data": "16/12/2026"}, {"cidade": "JI-PARANA", "uf": "RO", "produto": "etanol", "media": 5.04, "min": 4.87, "max": 5.34, "n": 4, "data": "16/12/2026"}, {"cidade": "JI-PARANA", "uf": "RO", "produto": "gasolina", "media": 7.27, "min": 7.14, "max": 7.96, "n": 12, "data": "16/12/2026"}, {"cidade": "JOAO MONLEVADE", "uf": "MG", "produto": "diesel", "media": 6.65, "min": 6.59, "max": 6.69, "n": 4, "data": "15/12/2026"}, {"cidade": "JOAO MONLEVADE", "uf": "MG", "produto": "diesel_s10", "media": 7.0, "min": 6.78, "max": 7.11, "n": 6, "data": "15/12/2026"}, {"cidade": "JOAO MONLEVADE", "uf": "MG", "produto": "etanol", "media": 4.52, "min": 4.47, "max": 4.69, "n": 8, "data": "15/12/2026"}, {"cidade": "JOAO MONLEVADE", "uf": "MG", "produto": "gasolina", "media": 6.29, "min": 6.19, "max": 6.35, "n": 8, "data": "15/12/2026"}, {"cidade": "JOAO PESSOA", "uf": "PB", "produto": "diesel", "media": 6.84, "min": 6.59, "max": 6.99, "n": 5, "data": "15/12/2026"}, {"cidade": "JOAO PESSOA", "uf": "PB", "produto": "diesel_s10", "media": 7.01, "min": 6.89, "max": 7.19, "n": 12, "data": "16/12/2026"}, {"cidade": "JOAO PESSOA", "uf": "PB", "produto": "etanol", "media": 4.32, "min": 4.26, "max": 4.49, "n": 16, "data": "16/12/2026"}, {"cidade": "JOAO PESSOA", "uf": "PB", "produto": "gasolina", "media": 6.2, "min": 6.16, "max": 6.29, "n": 19, "data": "16/12/2026"}, {"cidade": "JOINVILLE", "uf": "SC", "produto": "diesel", "media": 6.64, "min": 6.59, "max": 6.69, "n": 2, "data": "14/12/2026"}, {"cidade": "JOINVILLE", "uf": "SC", "produto": "diesel_s10", "media": 7.12, "min": 6.75, "max": 7.29, "n": 11, "data": "14/12/2026"}, {"cidade": "JOINVILLE", "uf": "SC", "produto": "etanol", "media": 4.45, "min": 4.27, "max": 4.59, "n": 16, "data": "14/12/2026"}, {"cidade": "JOINVILLE", "uf": "SC", "produto": "gasolina", "media": 5.93, "min": 5.75, "max": 6.29, "n": 19, "data": "14/12/2026"}, {"cidade": "JOSE BONIFACIO", "uf": "SP", "produto": "diesel", "media": 6.53, "min": 5.99, "max": 6.89, "n": 7, "data": "17/12/2026"}, {"cidade": "JOSE BONIFACIO", "uf": "SP", "produto": "diesel_s10", "media": 6.48, "min": 6.29, "max": 6.99, "n": 4, "data": "17/12/2026"}, {"cidade": "JOSE BONIFACIO", "uf": "SP", "produto": "etanol", "media": 4.11, "min": 3.89, "max": 4.29, "n": 8, "data": "17/12/2026"}, {"cidade": "JOSE BONIFACIO", "uf": "SP", "produto": "gasolina", "media": 6.28, "min": 5.99, "max": 6.49, "n": 7, "data": "17/12/2026"}, {"cidade": "JUAZEIRO", "uf": "BA", "produto": "diesel", "media": 6.97, "min": 6.65, "max": 7.3, "n": 2, "data": "14/12/2026"}, {"cidade": "JUAZEIRO", "uf": "BA", "produto": "diesel_s10", "media": 6.93, "min": 6.7, "max": 7.38, "n": 3, "data": "14/12/2026"}, {"cidade": "JUAZEIRO", "uf": "BA", "produto": "etanol", "media": 5.18, "min": 5.09, "max": 5.25, "n": 4, "data": "14/12/2026"}, {"cidade": "JUAZEIRO", "uf": "BA", "produto": "gasolina", "media": 6.92, "min": 6.84, "max": 6.99, "n": 4, "data": "14/12/2026"}, {"cidade": "JUAZEIRO DO NORTE", "uf": "CE", "produto": "diesel", "media": 7.04, "min": 6.99, "max": 7.09, "n": 2, "data": "15/12/2026"}, {"cidade": "JUAZEIRO DO NORTE", "uf": "CE", "produto": "diesel_s10", "media": 7.52, "min": 7.28, "max": 7.99, "n": 10, "data": "16/12/2026"}, {"cidade": "JUAZEIRO DO NORTE", "uf": "CE", "produto": "etanol", "media": 4.99, "min": 4.69, "max": 5.49, "n": 13, "data": "16/12/2026"}, {"cidade": "JUAZEIRO DO NORTE", "uf": "CE", "produto": "gasolina", "media": 6.33, "min": 6.3, "max": 6.35, "n": 15, "data": "16/12/2026"}, {"cidade": "JUIZ DE FORA", "uf": "MG", "produto": "diesel", "media": 6.67, "min": 6.19, "max": 6.79, "n": 7, "data": "15/12/2026"}, {"cidade": "JUIZ DE FORA", "uf": "MG", "produto": "diesel_s10", "media": 6.89, "min": 6.39, "max": 7.29, "n": 13, "data": "15/12/2026"}, {"cidade": "JUIZ DE FORA", "uf": "MG", "produto": "etanol", "media": 4.79, "min": 4.44, "max": 4.89, "n": 13, "data": "15/12/2026"}, {"cidade": "JUIZ DE FORA", "uf": "MG", "produto": "gasolina", "media": 6.68, "min": 6.09, "max": 6.79, "n": 17, "data": "15/12/2026"}, {"cidade": "JUNDIAI", "uf": "SP", "produto": "diesel", "media": 7.38, "min": 6.79, "max": 7.97, "n": 2, "data": "15/12/2026"}, {"cidade": "JUNDIAI", "uf": "SP", "produto": "diesel_s10", "media": 7.21, "min": 6.79, "max": 7.99, "n": 9, "data": "15/12/2026"}, {"cidade": "JUNDIAI", "uf": "SP", "produto": "etanol", "media": 4.2, "min": 3.97, "max": 4.58, "n": 16, "data": "15/12/2026"}, {"cidade": "JUNDIAI", "uf": "SP", "produto": "gasolina", "media": 6.38, "min": 5.98, "max": 6.89, "n": 16, "data": "15/12/2026"}, {"cidade": "LAGUNA", "uf": "SC", "produto": "diesel", "media": 6.91, "min": 6.69, "max": 7.27, "n": 4, "data": "14/12/2026"}, {"cidade": "LAGUNA", "uf": "SC", "produto": "diesel_s10", "media": 7.06, "min": 6.79, "max": 7.45, "n": 6, "data": "14/12/2026"}, {"cidade": "LAGUNA", "uf": "SC", "produto": "etanol", "media": 4.74, "min": 4.59, "max": 4.83, "n": 3, "data": "14/12/2026"}, {"cidade": "LAGUNA", "uf": "SC", "produto": "gasolina", "media": 6.5, "min": 6.09, "max": 6.99, "n": 5, "data": "14/12/2026"}, {"cidade": "LAJEADO", "uf": "RS", "produto": "diesel", "media": 6.67, "min": 6.47, "max": 6.89, "n": 5, "data": "17/12/2026"}, {"cidade": "LAJEADO", "uf": "RS", "produto": "diesel_s10", "media": 6.91, "min": 6.47, "max": 7.29, "n": 9, "data": "17/12/2026"}, {"cidade": "LAJEADO", "uf": "RS", "produto": "etanol", "media": 4.96, "min": 4.85, "max": 4.99, "n": 5, "data": "17/12/2026"}, {"cidade": "LAJEADO", "uf": "RS", "produto": "gasolina", "media": 6.0, "min": 5.97, "max": 6.09, "n": 10, "data": "17/12/2026"}, {"cidade": "LAJEDO", "uf": "PE", "produto": "diesel_s10", "media": 6.57, "min": 6.29, "max": 6.79, "n": 6, "data": "18/12/2026"}, {"cidade": "LAJEDO", "uf": "PE", "produto": "etanol", "media": 5.2, "min": 4.58, "max": 6.49, "n": 4, "data": "18/12/2026"}, {"cidade": "LAJEDO", "uf": "PE", "produto": "gasolina", "media": 5.94, "min": 5.85, "max": 5.99, "n": 6, "data": "18/12/2026"}, {"cidade": "LAVRAS", "uf": "MG", "produto": "diesel_s10", "media": 7.03, "min": 6.85, "max": 7.39, "n": 4, "data": "17/12/2026"}, {"cidade": "LAVRAS", "uf": "MG", "produto": "etanol", "media": 4.47, "min": 4.29, "max": 4.69, "n": 8, "data": "17/12/2026"}, {"cidade": "LAVRAS", "uf": "MG", "produto": "gasolina", "media": 6.22, "min": 5.78, "max": 6.39, "n": 10, "data": "17/12/2026"}, {"cidade": "LEME", "uf": "SP", "produto": "diesel", "media": 6.49, "min": 6.19, "max": 6.79, "n": 2, "data": "15/12/2026"}, {"cidade": "LEME", "uf": "SP", "produto": "diesel_s10", "media": 6.66, "min": 6.27, "max": 6.99, "n": 4, "data": "15/12/2026"}, {"cidade": "LEME", "uf": "SP", "produto": "etanol", "media": 4.3, "min": 4.17, "max": 4.59, "n": 8, "data": "15/12/2026"}, {"cidade": "LEME", "uf": "SP", "produto": "gasolina", "media": 6.41, "min": 6.17, "max": 6.89, "n": 8, "data": "15/12/2026"}, {"cidade": "LEOPOLDINA", "uf": "MG", "produto": "diesel", "media": 6.58, "min": 6.27, "max": 6.79, "n": 4, "data": "17/12/2026"}, {"cidade": "LEOPOLDINA", "uf": "MG", "produto": "diesel_s10", "media": 6.73, "min": 6.47, "max": 6.89, "n": 5, "data": "17/12/2026"}, {"cidade": "LEOPOLDINA", "uf": "MG", "produto": "etanol", "media": 4.83, "min": 4.59, "max": 4.89, "n": 8, "data": "17/12/2026"}, {"cidade": "LEOPOLDINA", "uf": "MG", "produto": "gasolina", "media": 6.81, "min": 6.49, "max": 6.89, "n": 8, "data": "17/12/2026"}, {"cidade": "LIMEIRA", "uf": "SP", "produto": "diesel", "media": 6.76, "min": 6.17, "max": 7.59, "n": 11, "data": "14/12/2026"}, {"cidade": "LIMEIRA", "uf": "SP", "produto": "diesel_s10", "media": 7.1, "min": 6.27, "max": 7.79, "n": 12, "data": "14/12/2026"}, {"cidade": "LIMEIRA", "uf": "SP", "produto": "etanol", "media": 4.38, "min": 3.97, "max": 5.09, "n": 14, "data": "14/12/2026"}, {"cidade": "LIMEIRA", "uf": "SP", "produto": "gasolina", "media": 6.45, "min": 5.97, "max": 6.99, "n": 14, "data": "14/12/2026"}, {"cidade": "LIMOEIRO DO NORTE", "uf": "CE", "produto": "diesel", "media": 7.76, "min": 7.74, "max": 7.79, "n": 3, "data": "14/12/2026"}, {"cidade": "LIMOEIRO DO NORTE", "uf": "CE", "produto": "diesel_s10", "media": 7.65, "min": 7.37, "max": 7.99, "n": 10, "data": "14/12/2026"}, {"cidade": "LIMOEIRO DO NORTE", "uf": "CE", "produto": "etanol", "media": 5.4, "min": 5.09, "max": 5.69, "n": 9, "data": "14/12/2026"}, {"cidade": "LIMOEIRO DO NORTE", "uf": "CE", "produto": "gasolina", "media": 6.63, "min": 6.45, "max": 6.79, "n": 11, "data": "14/12/2026"}, {"cidade": "LINHARES", "uf": "ES", "produto": "diesel", "media": 6.59, "min": 6.59, "max": 6.59, "n": 3, "data": "15/12/2026"}, {"cidade": "LINHARES", "uf": "ES", "produto": "etanol", "media": 4.92, "min": 4.69, "max": 4.99, "n": 4, "data": "15/12/2026"}, {"cidade": "LINHARES", "uf": "ES", "produto": "gasolina", "media": 6.69, "min": 6.69, "max": 6.69, "n": 6, "data": "15/12/2026"}, {"cidade": "LINS", "uf": "SP", "produto": "diesel", "media": 6.65, "min": 6.29, "max": 6.79, "n": 4, "data": "14/12/2026"}, {"cidade": "LINS", "uf": "SP", "produto": "diesel_s10", "media": 6.93, "min": 6.29, "max": 7.19, "n": 8, "data": "14/12/2026"}, {"cidade": "LINS", "uf": "SP", "produto": "etanol", "media": 4.01, "min": 3.84, "max": 4.09, "n": 10, "data": "14/12/2026"}, {"cidade": "LINS", "uf": "SP", "produto": "gasolina", "media": 6.2, "min": 5.73, "max": 6.59, "n": 10, "data": "14/12/2026"}, {"cidade": "LONDRINA", "uf": "PR", "produto": "diesel", "media": 6.86, "min": 6.69, "max": 7.19, "n": 7, "data": "16/12/2026"}, {"cidade": "LONDRINA", "uf": "PR", "produto": "diesel_s10", "media": 7.58, "min": 6.99, "max": 8.68, "n": 10, "data": "16/12/2026"}, {"cidade": "LONDRINA", "uf": "PR", "produto": "etanol", "media": 4.21, "min": 3.75, "max": 4.89, "n": 16, "data": "16/12/2026"}, {"cidade": "LONDRINA", "uf": "PR", "produto": "gasolina", "media": 6.4, "min": 5.77, "max": 7.38, "n": 17, "data": "16/12/2026"}, {"cidade": "LORENA", "uf": "SP", "produto": "diesel", "media": 6.79, "min": 6.79, "max": 6.79, "n": 1, "data": "15/12/2026"}, {"cidade": "LORENA", "uf": "SP", "produto": "diesel_s10", "media": 7.24, "min": 6.79, "max": 7.59, "n": 3, "data": "15/12/2026"}, {"cidade": "LORENA", "uf": "SP", "produto": "etanol", "media": 4.43, "min": 4.05, "max": 4.89, "n": 8, "data": "15/12/2026"}, {"cidade": "LORENA", "uf": "SP", "produto": "gasolina", "media": 6.47, "min": 6.05, "max": 6.88, "n": 8, "data": "15/12/2026"}, {"cidade": "LUZIANIA", "uf": "GO", "produto": "diesel", "media": 6.75, "min": 6.4, "max": 7.19, "n": 7, "data": "17/12/2026"}, {"cidade": "LUZIANIA", "uf": "GO", "produto": "diesel_s10", "media": 6.83, "min": 6.49, "max": 7.29, "n": 7, "data": "17/12/2026"}, {"cidade": "LUZIANIA", "uf": "GO", "produto": "etanol", "media": 4.46, "min": 4.29, "max": 4.55, "n": 10, "data": "17/12/2026"}, {"cidade": "LUZIANIA", "uf": "GO", "produto": "gasolina", "media": 6.46, "min": 6.29, "max": 6.55, "n": 10, "data": "17/12/2026"}, {"cidade": "MACAE", "uf": "RJ", "produto": "diesel", "media": 7.58, "min": 7.5, "max": 7.65, "n": 4, "data": "18/12/2026"}, {"cidade": "MACAE", "uf": "RJ", "produto": "diesel_s10", "media": 7.69, "min": 7.49, "max": 7.79, "n": 6, "data": "18/12/2026"}, {"cidade": "MACAE", "uf": "RJ", "produto": "etanol", "media": 5.32, "min": 5.27, "max": 5.49, "n": 7, "data": "18/12/2026"}, {"cidade": "MACAE", "uf": "RJ", "produto": "gasolina", "media": 6.81, "min": 6.69, "max": 6.99, "n": 9, "data": "18/12/2026"}, {"cidade": "MACEIO", "uf": "AL", "produto": "diesel_s10", "media": 7.12, "min": 6.98, "max": 7.29, "n": 7, "data": "14/12/2026"}, {"cidade": "MACEIO", "uf": "AL", "produto": "etanol", "media": 4.85, "min": 4.84, "max": 4.93, "n": 16, "data": "14/12/2026"}, {"cidade": "MACEIO", "uf": "AL", "produto": "gasolina", "media": 6.46, "min": 6.44, "max": 6.59, "n": 19, "data": "14/12/2026"}, {"cidade": "MANACAPURU", "uf": "AM", "produto": "diesel", "media": 7.21, "min": 6.99, "max": 7.89, "n": 4, "data": "17/12/2026"}, {"cidade": "MANACAPURU", "uf": "AM", "produto": "diesel_s10", "media": 7.2, "min": 6.99, "max": 8.05, "n": 7, "data": "17/12/2026"}, {"cidade": "MANACAPURU", "uf": "AM", "produto": "etanol", "media": 4.69, "min": 4.48, "max": 5.1, "n": 7, "data": "17/12/2026"}, {"cidade": "MANACAPURU", "uf": "AM", "produto": "gasolina", "media": 6.36, "min": 6.25, "max": 6.79, "n": 8, "data": "17/12/2026"}, {"cidade": "MANAUS", "uf": "AM", "produto": "diesel", "media": 6.83, "min": 6.59, "max": 6.99, "n": 5, "data": "16/12/2026"}, {"cidade": "MANAUS", "uf": "AM", "produto": "diesel_s10", "media": 6.99, "min": 6.59, "max": 7.39, "n": 21, "data": "16/12/2026"}, {"cidade": "MANAUS", "uf": "AM", "produto": "etanol", "media": 4.65, "min": 4.39, "max": 4.99, "n": 24, "data": "16/12/2026"}, {"cidade": "MANAUS", "uf": "AM", "produto": "gasolina", "media": 6.38, "min": 5.97, "max": 6.79, "n": 39, "data": "16/12/2026"}, {"cidade": "MARABA", "uf": "PA", "produto": "diesel", "media": 7.06, "min": 6.74, "max": 7.81, "n": 7, "data": "17/12/2026"}, {"cidade": "MARABA", "uf": "PA", "produto": "diesel_s10", "media": 7.05, "min": 6.94, "max": 7.27, "n": 7, "data": "17/12/2026"}, {"cidade": "MARABA", "uf": "PA", "produto": "etanol", "media": 4.81, "min": 4.49, "max": 5.1, "n": 8, "data": "17/12/2026"}, {"cidade": "MARABA", "uf": "PA", "produto": "gasolina", "media": 6.41, "min": 6.14, "max": 6.69, "n": 11, "data": "17/12/2026"}, {"cidade": "MARILIA", "uf": "SP", "produto": "diesel", "media": 6.46, "min": 6.19, "max": 6.99, "n": 3, "data": "17/12/2026"}, {"cidade": "MARILIA", "uf": "SP", "produto": "diesel_s10", "media": 6.59, "min": 5.99, "max": 7.19, "n": 5, "data": "17/12/2026"}, {"cidade": "MARILIA", "uf": "SP", "produto": "etanol", "media": 3.86, "min": 3.69, "max": 4.09, "n": 5, "data": "17/12/2026"}, {"cidade": "MARILIA", "uf": "SP", "produto": "gasolina", "media": 5.76, "min": 5.29, "max": 6.39, "n": 5, "data": "17/12/2026"}, {"cidade": "MARINGA", "uf": "PR", "produto": "diesel", "media": 6.59, "min": 6.29, "max": 6.99, "n": 5, "data": "17/12/2026"}, {"cidade": "MARINGA", "uf": "PR", "produto": "diesel_s10", "media": 6.96, "min": 6.59, "max": 7.59, "n": 10, "data": "17/12/2026"}, {"cidade": "MARINGA", "uf": "PR", "produto": "etanol", "media": 4.41, "min": 4.09, "max": 4.59, "n": 17, "data": "17/12/2026"}, {"cidade": "MARINGA", "uf": "PR", "produto": "gasolina", "media": 6.91, "min": 5.99, "max": 6.99, "n": 17, "data": "17/12/2026"}, {"cidade": "MATAO", "uf": "SP", "produto": "diesel", "media": 6.94, "min": 6.47, "max": 7.43, "n": 4, "data": "16/12/2026"}, {"cidade": "MATAO", "uf": "SP", "produto": "diesel_s10", "media": 7.06, "min": 6.75, "max": 7.45, "n": 7, "data": "16/12/2026"}, {"cidade": "MATAO", "uf": "SP", "produto": "etanol", "media": 4.0, "min": 3.97, "max": 4.25, "n": 8, "data": "16/12/2026"}, {"cidade": "MATAO", "uf": "SP", "produto": "gasolina", "media": 5.93, "min": 5.87, "max": 6.38, "n": 8, "data": "16/12/2026"}, {"cidade": "MAUA", "uf": "SP", "produto": "diesel", "media": 7.19, "min": 6.28, "max": 7.59, "n": 4, "data": "16/12/2026"}, {"cidade": "MAUA", "uf": "SP", "produto": "diesel_s10", "media": 7.2, "min": 6.38, "max": 7.69, "n": 6, "data": "16/12/2026"}, {"cidade": "MAUA", "uf": "SP", "produto": "etanol", "media": 4.39, "min": 3.88, "max": 4.69, "n": 10, "data": "16/12/2026"}, {"cidade": "MAUA", "uf": "SP", "produto": "gasolina", "media": 6.43, "min": 5.66, "max": 6.99, "n": 11, "data": "16/12/2026"}, {"cidade": "MINEIROS", "uf": "GO", "produto": "diesel", "media": 6.78, "min": 6.39, "max": 6.99, "n": 8, "data": "14/12/2026"}, {"cidade": "MINEIROS", "uf": "GO", "produto": "diesel_s10", "media": 6.83, "min": 6.49, "max": 7.19, "n": 7, "data": "14/12/2026"}, {"cidade": "MINEIROS", "uf": "GO", "produto": "etanol", "media": 4.43, "min": 4.27, "max": 4.49, "n": 7, "data": "14/12/2026"}, {"cidade": "MINEIROS", "uf": "GO", "produto": "gasolina", "media": 6.3, "min": 6.22, "max": 6.39, "n": 8, "data": "14/12/2026"}, {"cidade": "MOCOCA", "uf": "SP", "produto": "diesel", "media": 6.72, "min": 6.09, "max": 7.29, "n": 6, "data": "16/12/2026"}, {"cidade": "MOCOCA", "uf": "SP", "produto": "diesel_s10", "media": 6.89, "min": 6.09, "max": 7.29, "n": 6, "data": "16/12/2026"}, {"cidade": "MOCOCA", "uf": "SP", "produto": "etanol", "media": 4.51, "min": 4.36, "max": 4.59, "n": 8, "data": "16/12/2026"}, {"cidade": "MOCOCA", "uf": "SP", "produto": "gasolina", "media": 6.67, "min": 6.56, "max": 6.74, "n": 8, "data": "16/12/2026"}, {"cidade": "MOGI DAS CRUZES", "uf": "SP", "produto": "diesel", "media": 6.94, "min": 6.59, "max": 7.19, "n": 5, "data": "14/12/2026"}, {"cidade": "MOGI DAS CRUZES", "uf": "SP", "produto": "diesel_s10", "media": 7.25, "min": 6.79, "max": 7.44, "n": 8, "data": "14/12/2026"}, {"cidade": "MOGI DAS CRUZES", "uf": "SP", "produto": "etanol", "media": 4.24, "min": 3.99, "max": 4.59, "n": 17, "data": "14/12/2026"}, {"cidade": "MOGI DAS CRUZES", "uf": "SP", "produto": "gasolina", "media": 6.47, "min": 5.89, "max": 6.99, "n": 17, "data": "14/12/2026"}, {"cidade": "MOGI GUACU", "uf": "SP", "produto": "diesel", "media": 6.79, "min": 6.29, "max": 7.49, "n": 4, "data": "17/12/2026"}, {"cidade": "MOGI GUACU", "uf": "SP", "produto": "diesel_s10", "media": 7.1, "min": 6.49, "max": 7.49, "n": 7, "data": "17/12/2026"}, {"cidade": "MOGI GUACU", "uf": "SP", "produto": "etanol", "media": 4.25, "min": 3.99, "max": 4.69, "n": 9, "data": "17/12/2026"}, {"cidade": "MOGI GUACU", "uf": "SP", "produto": "gasolina", "media": 6.36, "min": 5.99, "max": 6.69, "n": 9, "data": "17/12/2026"}, {"cidade": "MOGI MIRIM", "uf": "SP", "produto": "diesel", "media": 6.53, "min": 6.09, "max": 6.99, "n": 5, "data": "15/12/2026"}, {"cidade": "MOGI MIRIM", "uf": "SP", "produto": "diesel_s10", "media": 6.77, "min": 6.24, "max": 7.19, "n": 7, "data": "15/12/2026"}, {"cidade": "MOGI MIRIM", "uf": "SP", "produto": "etanol", "media": 4.21, "min": 3.95, "max": 4.39, "n": 8, "data": "15/12/2026"}, {"cidade": "MOGI MIRIM", "uf": "SP", "produto": "gasolina", "media": 6.16, "min": 5.78, "max": 6.49, "n": 8, "data": "15/12/2026"}, {"cidade": "MONTE ALTO", "uf": "SP", "produto": "diesel", "media": 6.99, "min": 6.69, "max": 7.29, "n": 4, "data": "15/12/2026"}, {"cidade": "MONTE ALTO", "uf": "SP", "produto": "diesel_s10", "media": 7.01, "min": 6.59, "max": 7.68, "n": 6, "data": "15/12/2026"}, {"cidade": "MONTE ALTO", "uf": "SP", "produto": "etanol", "media": 4.21, "min": 4.07, "max": 4.38, "n": 8, "data": "15/12/2026"}, {"cidade": "MONTE ALTO", "uf": "SP", "produto": "gasolina", "media": 6.51, "min": 5.99, "max": 6.79, "n": 7, "data": "15/12/2026"}, {"cidade": "MONTE CARMELO", "uf": "MG", "produto": "diesel", "media": 6.55, "min": 6.49, "max": 6.63, "n": 3, "data": "16/12/2026"}, {"cidade": "MONTE CARMELO", "uf": "MG", "produto": "diesel_s10", "media": 6.87, "min": 6.64, "max": 6.99, "n": 3, "data": "16/12/2026"}, {"cidade": "MONTE CARMELO", "uf": "MG", "produto": "etanol", "media": 4.26, "min": 3.95, "max": 4.49, "n": 8, "data": "16/12/2026"}, {"cidade": "MONTE CARMELO", "uf": "MG", "produto": "gasolina", "media": 6.07, "min": 5.89, "max": 6.29, "n": 7, "data": "16/12/2026"}, {"cidade": "MONTES CLAROS", "uf": "MG", "produto": "diesel", "media": 6.48, "min": 5.97, "max": 6.99, "n": 12, "data": "17/12/2026"}, {"cidade": "MONTES CLAROS", "uf": "MG", "produto": "diesel_s10", "media": 6.8, "min": 6.26, "max": 7.39, "n": 10, "data": "17/12/2026"}, {"cidade": "MONTES CLAROS", "uf": "MG", "produto": "etanol", "media": 4.36, "min": 4.15, "max": 4.49, "n": 13, "data": "17/12/2026"}, {"cidade": "MONTES CLAROS", "uf": "MG", "produto": "gasolina", "media": 6.31, "min": 5.99, "max": 6.46, "n": 14, "data": "17/12/2026"}, {"cidade": "MORRINHOS", "uf": "GO", "produto": "diesel", "media": 6.55, "min": 6.09, "max": 6.89, "n": 7, "data": "17/12/2026"}, {"cidade": "MORRINHOS", "uf": "GO", "produto": "diesel_s10", "media": 6.59, "min": 6.19, "max": 6.89, "n": 5, "data": "17/12/2026"}, {"cidade": "MORRINHOS", "uf": "GO", "produto": "etanol", "media": 3.8, "min": 3.69, "max": 3.99, "n": 7, "data": "17/12/2026"}, {"cidade": "MORRINHOS", "uf": "GO", "produto": "gasolina", "media": 6.12, "min": 6.09, "max": 6.29, "n": 7, "data": "17/12/2026"}, {"cidade": "MURIAE", "uf": "MG", "produto": "diesel", "media": 6.79, "min": 6.79, "max": 6.79, "n": 3, "data": "17/12/2026"}, {"cidade": "MURIAE", "uf": "MG", "produto": "diesel_s10", "media": 6.87, "min": 6.79, "max": 6.89, "n": 4, "data": "17/12/2026"}, {"cidade": "MURIAE", "uf": "MG", "produto": "etanol", "media": 4.89, "min": 4.87, "max": 4.89, "n": 8, "data": "17/12/2026"}, {"cidade": "MURIAE", "uf": "MG", "produto": "gasolina", "media": 6.79, "min": 6.77, "max": 6.8, "n": 8, "data": "17/12/2026"}, {"cidade": "NATAL", "uf": "RN", "produto": "diesel", "media": 7.1, "min": 6.79, "max": 7.39, "n": 7, "data": "16/12/2026"}, {"cidade": "NATAL", "uf": "RN", "produto": "diesel_s10", "media": 7.13, "min": 6.69, "max": 7.98, "n": 17, "data": "16/12/2026"}, {"cidade": "NATAL", "uf": "RN", "produto": "etanol", "media": 4.64, "min": 4.39, "max": 4.99, "n": 18, "data": "16/12/2026"}, {"cidade": "NATAL", "uf": "RN", "produto": "gasolina", "media": 6.01, "min": 5.87, "max": 6.49, "n": 18, "data": "16/12/2026"}, {"cidade": "NILOPOLIS", "uf": "RJ", "produto": "diesel_s10", "media": 7.46, "min": 7.19, "max": 7.99, "n": 4, "data": "18/12/2026"}, {"cidade": "NILOPOLIS", "uf": "RJ", "produto": "etanol", "media": 4.84, "min": 4.77, "max": 4.98, "n": 7, "data": "18/12/2026"}, {"cidade": "NILOPOLIS", "uf": "RJ", "produto": "gasolina", "media": 6.45, "min": 6.39, "max": 6.49, "n": 7, "data": "18/12/2026"}, {"cidade": "NITEROI", "uf": "RJ", "produto": "diesel", "media": 7.14, "min": 6.89, "max": 7.39, "n": 2, "data": "14/12/2026"}, {"cidade": "NITEROI", "uf": "RJ", "produto": "diesel_s10", "media": 6.99, "min": 6.69, "max": 7.49, "n": 12, "data": "16/12/2026"}, {"cidade": "NITEROI", "uf": "RJ", "produto": "etanol", "media": 4.86, "min": 4.64, "max": 4.99, "n": 16, "data": "16/12/2026"}, {"cidade": "NITEROI", "uf": "RJ", "produto": "gasolina", "media": 6.48, "min": 6.29, "max": 6.69, "n": 16, "data": "16/12/2026"}, {"cidade": "NOSSA SENHORA DO SOCORRO", "uf": "SE", "produto": "diesel", "media": 6.82, "min": 6.69, "max": 6.95, "n": 2, "data": "14/12/2026"}, {"cidade": "NOSSA SENHORA DO SOCORRO", "uf": "SE", "produto": "diesel_s10", "media": 7.1, "min": 6.79, "max": 7.49, "n": 7, "data": "14/12/2026"}, {"cidade": "NOSSA SENHORA DO SOCORRO", "uf": "SE", "produto": "etanol", "media": 5.15, "min": 5.1, "max": 5.2, "n": 7, "data": "17/12/2026"}, {"cidade": "NOSSA SENHORA DO SOCORRO", "uf": "SE", "produto": "gasolina", "media": 6.88, "min": 6.82, "max": 6.92, "n": 8, "data": "17/12/2026"}, {"cidade": "NOVA FRIBURGO", "uf": "RJ", "produto": "diesel", "media": 7.33, "min": 6.95, "max": 7.89, "n": 5, "data": "14/12/2026"}, {"cidade": "NOVA FRIBURGO", "uf": "RJ", "produto": "diesel_s10", "media": 7.44, "min": 6.69, "max": 7.99, "n": 4, "data": "14/12/2026"}, {"cidade": "NOVA FRIBURGO", "uf": "RJ", "produto": "etanol", "media": 5.05, "min": 4.83, "max": 5.19, "n": 9, "data": "14/12/2026"}, {"cidade": "NOVA FRIBURGO", "uf": "RJ", "produto": "gasolina", "media": 7.03, "min": 6.74, "max": 7.25, "n": 11, "data": "14/12/2026"}, {"cidade": "NOVA LIMA", "uf": "MG", "produto": "diesel_s10", "media": 6.91, "min": 6.59, "max": 7.19, "n": 7, "data": "17/12/2026"}, {"cidade": "NOVA LIMA", "uf": "MG", "produto": "etanol", "media": 4.49, "min": 4.38, "max": 4.69, "n": 8, "data": "17/12/2026"}, {"cidade": "NOVA LIMA", "uf": "MG", "produto": "gasolina", "media": 6.37, "min": 6.25, "max": 6.69, "n": 8, "data": "17/12/2026"}, {"cidade": "NOVO HAMBURGO", "uf": "RS", "produto": "diesel", "media": 6.35, "min": 6.29, "max": 6.49, "n": 5, "data": "18/12/2026"}, {"cidade": "NOVO HAMBURGO", "uf": "RS", "produto": "diesel_s10", "media": 6.65, "min": 6.45, "max": 7.09, "n": 10, "data": "18/12/2026"}, {"cidade": "NOVO HAMBURGO", "uf": "RS", "produto": "etanol", "media": 4.72, "min": 4.49, "max": 4.99, "n": 9, "data": "18/12/2026"}, {"cidade": "NOVO HAMBURGO", "uf": "RS", "produto": "gasolina", "media": 6.43, "min": 6.19, "max": 6.49, "n": 12, "data": "18/12/2026"}, {"cidade": "OLIMPIA", "uf": "SP", "produto": "diesel", "media": 7.22, "min": 6.46, "max": 7.99, "n": 2, "data": "16/12/2026"}, {"cidade": "OLIMPIA", "uf": "SP", "produto": "diesel_s10", "media": 7.41, "min": 6.64, "max": 8.19, "n": 2, "data": "16/12/2026"}, {"cidade": "OLIMPIA", "uf": "SP", "produto": "etanol", "media": 4.09, "min": 3.99, "max": 4.39, "n": 6, "data": "18/12/2026"}, {"cidade": "OLIMPIA", "uf": "SP", "produto": "gasolina", "media": 6.29, "min": 6.04, "max": 6.99, "n": 6, "data": "18/12/2026"}, {"cidade": "OLINDA", "uf": "PE", "produto": "diesel_s10", "media": 7.07, "min": 6.58, "max": 7.49, "n": 6, "data": "15/12/2026"}, {"cidade": "OLINDA", "uf": "PE", "produto": "etanol", "media": 4.94, "min": 4.93, "max": 4.95, "n": 10, "data": "15/12/2026"}, {"cidade": "OLINDA", "uf": "PE", "produto": "gasolina", "media": 6.74, "min": 6.73, "max": 6.75, "n": 10, "data": "15/12/2026"}, {"cidade": "OSASCO", "uf": "SP", "produto": "diesel", "media": 6.77, "min": 6.39, "max": 7.29, "n": 4, "data": "14/12/2026"}, {"cidade": "OSASCO", "uf": "SP", "produto": "diesel_s10", "media": 7.17, "min": 6.79, "max": 7.79, "n": 12, "data": "14/12/2026"}, {"cidade": "OSASCO", "uf": "SP", "produto": "etanol", "media": 4.22, "min": 3.98, "max": 4.59, "n": 19, "data": "14/12/2026"}, {"cidade": "OSASCO", "uf": "SP", "produto": "gasolina", "media": 6.32, "min": 5.87, "max": 6.59, "n": 19, "data": "14/12/2026"}, {"cidade": "OSORIO", "uf": "RS", "produto": "diesel", "media": 6.68, "min": 6.29, "max": 6.99, "n": 5, "data": "16/12/2026"}, {"cidade": "OSORIO", "uf": "RS", "produto": "diesel_s10", "media": 6.9, "min": 6.49, "max": 7.49, "n": 7, "data": "16/12/2026"}, {"cidade": "OSORIO", "uf": "RS", "produto": "etanol", "media": 4.7, "min": 4.49, "max": 4.99, "n": 5, "data": "16/12/2026"}, {"cidade": "OSORIO", "uf": "RS", "produto": "gasolina", "media": 6.04, "min": 5.89, "max": 6.25, "n": 9, "data": "16/12/2026"}, {"cidade": "OURINHOS", "uf": "SP", "produto": "diesel", "media": 6.74, "min": 6.49, "max": 6.99, "n": 2, "data": "17/12/2026"}, {"cidade": "OURINHOS", "uf": "SP", "produto": "diesel_s10", "media": 7.0, "min": 6.29, "max": 7.99, "n": 5, "data": "18/12/2026"}, {"cidade": "OURINHOS", "uf": "SP", "produto": "etanol", "media": 4.4, "min": 3.94, "max": 4.99, "n": 8, "data": "18/12/2026"}, {"cidade": "OURINHOS", "uf": "SP", "produto": "gasolina", "media": 6.49, "min": 5.75, "max": 6.99, "n": 8, "data": "18/12/2026"}, {"cidade": "OURO PRETO", "uf": "MG", "produto": "diesel", "media": 7.01, "min": 6.84, "max": 7.19, "n": 3, "data": "16/12/2026"}, {"cidade": "OURO PRETO", "uf": "MG", "produto": "diesel_s10", "media": 7.23, "min": 7.09, "max": 7.29, "n": 4, "data": "16/12/2026"}, {"cidade": "OURO PRETO", "uf": "MG", "produto": "etanol", "media": 4.43, "min": 4.37, "max": 4.59, "n": 5, "data": "15/12/2026"}, {"cidade": "OURO PRETO", "uf": "MG", "produto": "gasolina", "media": 6.26, "min": 6.19, "max": 6.28, "n": 6, "data": "16/12/2026"}, {"cidade": "PALMAS", "uf": "TO", "produto": "diesel", "media": 7.31, "min": 6.69, "max": 7.79, "n": 5, "data": "17/12/2026"}, {"cidade": "PALMAS", "uf": "TO", "produto": "diesel_s10", "media": 7.24, "min": 6.69, "max": 7.97, "n": 13, "data": "18/12/2026"}, {"cidade": "PALMAS", "uf": "TO", "produto": "etanol", "media": 5.04, "min": 4.88, "max": 5.49, "n": 14, "data": "18/12/2026"}, {"cidade": "PALMAS", "uf": "TO", "produto": "gasolina", "media": 7.06, "min": 6.89, "max": 7.29, "n": 14, "data": "18/12/2026"}, {"cidade": "PALMEIRA DOS INDIOS", "uf": "AL", "produto": "diesel", "media": 7.65, "min": 7.65, "max": 7.65, "n": 1, "data": "16/12/2026"}, {"cidade": "PALMEIRA DOS INDIOS", "uf": "AL", "produto": "diesel_s10", "media": 7.31, "min": 7.19, "max": 7.56, "n": 4, "data": "16/12/2026"}, {"cidade": "PALMEIRA DOS INDIOS", "uf": "AL", "produto": "etanol", "media": 4.8, "min": 4.69, "max": 4.88, "n": 6, "data": "16/12/2026"}, {"cidade": "PALMEIRA DOS INDIOS", "uf": "AL", "produto": "gasolina", "media": 6.29, "min": 6.25, "max": 6.37, "n": 8, "data": "16/12/2026"}, {"cidade": "PARA DE MINAS", "uf": "MG", "produto": "diesel", "media": 6.63, "min": 6.39, "max": 6.99, "n": 7, "data": "15/12/2026"}, {"cidade": "PARA DE MINAS", "uf": "MG", "produto": "diesel_s10", "media": 6.98, "min": 6.74, "max": 7.29, "n": 6, "data": "15/12/2026"}, {"cidade": "PARA DE MINAS", "uf": "MG", "produto": "etanol", "media": 4.44, "min": 4.39, "max": 4.69, "n": 6, "data": "15/12/2026"}, {"cidade": "PARA DE MINAS", "uf": "MG", "produto": "gasolina", "media": 6.31, "min": 6.27, "max": 6.39, "n": 8, "data": "15/12/2026"}, {"cidade": "PARACATU", "uf": "MG", "produto": "diesel", "media": 6.64, "min": 6.49, "max": 6.8, "n": 4, "data": "16/12/2026"}, {"cidade": "PARACATU", "uf": "MG", "produto": "diesel_s10", "media": 6.87, "min": 6.59, "max": 6.99, "n": 6, "data": "16/12/2026"}, {"cidade": "PARACATU", "uf": "MG", "produto": "etanol", "media": 4.27, "min": 4.19, "max": 4.59, "n": 6, "data": "16/12/2026"}, {"cidade": "PARACATU", "uf": "MG", "produto": "gasolina", "media": 6.19, "min": 6.09, "max": 6.34, "n": 6, "data": "16/12/2026"}, {"cidade": "PARAGOMINAS", "uf": "PA", "produto": "diesel", "media": 6.8, "min": 6.55, "max": 7.05, "n": 2, "data": "17/12/2026"}, {"cidade": "PARAGOMINAS", "uf": "PA", "produto": "diesel_s10", "media": 7.14, "min": 6.78, "max": 7.49, "n": 6, "data": "17/12/2026"}, {"cidade": "PARAGOMINAS", "uf": "PA", "produto": "etanol", "media": 5.1, "min": 4.8, "max": 5.35, "n": 3, "data": "17/12/2026"}, {"cidade": "PARAGOMINAS", "uf": "PA", "produto": "gasolina", "media": 6.88, "min": 6.59, "max": 7.28, "n": 7, "data": "17/12/2026"}, {"cidade": "PARAGUACU PAULISTA", "uf": "SP", "produto": "diesel", "media": 6.42, "min": 5.89, "max": 6.97, "n": 3, "data": "17/12/2026"}, {"cidade": "PARAGUACU PAULISTA", "uf": "SP", "produto": "diesel_s10", "media": 6.84, "min": 6.19, "max": 7.67, "n": 5, "data": "17/12/2026"}, {"cidade": "PARAGUACU PAULISTA", "uf": "SP", "produto": "etanol", "media": 4.04, "min": 3.87, "max": 4.57, "n": 7, "data": "17/12/2026"}, {"cidade": "PARAGUACU PAULISTA", "uf": "SP", "produto": "gasolina", "media": 5.98, "min": 5.67, "max": 6.87, "n": 7, "data": "17/12/2026"}, {"cidade": "PARAISO DO TOCANTINS", "uf": "TO", "produto": "diesel", "media": 6.76, "min": 6.75, "max": 6.78, "n": 3, "data": "17/12/2026"}, {"cidade": "PARAISO DO TOCANTINS", "uf": "TO", "produto": "diesel_s10", "media": 6.76, "min": 6.75, "max": 6.78, "n": 3, "data": "17/12/2026"}, {"cidade": "PARAISO DO TOCANTINS", "uf": "TO", "produto": "etanol", "media": 4.99, "min": 4.99, "max": 4.99, "n": 1, "data": "17/12/2026"}, {"cidade": "PARAISO DO TOCANTINS", "uf": "TO", "produto": "gasolina", "media": 6.89, "min": 6.89, "max": 6.89, "n": 3, "data": "17/12/2026"}, {"cidade": "PARANAGUA", "uf": "PR", "produto": "diesel", "media": 6.49, "min": 6.49, "max": 6.49, "n": 1, "data": "16/12/2026"}, {"cidade": "PARANAGUA", "uf": "PR", "produto": "diesel_s10", "media": 7.9, "min": 7.69, "max": 8.12, "n": 2, "data": "16/12/2026"}, {"cidade": "PARANAGUA", "uf": "PR", "produto": "etanol", "media": 4.09, "min": 4.09, "max": 4.09, "n": 1, "data": "16/12/2026"}, {"cidade": "PARANAGUA", "uf": "PR", "produto": "gasolina", "media": 6.49, "min": 6.29, "max": 6.69, "n": 2, "data": "16/12/2026"}, {"cidade": "PARANAVAI", "uf": "PR", "produto": "diesel", "media": 6.96, "min": 6.19, "max": 7.39, "n": 4, "data": "17/12/2026"}, {"cidade": "PARANAVAI", "uf": "PR", "produto": "diesel_s10", "media": 7.27, "min": 6.59, "max": 7.77, "n": 5, "data": "17/12/2026"}, {"cidade": "PARANAVAI", "uf": "PR", "produto": "etanol", "media": 4.15, "min": 3.89, "max": 4.49, "n": 8, "data": "17/12/2026"}, {"cidade": "PARANAVAI", "uf": "PR", "produto": "gasolina", "media": 6.43, "min": 5.89, "max": 6.69, "n": 5, "data": "17/12/2026"}, {"cidade": "PARAUAPEBAS", "uf": "PA", "produto": "diesel", "media": 7.55, "min": 6.99, "max": 8.08, "n": 4, "data": "15/12/2026"}, {"cidade": "PARAUAPEBAS", "uf": "PA", "produto": "diesel_s10", "media": 7.53, "min": 7.19, "max": 7.77, "n": 10, "data": "15/12/2026"}, {"cidade": "PARAUAPEBAS", "uf": "PA", "produto": "etanol", "media": 4.96, "min": 4.67, "max": 5.49, "n": 10, "data": "15/12/2026"}, {"cidade": "PARAUAPEBAS", "uf": "PA", "produto": "gasolina", "media": 6.68, "min": 6.35, "max": 7.18, "n": 13, "data": "15/12/2026"}, {"cidade": "PARINTINS", "uf": "AM", "produto": "diesel_s10", "media": 8.49, "min": 8.29, "max": 8.99, "n": 7, "data": "14/12/2026"}, {"cidade": "PARINTINS", "uf": "AM", "produto": "gasolina", "media": 8.99, "min": 8.99, "max": 8.99, "n": 7, "data": "14/12/2026"}, {"cidade": "PARNAIBA", "uf": "PI", "produto": "diesel", "media": 6.96, "min": 6.79, "max": 7.09, "n": 7, "data": "16/12/2026"}, {"cidade": "PARNAIBA", "uf": "PI", "produto": "diesel_s10", "media": 7.14, "min": 6.79, "max": 7.79, "n": 8, "data": "16/12/2026"}, {"cidade": "PARNAIBA", "uf": "PI", "produto": "etanol", "media": 4.58, "min": 4.49, "max": 4.89, "n": 8, "data": "16/12/2026"}, {"cidade": "PARNAIBA", "uf": "PI", "produto": "gasolina", "media": 6.09, "min": 5.85, "max": 6.49, "n": 12, "data": "16/12/2026"}, {"cidade": "PARNAMIRIM", "uf": "RN", "produto": "diesel", "media": 6.99, "min": 6.99, "max": 6.99, "n": 2, "data": "16/12/2026"}, {"cidade": "PARNAMIRIM", "uf": "RN", "produto": "diesel_s10", "media": 6.99, "min": 6.99, "max": 6.99, "n": 1, "data": "16/12/2026"}, {"cidade": "PARNAMIRIM", "uf": "RN", "produto": "etanol", "media": 4.37, "min": 4.37, "max": 4.37, "n": 2, "data": "16/12/2026"}, {"cidade": "PARNAMIRIM", "uf": "RN", "produto": "gasolina", "media": 5.78, "min": 5.78, "max": 5.78, "n": 2, "data": "16/12/2026"}, {"cidade": "PASSO FUNDO", "uf": "RS", "produto": "diesel", "media": 6.71, "min": 6.54, "max": 6.99, "n": 6, "data": "17/12/2026"}, {"cidade": "PASSO FUNDO", "uf": "RS", "produto": "diesel_s10", "media": 6.97, "min": 6.79, "max": 7.29, "n": 9, "data": "17/12/2026"}, {"cidade": "PASSO FUNDO", "uf": "RS", "produto": "etanol", "media": 4.96, "min": 4.69, "max": 5.29, "n": 6, "data": "17/12/2026"}, {"cidade": "PASSO FUNDO", "uf": "RS", "produto": "gasolina", "media": 6.34, "min": 5.96, "max": 6.49, "n": 11, "data": "17/12/2026"}, {"cidade": "PASSOS", "uf": "MG", "produto": "diesel", "media": 6.55, "min": 6.39, "max": 6.79, "n": 8, "data": "17/12/2026"}, {"cidade": "PASSOS", "uf": "MG", "produto": "diesel_s10", "media": 6.92, "min": 6.59, "max": 7.49, "n": 9, "data": "17/12/2026"}, {"cidade": "PASSOS", "uf": "MG", "produto": "etanol", "media": 4.21, "min": 3.99, "max": 4.69, "n": 10, "data": "17/12/2026"}, {"cidade": "PASSOS", "uf": "MG", "produto": "gasolina", "media": 6.05, "min": 5.89, "max": 6.79, "n": 10, "data": "17/12/2026"}, {"cidade": "PATO BRANCO", "uf": "PR", "produto": "diesel", "media": 7.19, "min": 7.19, "max": 7.19, "n": 2, "data": "15/12/2026"}, {"cidade": "PATO BRANCO", "uf": "PR", "produto": "diesel_s10", "media": 7.44, "min": 7.09, "max": 7.89, "n": 4, "data": "15/12/2026"}, {"cidade": "PATO BRANCO", "uf": "PR", "produto": "etanol", "media": 4.44, "min": 4.29, "max": 4.59, "n": 8, "data": "15/12/2026"}, {"cidade": "PATO BRANCO", "uf": "PR", "produto": "gasolina", "media": 6.43, "min": 6.39, "max": 6.49, "n": 8, "data": "15/12/2026"}, {"cidade": "PATOS", "uf": "PB", "produto": "diesel", "media": 7.04, "min": 6.74, "max": 7.29, "n": 7, "data": "15/12/2026"}, {"cidade": "PATOS", "uf": "PB", "produto": "diesel_s10", "media": 7.36, "min": 7.19, "max": 7.79, "n": 7, "data": "15/12/2026"}, {"cidade": "PATOS", "uf": "PB", "produto": "etanol", "media": 4.81, "min": 4.59, "max": 5.25, "n": 7, "data": "15/12/2026"}, {"cidade": "PATOS", "uf": "PB", "produto": "gasolina", "media": 6.21, "min": 5.99, "max": 6.55, "n": 9, "data": "15/12/2026"}, {"cidade": "PATROCINIO", "uf": "MG", "produto": "diesel", "media": 6.88, "min": 6.59, "max": 7.29, "n": 8, "data": "16/12/2026"}, {"cidade": "PATROCINIO", "uf": "MG", "produto": "diesel_s10", "media": 7.1, "min": 6.59, "max": 7.59, "n": 7, "data": "16/12/2026"}, {"cidade": "PATROCINIO", "uf": "MG", "produto": "etanol", "media": 4.64, "min": 4.19, "max": 4.89, "n": 8, "data": "16/12/2026"}, {"cidade": "PATROCINIO", "uf": "MG", "produto": "gasolina", "media": 6.51, "min": 6.29, "max": 6.89, "n": 8, "data": "16/12/2026"}, {"cidade": "PAULINIA", "uf": "SP", "produto": "diesel", "media": 6.66, "min": 6.39, "max": 7.09, "n": 3, "data": "17/12/2026"}, {"cidade": "PAULINIA", "uf": "SP", "produto": "diesel_s10", "media": 6.92, "min": 6.69, "max": 7.09, "n": 4, "data": "17/12/2026"}, {"cidade": "PAULINIA", "uf": "SP", "produto": "etanol", "media": 4.17, "min": 4.09, "max": 4.19, "n": 9, "data": "17/12/2026"}, {"cidade": "PAULINIA", "uf": "SP", "produto": "gasolina", "media": 6.2, "min": 5.89, "max": 6.59, "n": 9, "data": "17/12/2026"}, {"cidade": "PAULISTA", "uf": "PE", "produto": "diesel_s10", "media": 6.68, "min": 6.55, "max": 6.99, "n": 9, "data": "17/12/2026"}, {"cidade": "PAULISTA", "uf": "PE", "produto": "etanol", "media": 4.95, "min": 4.92, "max": 4.95, "n": 9, "data": "17/12/2026"}, {"cidade": "PAULISTA", "uf": "PE", "produto": "gasolina", "media": 6.75, "min": 6.71, "max": 6.75, "n": 9, "data": "17/12/2026"}, {"cidade": "PAULO AFONSO", "uf": "BA", "produto": "diesel", "media": 7.07, "min": 6.97, "max": 7.38, "n": 4, "data": "17/12/2026"}, {"cidade": "PAULO AFONSO", "uf": "BA", "produto": "diesel_s10", "media": 6.95, "min": 6.95, "max": 6.95, "n": 2, "data": "17/12/2026"}, {"cidade": "PAULO AFONSO", "uf": "BA", "produto": "etanol", "media": 4.87, "min": 4.73, "max": 4.98, "n": 6, "data": "17/12/2026"}, {"cidade": "PAULO AFONSO", "uf": "BA", "produto": "gasolina", "media": 6.32, "min": 6.28, "max": 6.34, "n": 8, "data": "17/12/2026"}, {"cidade": "PELOTAS", "uf": "RS", "produto": "diesel", "media": 6.97, "min": 6.54, "max": 7.19, "n": 11, "data": "15/12/2026"}, {"cidade": "PELOTAS", "uf": "RS", "produto": "diesel_s10", "media": 7.12, "min": 6.89, "max": 7.29, "n": 14, "data": "16/12/2026"}, {"cidade": "PELOTAS", "uf": "RS", "produto": "etanol", "media": 4.95, "min": 4.79, "max": 4.99, "n": 7, "data": "16/12/2026"}, {"cidade": "PELOTAS", "uf": "RS", "produto": "gasolina", "media": 6.54, "min": 6.44, "max": 6.89, "n": 17, "data": "16/12/2026"}, {"cidade": "PETROLINA", "uf": "PE", "produto": "diesel", "media": 7.12, "min": 7.08, "max": 7.29, "n": 7, "data": "15/12/2026"}, {"cidade": "PETROLINA", "uf": "PE", "produto": "diesel_s10", "media": 7.14, "min": 7.08, "max": 7.68, "n": 15, "data": "15/12/2026"}, {"cidade": "PETROLINA", "uf": "PE", "produto": "etanol", "media": 5.09, "min": 5.04, "max": 5.19, "n": 16, "data": "15/12/2026"}, {"cidade": "PETROLINA", "uf": "PE", "produto": "gasolina", "media": 6.89, "min": 6.82, "max": 6.99, "n": 17, "data": "15/12/2026"}, {"cidade": "PETROPOLIS", "uf": "RJ", "produto": "diesel", "media": 6.94, "min": 6.94, "max": 6.94, "n": 1, "data": "15/12/2026"}, {"cidade": "PETROPOLIS", "uf": "RJ", "produto": "diesel_s10", "media": 7.56, "min": 7.14, "max": 7.99, "n": 2, "data": "15/12/2026"}, {"cidade": "PETROPOLIS", "uf": "RJ", "produto": "etanol", "media": 5.29, "min": 5.29, "max": 5.29, "n": 3, "data": "15/12/2026"}, {"cidade": "PETROPOLIS", "uf": "RJ", "produto": "gasolina", "media": 7.07, "min": 7.07, "max": 7.08, "n": 3, "data": "15/12/2026"}, {"cidade": "PICOS", "uf": "PI", "produto": "diesel", "media": 7.18, "min": 6.99, "max": 7.3, "n": 5, "data": "17/12/2026"}, {"cidade": "PICOS", "uf": "PI", "produto": "diesel_s10", "media": 7.23, "min": 6.86, "max": 7.65, "n": 7, "data": "17/12/2026"}, {"cidade": "PICOS", "uf": "PI", "produto": "etanol", "media": 5.02, "min": 4.6, "max": 5.4, "n": 4, "data": "17/12/2026"}, {"cidade": "PICOS", "uf": "PI", "produto": "gasolina", "media": 6.26, "min": 6.17, "max": 6.32, "n": 10, "data": "17/12/2026"}, {"cidade": "PIMENTA BUENO", "uf": "RO", "produto": "diesel", "media": 7.02, "min": 6.99, "max": 7.15, "n": 5, "data": "14/12/2026"}, {"cidade": "PIMENTA BUENO", "uf": "RO", "produto": "diesel_s10", "media": 7.29, "min": 7.24, "max": 7.59, "n": 7, "data": "14/12/2026"}, {"cidade": "PIMENTA BUENO", "uf": "RO", "produto": "etanol", "media": 5.49, "min": 5.49, "max": 5.49, "n": 6, "data": "14/12/2026"}, {"cidade": "PIMENTA BUENO", "uf": "RO", "produto": "gasolina", "media": 7.41, "min": 7.39, "max": 7.47, "n": 8, "data": "14/12/2026"}, {"cidade": "PINHEIRO", "uf": "MA", "produto": "diesel", "media": 7.52, "min": 7.19, "max": 8.39, "n": 6, "data": "14/12/2026"}, {"cidade": "PINHEIRO", "uf": "MA", "produto": "diesel_s10", "media": 7.64, "min": 7.25, "max": 8.39, "n": 6, "data": "14/12/2026"}, {"cidade": "PINHEIRO", "uf": "MA", "produto": "etanol", "media": 5.53, "min": 5.29, "max": 5.65, "n": 3, "data": "14/12/2026"}, {"cidade": "PINHEIRO", "uf": "MA", "produto": "gasolina", "media": 6.98, "min": 6.85, "max": 7.54, "n": 7, "data": "14/12/2026"}, {"cidade": "PIRACICABA", "uf": "SP", "produto": "diesel", "media": 6.7, "min": 6.49, "max": 6.99, "n": 8, "data": "14/12/2026"}, {"cidade": "PIRACICABA", "uf": "SP", "produto": "diesel_s10", "media": 6.86, "min": 5.99, "max": 7.49, "n": 9, "data": "14/12/2026"}, {"cidade": "PIRACICABA", "uf": "SP", "produto": "etanol", "media": 4.14, "min": 3.59, "max": 4.59, "n": 16, "data": "14/12/2026"}, {"cidade": "PIRACICABA", "uf": "SP", "produto": "gasolina", "media": 6.22, "min": 5.39, "max": 6.89, "n": 16, "data": "14/12/2026"}, {"cidade": "PIRASSUNUNGA", "uf": "SP", "produto": "diesel", "media": 6.59, "min": 6.59, "max": 6.59, "n": 1, "data": "14/12/2026"}, {"cidade": "PIRASSUNUNGA", "uf": "SP", "produto": "diesel_s10", "media": 6.94, "min": 6.37, "max": 7.49, "n": 4, "data": "14/12/2026"}, {"cidade": "PIRASSUNUNGA", "uf": "SP", "produto": "etanol", "media": 4.13, "min": 3.99, "max": 4.29, "n": 7, "data": "14/12/2026"}, {"cidade": "PIRASSUNUNGA", "uf": "SP", "produto": "gasolina", "media": 6.35, "min": 6.25, "max": 6.49, "n": 7, "data": "14/12/2026"}, {"cidade": "PIRIPIRI", "uf": "PI", "produto": "diesel", "media": 7.74, "min": 7.45, "max": 7.95, "n": 5, "data": "15/12/2026"}, {"cidade": "PIRIPIRI", "uf": "PI", "produto": "diesel_s10", "media": 7.72, "min": 7.49, "max": 7.99, "n": 6, "data": "16/12/2026"}, {"cidade": "PIRIPIRI", "uf": "PI", "produto": "etanol", "media": 4.97, "min": 4.9, "max": 4.99, "n": 4, "data": "16/12/2026"}, {"cidade": "PIRIPIRI", "uf": "PI", "produto": "gasolina", "media": 6.3, "min": 5.99, "max": 6.89, "n": 8, "data": "16/12/2026"}, {"cidade": "POA", "uf": "SP", "produto": "diesel", "media": 7.19, "min": 7.19, "max": 7.19, "n": 1, "data": "14/12/2026"}, {"cidade": "POA", "uf": "SP", "produto": "diesel_s10", "media": 7.63, "min": 7.19, "max": 8.09, "n": 5, "data": "14/12/2026"}, {"cidade": "POA", "uf": "SP", "produto": "etanol", "media": 4.4, "min": 4.09, "max": 4.79, "n": 8, "data": "14/12/2026"}, {"cidade": "POA", "uf": "SP", "produto": "gasolina", "media": 6.69, "min": 6.19, "max": 6.99, "n": 8, "data": "14/12/2026"}, {"cidade": "POCOES", "uf": "BA", "produto": "diesel", "media": 6.27, "min": 6.17, "max": 6.75, "n": 7, "data": "17/12/2026"}, {"cidade": "POCOES", "uf": "BA", "produto": "diesel_s10", "media": 6.19, "min": 6.18, "max": 6.19, "n": 5, "data": "17/12/2026"}, {"cidade": "POCOES", "uf": "BA", "produto": "etanol", "media": 4.43, "min": 4.37, "max": 4.6, "n": 8, "data": "17/12/2026"}, {"cidade": "POCOES", "uf": "BA", "produto": "gasolina", "media": 6.22, "min": 6.1, "max": 6.39, "n": 8, "data": "17/12/2026"}, {"cidade": "POCOS DE CALDAS", "uf": "MG", "produto": "diesel", "media": 6.89, "min": 6.79, "max": 7.0, "n": 6, "data": "16/12/2026"}, {"cidade": "POCOS DE CALDAS", "uf": "MG", "produto": "diesel_s10", "media": 7.19, "min": 6.39, "max": 7.69, "n": 9, "data": "16/12/2026"}, {"cidade": "POCOS DE CALDAS", "uf": "MG", "produto": "etanol", "media": 4.38, "min": 4.09, "max": 4.59, "n": 10, "data": "16/12/2026"}, {"cidade": "POCOS DE CALDAS", "uf": "MG", "produto": "gasolina", "media": 6.51, "min": 6.09, "max": 6.69, "n": 10, "data": "16/12/2026"}, {"cidade": "PONTA GROSSA", "uf": "PR", "produto": "diesel", "media": 6.59, "min": 6.19, "max": 6.79, "n": 9, "data": "17/12/2026"}, {"cidade": "PONTA GROSSA", "uf": "PR", "produto": "diesel_s10", "media": 6.91, "min": 6.69, "max": 7.29, "n": 15, "data": "17/12/2026"}, {"cidade": "PONTA GROSSA", "uf": "PR", "produto": "etanol", "media": 4.25, "min": 3.99, "max": 4.49, "n": 16, "data": "17/12/2026"}, {"cidade": "PONTA GROSSA", "uf": "PR", "produto": "gasolina", "media": 6.1, "min": 5.94, "max": 6.39, "n": 16, "data": "17/12/2026"}, {"cidade": "PONTA PORA", "uf": "MS", "produto": "diesel", "media": 7.17, "min": 6.99, "max": 7.49, "n": 6, "data": "17/12/2026"}, {"cidade": "PONTA PORA", "uf": "MS", "produto": "diesel_s10", "media": 7.54, "min": 7.28, "max": 7.79, "n": 4, "data": "17/12/2026"}, {"cidade": "PONTA PORA", "uf": "MS", "produto": "etanol", "media": 4.29, "min": 4.25, "max": 4.33, "n": 5, "data": "17/12/2026"}, {"cidade": "PONTA PORA", "uf": "MS", "produto": "gasolina", "media": 6.6, "min": 6.29, "max": 6.89, "n": 6, "data": "17/12/2026"}, {"cidade": "PORTO ALEGRE", "uf": "RS", "produto": "diesel", "media": 6.86, "min": 6.79, "max": 6.96, "n": 8, "data": "16/12/2026"}, {"cidade": "PORTO ALEGRE", "uf": "RS", "produto": "diesel_s10", "media": 6.83, "min": 6.39, "max": 7.19, "n": 10, "data": "16/12/2026"}, {"cidade": "PORTO ALEGRE", "uf": "RS", "produto": "etanol", "media": 4.83, "min": 4.36, "max": 6.16, "n": 25, "data": "16/12/2026"}, {"cidade": "PORTO ALEGRE", "uf": "RS", "produto": "gasolina", "media": 6.24, "min": 5.94, "max": 6.49, "n": 36, "data": "16/12/2026"}, {"cidade": "PORTO FERREIRA", "uf": "SP", "produto": "diesel", "media": 6.95, "min": 6.65, "max": 7.5, "n": 4, "data": "15/12/2026"}, {"cidade": "PORTO FERREIRA", "uf": "SP", "produto": "diesel_s10", "media": 7.29, "min": 6.79, "max": 7.89, "n": 6, "data": "15/12/2026"}, {"cidade": "PORTO FERREIRA", "uf": "SP", "produto": "etanol", "media": 4.46, "min": 4.17, "max": 4.92, "n": 7, "data": "15/12/2026"}, {"cidade": "PORTO FERREIRA", "uf": "SP", "produto": "gasolina", "media": 6.71, "min": 6.51, "max": 6.99, "n": 7, "data": "15/12/2026"}, {"cidade": "PORTO NACIONAL", "uf": "TO", "produto": "diesel", "media": 6.6, "min": 6.29, "max": 6.99, "n": 8, "data": "15/12/2026"}, {"cidade": "PORTO NACIONAL", "uf": "TO", "produto": "diesel_s10", "media": 6.6, "min": 6.29, "max": 6.99, "n": 5, "data": "15/12/2026"}, {"cidade": "PORTO NACIONAL", "uf": "TO", "produto": "etanol", "media": 4.72, "min": 4.4, "max": 4.99, "n": 5, "data": "15/12/2026"}, {"cidade": "PORTO NACIONAL", "uf": "TO", "produto": "gasolina", "media": 6.59, "min": 6.38, "max": 6.89, "n": 8, "data": "15/12/2026"}, {"cidade": "PORTO SEGURO", "uf": "BA", "produto": "diesel", "media": 7.96, "min": 7.89, "max": 7.99, "n": 3, "data": "17/12/2026"}, {"cidade": "PORTO SEGURO", "uf": "BA", "produto": "diesel_s10", "media": 7.91, "min": 7.29, "max": 8.09, "n": 5, "data": "17/12/2026"}, {"cidade": "PORTO SEGURO", "uf": "BA", "produto": "etanol", "media": 4.69, "min": 4.59, "max": 4.75, "n": 4, "data": "17/12/2026"}, {"cidade": "PORTO SEGURO", "uf": "BA", "produto": "gasolina", "media": 6.61, "min": 6.49, "max": 6.69, "n": 5, "data": "17/12/2026"}, {"cidade": "PORTO VELHO", "uf": "RO", "produto": "diesel", "media": 7.33, "min": 6.76, "max": 8.24, "n": 10, "data": "14/12/2026"}, {"cidade": "PORTO VELHO", "uf": "RO", "produto": "diesel_s10", "media": 7.4, "min": 6.93, "max": 8.29, "n": 17, "data": "14/12/2026"}, {"cidade": "PORTO VELHO", "uf": "RO", "produto": "etanol", "media": 5.11, "min": 4.88, "max": 5.99, "n": 14, "data": "14/12/2026"}, {"cidade": "PORTO VELHO", "uf": "RO", "produto": "gasolina", "media": 7.47, "min": 6.99, "max": 8.29, "n": 19, "data": "14/12/2026"}, {"cidade": "PRAIA GRANDE", "uf": "SP", "produto": "diesel", "media": 6.59, "min": 6.59, "max": 6.59, "n": 1, "data": "14/12/2026"}, {"cidade": "PRAIA GRANDE", "uf": "SP", "produto": "diesel_s10", "media": 7.43, "min": 6.69, "max": 8.29, "n": 10, "data": "14/12/2026"}, {"cidade": "PRAIA GRANDE", "uf": "SP", "produto": "etanol", "media": 4.77, "min": 4.09, "max": 5.29, "n": 13, "data": "14/12/2026"}, {"cidade": "PRAIA GRANDE", "uf": "SP", "produto": "gasolina", "media": 6.77, "min": 5.99, "max": 7.19, "n": 13, "data": "14/12/2026"}, {"cidade": "PRESIDENTE DUTRA", "uf": "MA", "produto": "diesel", "media": 6.99, "min": 6.7, "max": 7.43, "n": 7, "data": "17/12/2026"}, {"cidade": "PRESIDENTE DUTRA", "uf": "MA", "produto": "diesel_s10", "media": 7.03, "min": 6.7, "max": 7.45, "n": 9, "data": "17/12/2026"}, {"cidade": "PRESIDENTE DUTRA", "uf": "MA", "produto": "etanol", "media": 5.41, "min": 5.39, "max": 5.45, "n": 3, "data": "17/12/2026"}, {"cidade": "PRESIDENTE DUTRA", "uf": "MA", "produto": "gasolina", "media": 6.52, "min": 6.3, "max": 6.78, "n": 11, "data": "17/12/2026"}, {"cidade": "PRESIDENTE PRUDENTE", "uf": "SP", "produto": "diesel", "media": 6.94, "min": 6.59, "max": 7.39, "n": 7, "data": "14/12/2026"}, {"cidade": "PRESIDENTE PRUDENTE", "uf": "SP", "produto": "diesel_s10", "media": 7.1, "min": 6.79, "max": 7.37, "n": 10, "data": "14/12/2026"}, {"cidade": "PRESIDENTE PRUDENTE", "uf": "SP", "produto": "etanol", "media": 3.99, "min": 3.79, "max": 4.39, "n": 16, "data": "14/12/2026"}, {"cidade": "PRESIDENTE PRUDENTE", "uf": "SP", "produto": "gasolina", "media": 6.37, "min": 5.59, "max": 6.69, "n": 14, "data": "14/12/2026"}, {"cidade": "QUIXADA", "uf": "CE", "produto": "diesel_s10", "media": 7.42, "min": 7.17, "max": 7.68, "n": 2, "data": "15/12/2026"}, {"cidade": "QUIXADA", "uf": "CE", "produto": "etanol", "media": 4.94, "min": 4.79, "max": 4.99, "n": 4, "data": "15/12/2026"}, {"cidade": "QUIXADA", "uf": "CE", "produto": "gasolina", "media": 6.64, "min": 6.54, "max": 6.99, "n": 6, "data": "15/12/2026"}, {"cidade": "RECIFE", "uf": "PE", "produto": "diesel_s10", "media": 6.76, "min": 6.39, "max": 7.19, "n": 17, "data": "16/12/2026"}, {"cidade": "RECIFE", "uf": "PE", "produto": "etanol", "media": 4.91, "min": 4.39, "max": 4.99, "n": 27, "data": "16/12/2026"}, {"cidade": "RECIFE", "uf": "PE", "produto": "gasolina", "media": 6.74, "min": 6.55, "max": 6.79, "n": 28, "data": "16/12/2026"}, {"cidade": "RESENDE", "uf": "RJ", "produto": "diesel", "media": 6.52, "min": 6.19, "max": 7.0, "n": 4, "data": "15/12/2026"}, {"cidade": "RESENDE", "uf": "RJ", "produto": "diesel_s10", "media": 7.02, "min": 6.49, "max": 7.7, "n": 8, "data": "15/12/2026"}, {"cidade": "RESENDE", "uf": "RJ", "produto": "etanol", "media": 4.96, "min": 4.45, "max": 5.19, "n": 8, "data": "15/12/2026"}, {"cidade": "RESENDE", "uf": "RJ", "produto": "gasolina", "media": 6.5, "min": 6.09, "max": 6.99, "n": 8, "data": "15/12/2026"}, {"cidade": "RIBEIRAO PIRES", "uf": "SP", "produto": "diesel", "media": 6.86, "min": 6.69, "max": 7.09, "n": 3, "data": "16/12/2026"}, {"cidade": "RIBEIRAO PIRES", "uf": "SP", "produto": "diesel_s10", "media": 7.14, "min": 6.69, "max": 7.29, "n": 8, "data": "16/12/2026"}, {"cidade": "RIBEIRAO PIRES", "uf": "SP", "produto": "etanol", "media": 4.37, "min": 4.09, "max": 4.49, "n": 8, "data": "16/12/2026"}, {"cidade": "RIBEIRAO PIRES", "uf": "SP", "produto": "gasolina", "media": 6.47, "min": 5.84, "max": 6.69, "n": 8, "data": "16/12/2026"}, {"cidade": "RIBEIRAO PRETO", "uf": "SP", "produto": "diesel", "media": 7.05, "min": 6.59, "max": 7.39, "n": 5, "data": "16/12/2026"}, {"cidade": "RIBEIRAO PRETO", "uf": "SP", "produto": "diesel_s10", "media": 7.16, "min": 6.59, "max": 7.49, "n": 12, "data": "16/12/2026"}, {"cidade": "RIBEIRAO PRETO", "uf": "SP", "produto": "etanol", "media": 4.29, "min": 4.14, "max": 4.49, "n": 25, "data": "16/12/2026"}, {"cidade": "RIBEIRAO PRETO", "uf": "SP", "produto": "gasolina", "media": 6.66, "min": 6.39, "max": 7.19, "n": 24, "data": "16/12/2026"}, {"cidade": "RIO BONITO", "uf": "RJ", "produto": "diesel", "media": 7.14, "min": 6.69, "max": 7.54, "n": 3, "data": "18/12/2026"}, {"cidade": "RIO BONITO", "uf": "RJ", "produto": "diesel_s10", "media": 7.2, "min": 6.88, "max": 7.59, "n": 6, "data": "18/12/2026"}, {"cidade": "RIO BONITO", "uf": "RJ", "produto": "etanol", "media": 4.96, "min": 4.78, "max": 5.08, "n": 5, "data": "18/12/2026"}, {"cidade": "RIO BONITO", "uf": "RJ", "produto": "gasolina", "media": 6.71, "min": 6.44, "max": 6.99, "n": 6, "data": "18/12/2026"}, {"cidade": "RIO BRANCO", "uf": "AC", "produto": "diesel", "media": 7.75, "min": 7.54, "max": 7.95, "n": 8, "data": "15/12/2026"}, {"cidade": "RIO BRANCO", "uf": "AC", "produto": "diesel_s10", "media": 8.0, "min": 7.79, "max": 8.19, "n": 7, "data": "15/12/2026"}, {"cidade": "RIO BRANCO", "uf": "AC", "produto": "etanol", "media": 4.81, "min": 4.58, "max": 4.99, "n": 10, "data": "15/12/2026"}, {"cidade": "RIO BRANCO", "uf": "AC", "produto": "gasolina", "media": 7.19, "min": 6.99, "max": 7.39, "n": 12, "data": "15/12/2026"}, {"cidade": "RIO CLARO", "uf": "SP", "produto": "diesel", "media": 6.81, "min": 6.29, "max": 7.29, "n": 7, "data": "16/12/2026"}, {"cidade": "RIO CLARO", "uf": "SP", "produto": "diesel_s10", "media": 7.06, "min": 6.39, "max": 7.49, "n": 8, "data": "16/12/2026"}, {"cidade": "RIO CLARO", "uf": "SP", "produto": "etanol", "media": 4.1, "min": 3.79, "max": 4.39, "n": 13, "data": "16/12/2026"}, {"cidade": "RIO CLARO", "uf": "SP", "produto": "gasolina", "media": 6.13, "min": 5.79, "max": 6.49, "n": 13, "data": "16/12/2026"}, {"cidade": "RIO DE JANEIRO", "uf": "RJ", "produto": "diesel", "media": 7.04, "min": 6.79, "max": 7.87, "n": 7, "data": "16/12/2026"}, {"cidade": "RIO DE JANEIRO", "uf": "RJ", "produto": "diesel_s10", "media": 7.11, "min": 6.69, "max": 7.99, "n": 38, "data": "16/12/2026"}, {"cidade": "RIO DE JANEIRO", "uf": "RJ", "produto": "etanol", "media": 4.95, "min": 4.09, "max": 5.59, "n": 64, "data": "16/12/2026"}, {"cidade": "RIO DE JANEIRO", "uf": "RJ", "produto": "gasolina", "media": 6.52, "min": 6.08, "max": 6.99, "n": 81, "data": "16/12/2026"}, {"cidade": "RIO LARGO", "uf": "AL", "produto": "diesel", "media": 7.19, "min": 7.19, "max": 7.19, "n": 1, "data": "16/12/2026"}, {"cidade": "RIO LARGO", "uf": "AL", "produto": "diesel_s10", "media": 7.08, "min": 6.99, "max": 7.19, "n": 3, "data": "16/12/2026"}, {"cidade": "RIO LARGO", "uf": "AL", "produto": "etanol", "media": 4.99, "min": 4.79, "max": 5.29, "n": 6, "data": "16/12/2026"}, {"cidade": "RIO LARGO", "uf": "AL", "produto": "gasolina", "media": 6.52, "min": 6.39, "max": 6.99, "n": 7, "data": "16/12/2026"}, {"cidade": "RIO VERDE", "uf": "GO", "produto": "diesel", "media": 6.66, "min": 6.37, "max": 6.99, "n": 3, "data": "14/12/2026"}, {"cidade": "RIO VERDE", "uf": "GO", "produto": "diesel_s10", "media": 6.79, "min": 6.39, "max": 7.09, "n": 5, "data": "14/12/2026"}, {"cidade": "RIO VERDE", "uf": "GO", "produto": "etanol", "media": 4.11, "min": 3.98, "max": 4.49, "n": 14, "data": "14/12/2026"}, {"cidade": "RIO VERDE", "uf": "GO", "produto": "gasolina", "media": 6.14, "min": 5.98, "max": 6.49, "n": 14, "data": "14/12/2026"}, {"cidade": "RONDONOPOLIS", "uf": "MT", "produto": "diesel", "media": 7.02, "min": 6.29, "max": 7.49, "n": 13, "data": "17/12/2026"}, {"cidade": "RONDONOPOLIS", "uf": "MT", "produto": "diesel_s10", "media": 7.09, "min": 6.29, "max": 7.59, "n": 14, "data": "17/12/2026"}, {"cidade": "RONDONOPOLIS", "uf": "MT", "produto": "etanol", "media": 4.21, "min": 3.95, "max": 4.29, "n": 16, "data": "17/12/2026"}, {"cidade": "RONDONOPOLIS", "uf": "MT", "produto": "gasolina", "media": 6.5, "min": 6.09, "max": 6.99, "n": 16, "data": "17/12/2026"}, {"cidade": "SABARA", "uf": "MG", "produto": "diesel", "media": 6.59, "min": 6.39, "max": 6.79, "n": 2, "data": "15/12/2026"}, {"cidade": "SABARA", "uf": "MG", "produto": "diesel_s10", "media": 6.88, "min": 6.69, "max": 7.29, "n": 5, "data": "15/12/2026"}, {"cidade": "SABARA", "uf": "MG", "produto": "etanol", "media": 4.5, "min": 4.28, "max": 4.59, "n": 7, "data": "15/12/2026"}, {"cidade": "SABARA", "uf": "MG", "produto": "gasolina", "media": 6.41, "min": 6.28, "max": 6.49, "n": 8, "data": "15/12/2026"}, {"cidade": "SALGUEIRO", "uf": "PE", "produto": "diesel_s10", "media": 6.53, "min": 6.19, "max": 7.19, "n": 7, "data": "17/12/2026"}, {"cidade": "SALGUEIRO", "uf": "PE", "produto": "etanol", "media": 5.55, "min": 5.49, "max": 5.59, "n": 5, "data": "17/12/2026"}, {"cidade": "SALGUEIRO", "uf": "PE", "produto": "gasolina", "media": 6.81, "min": 6.79, "max": 6.89, "n": 8, "data": "17/12/2026"}, {"cidade": "SALTO", "uf": "SP", "produto": "diesel", "media": 6.69, "min": 6.59, "max": 6.89, "n": 4, "data": "16/12/2026"}, {"cidade": "SALTO", "uf": "SP", "produto": "diesel_s10", "media": 7.12, "min": 6.69, "max": 7.39, "n": 7, "data": "16/12/2026"}, {"cidade": "SALTO", "uf": "SP", "produto": "etanol", "media": 4.18, "min": 3.89, "max": 4.39, "n": 8, "data": "16/12/2026"}, {"cidade": "SALTO", "uf": "SP", "produto": "gasolina", "media": 6.24, "min": 5.69, "max": 6.59, "n": 8, "data": "16/12/2026"}, {"cidade": "SALVADOR", "uf": "BA", "produto": "diesel_s10", "media": 6.9, "min": 6.53, "max": 7.69, "n": 8, "data": "15/12/2026"}, {"cidade": "SALVADOR", "uf": "BA", "produto": "etanol", "media": 4.76, "min": 4.21, "max": 5.09, "n": 13, "data": "15/12/2026"}, {"cidade": "SALVADOR", "uf": "BA", "produto": "gasolina", "media": 6.34, "min": 5.99, "max": 6.99, "n": 20, "data": "16/12/2026"}, {"cidade": "SANTA CRUZ DO CAPIBARIBE", "uf": "PE", "produto": "diesel", "media": 6.99, "min": 6.99, "max": 6.99, "n": 1, "data": "17/12/2026"}, {"cidade": "SANTA CRUZ DO CAPIBARIBE", "uf": "PE", "produto": "diesel_s10", "media": 7.06, "min": 6.89, "max": 7.39, "n": 6, "data": "17/12/2026"}, {"cidade": "SANTA CRUZ DO CAPIBARIBE", "uf": "PE", "produto": "etanol", "media": 5.03, "min": 4.89, "max": 5.47, "n": 5, "data": "17/12/2026"}, {"cidade": "SANTA CRUZ DO CAPIBARIBE", "uf": "PE", "produto": "gasolina", "media": 6.7, "min": 6.45, "max": 6.79, "n": 7, "data": "17/12/2026"}, {"cidade": "SANTA CRUZ DO SUL", "uf": "RS", "produto": "diesel", "media": 6.76, "min": 6.45, "max": 7.09, "n": 8, "data": "17/12/2026"}, {"cidade": "SANTA CRUZ DO SUL", "uf": "RS", "produto": "diesel_s10", "media": 6.89, "min": 6.55, "max": 7.39, "n": 12, "data": "17/12/2026"}, {"cidade": "SANTA CRUZ DO SUL", "uf": "RS", "produto": "etanol", "media": 5.35, "min": 4.99, "max": 5.93, "n": 6, "data": "17/12/2026"}, {"cidade": "SANTA CRUZ DO SUL", "uf": "RS", "produto": "gasolina", "media": 6.53, "min": 6.28, "max": 6.79, "n": 14, "data": "17/12/2026"}, {"cidade": "SANTA MARIA", "uf": "RS", "produto": "diesel", "media": 7.13, "min": 6.79, "max": 7.49, "n": 8, "data": "17/12/2026"}, {"cidade": "SANTA MARIA", "uf": "RS", "produto": "diesel_s10", "media": 7.25, "min": 6.99, "max": 7.49, "n": 10, "data": "17/12/2026"}, {"cidade": "SANTA MARIA", "uf": "RS", "produto": "etanol", "media": 4.86, "min": 4.39, "max": 5.39, "n": 8, "data": "17/12/2026"}, {"cidade": "SANTA MARIA", "uf": "RS", "produto": "gasolina", "media": 6.26, "min": 5.87, "max": 6.59, "n": 14, "data": "17/12/2026"}, {"cidade": "SANTA ROSA", "uf": "RS", "produto": "diesel", "media": 6.94, "min": 6.84, "max": 7.09, "n": 6, "data": "17/12/2026"}, {"cidade": "SANTA ROSA", "uf": "RS", "produto": "diesel_s10", "media": 7.03, "min": 6.94, "max": 7.19, "n": 7, "data": "17/12/2026"}, {"cidade": "SANTA ROSA", "uf": "RS", "produto": "etanol", "media": 4.99, "min": 4.98, "max": 4.99, "n": 2, "data": "17/12/2026"}, {"cidade": "SANTA ROSA", "uf": "RS", "produto": "gasolina", "media": 6.6, "min": 6.54, "max": 6.73, "n": 7, "data": "17/12/2026"}, {"cidade": "SANTANA", "uf": "AP", "produto": "diesel_s10", "media": 7.4, "min": 7.05, "max": 7.69, "n": 6, "data": "17/12/2026"}, {"cidade": "SANTANA", "uf": "AP", "produto": "gasolina", "media": 6.45, "min": 6.15, "max": 6.6, "n": 6, "data": "17/12/2026"}, {"cidade": "SANTANA DO LIVRAMENTO", "uf": "RS", "produto": "diesel", "media": 7.31, "min": 6.89, "max": 7.49, "n": 6, "data": "17/12/2026"}, {"cidade": "SANTANA DO LIVRAMENTO", "uf": "RS", "produto": "diesel_s10", "media": 7.35, "min": 6.99, "max": 7.49, "n": 8, "data": "17/12/2026"}, {"cidade": "SANTANA DO LIVRAMENTO", "uf": "RS", "produto": "etanol", "media": 5.69, "min": 5.29, "max": 5.89, "n": 5, "data": "17/12/2026"}, {"cidade": "SANTANA DO LIVRAMENTO", "uf": "RS", "produto": "gasolina", "media": 6.88, "min": 6.39, "max": 6.99, "n": 9, "data": "17/12/2026"}, {"cidade": "SANTO ANDRE", "uf": "SP", "produto": "diesel", "media": 7.14, "min": 6.78, "max": 7.59, "n": 6, "data": "14/12/2026"}, {"cidade": "SANTO ANDRE", "uf": "SP", "produto": "diesel_s10", "media": 7.18, "min": 6.59, "max": 7.69, "n": 13, "data": "14/12/2026"}, {"cidade": "SANTO ANDRE", "uf": "SP", "produto": "etanol", "media": 4.25, "min": 3.97, "max": 4.69, "n": 19, "data": "14/12/2026"}, {"cidade": "SANTO ANDRE", "uf": "SP", "produto": "gasolina", "media": 6.34, "min": 5.87, "max": 6.69, "n": 19, "data": "14/12/2026"}, {"cidade": "SANTO ANGELO", "uf": "RS", "produto": "diesel", "media": 7.12, "min": 6.9, "max": 7.69, "n": 7, "data": "17/12/2026"}, {"cidade": "SANTO ANGELO", "uf": "RS", "produto": "diesel_s10", "media": 7.35, "min": 6.99, "max": 7.89, "n": 8, "data": "17/12/2026"}, {"cidade": "SANTO ANGELO", "uf": "RS", "produto": "etanol", "media": 5.24, "min": 4.98, "max": 5.95, "n": 5, "data": "17/12/2026"}, {"cidade": "SANTO ANGELO", "uf": "RS", "produto": "gasolina", "media": 6.47, "min": 6.29, "max": 6.79, "n": 8, "data": "17/12/2026"}, {"cidade": "SANTO ANTONIO DA PLATINA", "uf": "PR", "produto": "diesel", "media": 6.89, "min": 6.19, "max": 7.49, "n": 3, "data": "16/12/2026"}, {"cidade": "SANTO ANTONIO DA PLATINA", "uf": "PR", "produto": "diesel_s10", "media": 7.24, "min": 6.69, "max": 7.79, "n": 2, "data": "16/12/2026"}, {"cidade": "SANTO ANTONIO DA PLATINA", "uf": "PR", "produto": "etanol", "media": 4.6, "min": 4.34, "max": 4.69, "n": 4, "data": "16/12/2026"}, {"cidade": "SANTO ANTONIO DA PLATINA", "uf": "PR", "produto": "gasolina", "media": 6.85, "min": 6.64, "max": 6.99, "n": 4, "data": "16/12/2026"}, {"cidade": "SANTO ANTONIO DE JESUS", "uf": "BA", "produto": "diesel", "media": 6.49, "min": 6.29, "max": 6.88, "n": 4, "data": "14/12/2026"}, {"cidade": "SANTO ANTONIO DE JESUS", "uf": "BA", "produto": "diesel_s10", "media": 6.62, "min": 6.37, "max": 6.98, "n": 6, "data": "14/12/2026"}, {"cidade": "SANTO ANTONIO DE JESUS", "uf": "BA", "produto": "etanol", "media": 4.9, "min": 4.88, "max": 4.99, "n": 6, "data": "14/12/2026"}, {"cidade": "SANTO ANTONIO DE JESUS", "uf": "BA", "produto": "gasolina", "media": 6.79, "min": 6.79, "max": 6.79, "n": 6, "data": "14/12/2026"}, {"cidade": "SANTO ANTONIO DE PADUA", "uf": "RJ", "produto": "diesel", "media": 7.01, "min": 6.64, "max": 7.59, "n": 7, "data": "14/12/2026"}, {"cidade": "SANTO ANTONIO DE PADUA", "uf": "RJ", "produto": "diesel_s10", "media": 7.33, "min": 6.94, "max": 7.79, "n": 8, "data": "14/12/2026"}, {"cidade": "SANTO ANTONIO DE PADUA", "uf": "RJ", "produto": "etanol", "media": 4.9, "min": 4.68, "max": 4.99, "n": 10, "data": "14/12/2026"}, {"cidade": "SANTO ANTONIO DE PADUA", "uf": "RJ", "produto": "gasolina", "media": 6.5, "min": 6.26, "max": 6.69, "n": 10, "data": "14/12/2026"}, {"cidade": "SANTOS", "uf": "SP", "produto": "diesel", "media": 7.19, "min": 6.39, "max": 7.99, "n": 2, "data": "14/12/2026"}, {"cidade": "SANTOS", "uf": "SP", "produto": "diesel_s10", "media": 7.46, "min": 6.68, "max": 8.29, "n": 9, "data": "16/12/2026"}, {"cidade": "SANTOS", "uf": "SP", "produto": "etanol", "media": 4.5, "min": 3.97, "max": 5.29, "n": 15, "data": "16/12/2026"}, {"cidade": "SANTOS", "uf": "SP", "produto": "gasolina", "media": 6.44, "min": 5.84, "max": 7.39, "n": 15, "data": "16/12/2026"}, {"cidade": "SAO BERNARDO DO CAMPO", "uf": "SP", "produto": "diesel", "media": 7.48, "min": 6.99, "max": 7.87, "n": 3, "data": "14/12/2026"}, {"cidade": "SAO BERNARDO DO CAMPO", "uf": "SP", "produto": "diesel_s10", "media": 7.47, "min": 6.99, "max": 7.97, "n": 14, "data": "14/12/2026"}, {"cidade": "SAO BERNARDO DO CAMPO", "uf": "SP", "produto": "etanol", "media": 4.45, "min": 4.04, "max": 4.89, "n": 19, "data": "14/12/2026"}, {"cidade": "SAO BERNARDO DO CAMPO", "uf": "SP", "produto": "gasolina", "media": 6.61, "min": 6.07, "max": 7.09, "n": 19, "data": "14/12/2026"}, {"cidade": "SAO CAETANO DO SUL", "uf": "SP", "produto": "diesel", "media": 6.61, "min": 6.34, "max": 6.79, "n": 3, "data": "14/12/2026"}, {"cidade": "SAO CAETANO DO SUL", "uf": "SP", "produto": "diesel_s10", "media": 7.21, "min": 6.54, "max": 7.99, "n": 7, "data": "16/12/2026"}, {"cidade": "SAO CAETANO DO SUL", "uf": "SP", "produto": "etanol", "media": 4.44, "min": 3.87, "max": 4.89, "n": 10, "data": "16/12/2026"}, {"cidade": "SAO CAETANO DO SUL", "uf": "SP", "produto": "gasolina", "media": 6.46, "min": 5.77, "max": 7.19, "n": 11, "data": "16/12/2026"}, {"cidade": "SAO CARLOS", "uf": "SP", "produto": "diesel", "media": 6.67, "min": 6.39, "max": 7.09, "n": 5, "data": "15/12/2026"}, {"cidade": "SAO CARLOS", "uf": "SP", "produto": "diesel_s10", "media": 6.89, "min": 6.49, "max": 7.39, "n": 11, "data": "15/12/2026"}, {"cidade": "SAO CARLOS", "uf": "SP", "produto": "etanol", "media": 4.12, "min": 3.85, "max": 4.39, "n": 15, "data": "15/12/2026"}, {"cidade": "SAO CARLOS", "uf": "SP", "produto": "gasolina", "media": 6.31, "min": 5.89, "max": 6.59, "n": 15, "data": "15/12/2026"}, {"cidade": "SAO GABRIEL", "uf": "RS", "produto": "diesel", "media": 6.68, "min": 6.64, "max": 6.74, "n": 5, "data": "14/12/2026"}, {"cidade": "SAO GABRIEL", "uf": "RS", "produto": "diesel_s10", "media": 6.94, "min": 6.89, "max": 6.99, "n": 6, "data": "17/12/2026"}, {"cidade": "SAO GABRIEL", "uf": "RS", "produto": "etanol", "media": 5.09, "min": 5.09, "max": 5.09, "n": 1, "data": "14/12/2026"}, {"cidade": "SAO GABRIEL", "uf": "RS", "produto": "gasolina", "media": 6.34, "min": 6.26, "max": 6.49, "n": 8, "data": "17/12/2026"}, {"cidade": "SAO GONCALO", "uf": "RJ", "produto": "diesel", "media": 7.07, "min": 6.99, "max": 7.25, "n": 8, "data": "14/12/2026"}, {"cidade": "SAO GONCALO", "uf": "RJ", "produto": "diesel_s10", "media": 7.1, "min": 6.69, "max": 7.49, "n": 10, "data": "14/12/2026"}, {"cidade": "SAO GONCALO", "uf": "RJ", "produto": "etanol", "media": 5.0, "min": 4.59, "max": 5.24, "n": 13, "data": "14/12/2026"}, {"cidade": "SAO GONCALO", "uf": "RJ", "produto": "gasolina", "media": 6.55, "min": 6.29, "max": 6.79, "n": 17, "data": "14/12/2026"}, {"cidade": "SAO JOAO DA BOA VISTA", "uf": "SP", "produto": "diesel", "media": 6.68, "min": 6.27, "max": 6.89, "n": 6, "data": "17/12/2026"}, {"cidade": "SAO JOAO DA BOA VISTA", "uf": "SP", "produto": "diesel_s10", "media": 6.75, "min": 6.29, "max": 6.99, "n": 5, "data": "17/12/2026"}, {"cidade": "SAO JOAO DA BOA VISTA", "uf": "SP", "produto": "etanol", "media": 4.27, "min": 3.87, "max": 4.94, "n": 8, "data": "17/12/2026"}, {"cidade": "SAO JOAO DA BOA VISTA", "uf": "SP", "produto": "gasolina", "media": 6.2, "min": 5.87, "max": 6.89, "n": 9, "data": "17/12/2026"}, {"cidade": "SAO JOAO DE MERITI", "uf": "RJ", "produto": "diesel", "media": 6.75, "min": 6.46, "max": 6.99, "n": 3, "data": "16/12/2026"}, {"cidade": "SAO JOAO DE MERITI", "uf": "RJ", "produto": "diesel_s10", "media": 6.83, "min": 6.67, "max": 7.09, "n": 6, "data": "16/12/2026"}, {"cidade": "SAO JOAO DE MERITI", "uf": "RJ", "produto": "etanol", "media": 4.8, "min": 4.59, "max": 4.99, "n": 9, "data": "16/12/2026"}, {"cidade": "SAO JOAO DE MERITI", "uf": "RJ", "produto": "gasolina", "media": 6.49, "min": 6.29, "max": 6.89, "n": 10, "data": "16/12/2026"}, {"cidade": "SAO JOAO DEL REI", "uf": "MG", "produto": "diesel", "media": 6.45, "min": 6.39, "max": 6.49, "n": 5, "data": "14/12/2026"}, {"cidade": "SAO JOAO DEL REI", "uf": "MG", "produto": "diesel_s10", "media": 6.92, "min": 6.87, "max": 6.99, "n": 6, "data": "14/12/2026"}, {"cidade": "SAO JOAO DEL REI", "uf": "MG", "produto": "etanol", "media": 4.33, "min": 4.27, "max": 4.49, "n": 6, "data": "14/12/2026"}, {"cidade": "SAO JOAO DEL REI", "uf": "MG", "produto": "gasolina", "media": 6.45, "min": 6.4, "max": 6.49, "n": 8, "data": "14/12/2026"}, {"cidade": "SAO JOSE", "uf": "SC", "produto": "diesel_s10", "media": 7.04, "min": 6.64, "max": 7.49, "n": 12, "data": "18/12/2026"}, {"cidade": "SAO JOSE", "uf": "SC", "produto": "etanol", "media": 4.63, "min": 4.54, "max": 4.84, "n": 11, "data": "18/12/2026"}, {"cidade": "SAO JOSE", "uf": "SC", "produto": "gasolina", "media": 6.45, "min": 6.41, "max": 6.49, "n": 14, "data": "18/12/2026"}, {"cidade": "SAO JOSE DE RIBAMAR", "uf": "MA", "produto": "diesel", "media": 6.58, "min": 6.58, "max": 6.58, "n": 1, "data": "15/12/2026"}, {"cidade": "SAO JOSE DE RIBAMAR", "uf": "MA", "produto": "diesel_s10", "media": 7.02, "min": 6.63, "max": 7.59, "n": 10, "data": "16/12/2026"}, {"cidade": "SAO JOSE DE RIBAMAR", "uf": "MA", "produto": "etanol", "media": 4.63, "min": 4.58, "max": 4.69, "n": 7, "data": "16/12/2026"}, {"cidade": "SAO JOSE DE RIBAMAR", "uf": "MA", "produto": "gasolina", "media": 5.95, "min": 5.83, "max": 6.05, "n": 10, "data": "16/12/2026"}, {"cidade": "SAO JOSE DO RIO PRETO", "uf": "SP", "produto": "diesel", "media": 6.63, "min": 6.09, "max": 6.89, "n": 9, "data": "14/12/2026"}, {"cidade": "SAO JOSE DO RIO PRETO", "uf": "SP", "produto": "diesel_s10", "media": 7.01, "min": 6.29, "max": 7.99, "n": 12, "data": "14/12/2026"}, {"cidade": "SAO JOSE DO RIO PRETO", "uf": "SP", "produto": "etanol", "media": 3.87, "min": 3.69, "max": 4.19, "n": 19, "data": "14/12/2026"}, {"cidade": "SAO JOSE DO RIO PRETO", "uf": "SP", "produto": "gasolina", "media": 6.31, "min": 5.79, "max": 6.89, "n": 19, "data": "14/12/2026"}, {"cidade": "SAO JOSE DOS CAMPOS", "uf": "SP", "produto": "diesel", "media": 6.5, "min": 6.19, "max": 6.98, "n": 3, "data": "14/12/2026"}, {"cidade": "SAO JOSE DOS CAMPOS", "uf": "SP", "produto": "diesel_s10", "media": 6.9, "min": 6.29, "max": 7.49, "n": 13, "data": "14/12/2026"}, {"cidade": "SAO JOSE DOS CAMPOS", "uf": "SP", "produto": "etanol", "media": 4.15, "min": 3.84, "max": 4.59, "n": 19, "data": "14/12/2026"}, {"cidade": "SAO JOSE DOS CAMPOS", "uf": "SP", "produto": "gasolina", "media": 6.16, "min": 5.84, "max": 6.69, "n": 19, "data": "14/12/2026"}, {"cidade": "SAO JOSE DOS PINHAIS", "uf": "PR", "produto": "diesel", "media": 6.57, "min": 6.09, "max": 6.99, "n": 6, "data": "17/12/2026"}, {"cidade": "SAO JOSE DOS PINHAIS", "uf": "PR", "produto": "diesel_s10", "media": 7.01, "min": 6.79, "max": 7.34, "n": 9, "data": "17/12/2026"}, {"cidade": "SAO JOSE DOS PINHAIS", "uf": "PR", "produto": "etanol", "media": 4.92, "min": 4.54, "max": 4.99, "n": 14, "data": "17/12/2026"}, {"cidade": "SAO JOSE DOS PINHAIS", "uf": "PR", "produto": "gasolina", "media": 6.93, "min": 6.54, "max": 6.99, "n": 14, "data": "17/12/2026"}, {"cidade": "SAO LEOPOLDO", "uf": "RS", "produto": "diesel", "media": 6.59, "min": 6.29, "max": 7.09, "n": 7, "data": "17/12/2026"}, {"cidade": "SAO LEOPOLDO", "uf": "RS", "produto": "diesel_s10", "media": 6.69, "min": 6.49, "max": 7.19, "n": 6, "data": "17/12/2026"}, {"cidade": "SAO LEOPOLDO", "uf": "RS", "produto": "etanol", "media": 4.92, "min": 4.69, "max": 5.09, "n": 3, "data": "17/12/2026"}, {"cidade": "SAO LEOPOLDO", "uf": "RS", "produto": "gasolina", "media": 6.46, "min": 6.39, "max": 6.49, "n": 10, "data": "17/12/2026"}, {"cidade": "SAO LUIS", "uf": "MA", "produto": "diesel", "media": 6.78, "min": 6.26, "max": 7.27, "n": 15, "data": "18/12/2026"}, {"cidade": "SAO LUIS", "uf": "MA", "produto": "diesel_s10", "media": 6.87, "min": 6.29, "max": 7.39, "n": 20, "data": "18/12/2026"}, {"cidade": "SAO LUIS", "uf": "MA", "produto": "etanol", "media": 4.86, "min": 4.55, "max": 5.18, "n": 10, "data": "18/12/2026"}, {"cidade": "SAO LUIS", "uf": "MA", "produto": "gasolina", "media": 6.0, "min": 5.59, "max": 6.25, "n": 21, "data": "18/12/2026"}, {"cidade": "SAO LUIZ GONZAGA", "uf": "RS", "produto": "diesel", "media": 6.99, "min": 6.79, "max": 7.19, "n": 6, "data": "17/12/2026"}, {"cidade": "SAO LUIZ GONZAGA", "uf": "RS", "produto": "diesel_s10", "media": 7.15, "min": 6.97, "max": 7.29, "n": 6, "data": "17/12/2026"}, {"cidade": "SAO LUIZ GONZAGA", "uf": "RS", "produto": "etanol", "media": 5.04, "min": 4.9, "max": 5.24, "n": 3, "data": "17/12/2026"}, {"cidade": "SAO LUIZ GONZAGA", "uf": "RS", "produto": "gasolina", "media": 6.54, "min": 6.38, "max": 6.79, "n": 6, "data": "17/12/2026"}, {"cidade": "SAO MATEUS", "uf": "ES", "produto": "diesel", "media": 6.99, "min": 6.89, "max": 7.09, "n": 2, "data": "15/12/2026"}, {"cidade": "SAO MATEUS", "uf": "ES", "produto": "diesel_s10", "media": 7.07, "min": 6.62, "max": 7.39, "n": 7, "data": "16/12/2026"}, {"cidade": "SAO MATEUS", "uf": "ES", "produto": "etanol", "media": 5.17, "min": 4.89, "max": 5.5, "n": 7, "data": "16/12/2026"}, {"cidade": "SAO MATEUS", "uf": "ES", "produto": "gasolina", "media": 6.69, "min": 6.49, "max": 6.99, "n": 8, "data": "16/12/2026"}, {"cidade": "SAO PAULO", "uf": "SP", "produto": "diesel", "media": 6.8, "min": 6.19, "max": 7.39, "n": 33, "data": "16/12/2026"}, {"cidade": "SAO PAULO", "uf": "SP", "produto": "diesel_s10", "media": 7.14, "min": 6.29, "max": 9.19, "n": 135, "data": "16/12/2026"}, {"cidade": "SAO PAULO", "uf": "SP", "produto": "etanol", "media": 4.3, "min": 3.74, "max": 5.99, "n": 210, "data": "16/12/2026"}, {"cidade": "SAO PAULO", "uf": "SP", "produto": "gasolina", "media": 6.39, "min": 5.49, "max": 8.97, "n": 210, "data": "16/12/2026"}, {"cidade": "SAO SEBASTIAO DO PARAISO", "uf": "MG", "produto": "diesel", "media": 6.79, "min": 6.79, "max": 6.79, "n": 1, "data": "15/12/2026"}, {"cidade": "SAO SEBASTIAO DO PARAISO", "uf": "MG", "produto": "diesel_s10", "media": 6.99, "min": 6.99, "max": 6.99, "n": 2, "data": "15/12/2026"}, {"cidade": "SAO SEBASTIAO DO PARAISO", "uf": "MG", "produto": "etanol", "media": 4.29, "min": 4.29, "max": 4.29, "n": 2, "data": "15/12/2026"}, {"cidade": "SAO SEBASTIAO DO PARAISO", "uf": "MG", "produto": "gasolina", "media": 6.09, "min": 6.09, "max": 6.09, "n": 2, "data": "15/12/2026"}, {"cidade": "SAO VICENTE", "uf": "SP", "produto": "diesel", "media": 6.77, "min": 6.39, "max": 6.99, "n": 3, "data": "14/12/2026"}, {"cidade": "SAO VICENTE", "uf": "SP", "produto": "diesel_s10", "media": 7.21, "min": 6.69, "max": 7.49, "n": 5, "data": "14/12/2026"}, {"cidade": "SAO VICENTE", "uf": "SP", "produto": "etanol", "media": 4.53, "min": 4.17, "max": 4.99, "n": 8, "data": "14/12/2026"}, {"cidade": "SAO VICENTE", "uf": "SP", "produto": "gasolina", "media": 6.56, "min": 6.19, "max": 6.99, "n": 8, "data": "14/12/2026"}, {"cidade": "SAPIRANGA", "uf": "RS", "produto": "diesel", "media": 6.51, "min": 6.45, "max": 6.59, "n": 3, "data": "18/12/2026"}, {"cidade": "SAPIRANGA", "uf": "RS", "produto": "diesel_s10", "media": 6.88, "min": 6.65, "max": 6.99, "n": 4, "data": "18/12/2026"}, {"cidade": "SAPIRANGA", "uf": "RS", "produto": "etanol", "media": 4.73, "min": 4.59, "max": 4.84, "n": 5, "data": "18/12/2026"}, {"cidade": "SAPIRANGA", "uf": "RS", "produto": "gasolina", "media": 6.46, "min": 6.37, "max": 6.59, "n": 8, "data": "18/12/2026"}, {"cidade": "SAPUCAIA DO SUL", "uf": "RS", "produto": "diesel", "media": 6.58, "min": 6.49, "max": 6.69, "n": 4, "data": "17/12/2026"}, {"cidade": "SAPUCAIA DO SUL", "uf": "RS", "produto": "diesel_s10", "media": 6.72, "min": 6.59, "max": 6.99, "n": 3, "data": "17/12/2026"}, {"cidade": "SAPUCAIA DO SUL", "uf": "RS", "produto": "etanol", "media": 4.78, "min": 4.49, "max": 4.99, "n": 4, "data": "17/12/2026"}, {"cidade": "SAPUCAIA DO SUL", "uf": "RS", "produto": "gasolina", "media": 6.4, "min": 6.19, "max": 6.49, "n": 8, "data": "17/12/2026"}, {"cidade": "SENHOR DO BONFIM", "uf": "BA", "produto": "diesel", "media": 7.33, "min": 7.07, "max": 7.59, "n": 12, "data": "17/12/2026"}, {"cidade": "SENHOR DO BONFIM", "uf": "BA", "produto": "diesel_s10", "media": 7.48, "min": 7.18, "max": 7.69, "n": 9, "data": "17/12/2026"}, {"cidade": "SENHOR DO BONFIM", "uf": "BA", "produto": "etanol", "media": 4.67, "min": 4.45, "max": 5.09, "n": 12, "data": "17/12/2026"}, {"cidade": "SENHOR DO BONFIM", "uf": "BA", "produto": "gasolina", "media": 6.57, "min": 6.28, "max": 6.99, "n": 15, "data": "17/12/2026"}, {"cidade": "SERRA", "uf": "ES", "produto": "diesel", "media": 6.79, "min": 6.49, "max": 6.99, "n": 3, "data": "14/12/2026"}, {"cidade": "SERRA", "uf": "ES", "produto": "diesel_s10", "media": 6.83, "min": 6.59, "max": 6.99, "n": 7, "data": "16/12/2026"}, {"cidade": "SERRA", "uf": "ES", "produto": "etanol", "media": 4.93, "min": 4.59, "max": 4.99, "n": 12, "data": "16/12/2026"}, {"cidade": "SERRA", "uf": "ES", "produto": "gasolina", "media": 6.25, "min": 6.12, "max": 6.49, "n": 14, "data": "16/12/2026"}, {"cidade": "SERRA TALHADA", "uf": "PE", "produto": "diesel_s10", "media": 6.69, "min": 6.39, "max": 6.99, "n": 2, "data": "16/12/2026"}, {"cidade": "SERRA TALHADA", "uf": "PE", "produto": "etanol", "media": 4.99, "min": 4.99, "max": 4.99, "n": 1, "data": "16/12/2026"}, {"cidade": "SERRA TALHADA", "uf": "PE", "produto": "gasolina", "media": 5.79, "min": 5.79, "max": 5.79, "n": 2, "data": "16/12/2026"}, {"cidade": "SERRINHA", "uf": "BA", "produto": "diesel", "media": 6.47, "min": 6.37, "max": 6.75, "n": 5, "data": "15/12/2026"}, {"cidade": "SERRINHA", "uf": "BA", "produto": "diesel_s10", "media": 6.74, "min": 6.48, "max": 7.59, "n": 8, "data": "15/12/2026"}, {"cidade": "SERRINHA", "uf": "BA", "produto": "etanol", "media": 4.55, "min": 4.21, "max": 4.92, "n": 8, "data": "15/12/2026"}, {"cidade": "SERRINHA", "uf": "BA", "produto": "gasolina", "media": 6.53, "min": 6.18, "max": 6.65, "n": 9, "data": "15/12/2026"}, {"cidade": "SERTAOZINHO", "uf": "SP", "produto": "diesel", "media": 7.32, "min": 7.09, "max": 7.49, "n": 4, "data": "15/12/2026"}, {"cidade": "SERTAOZINHO", "uf": "SP", "produto": "diesel_s10", "media": 7.59, "min": 7.59, "max": 7.59, "n": 5, "data": "15/12/2026"}, {"cidade": "SERTAOZINHO", "uf": "SP", "produto": "etanol", "media": 4.16, "min": 4.11, "max": 4.19, "n": 9, "data": "15/12/2026"}, {"cidade": "SERTAOZINHO", "uf": "SP", "produto": "gasolina", "media": 6.58, "min": 6.51, "max": 6.75, "n": 9, "data": "15/12/2026"}, {"cidade": "SETE LAGOAS", "uf": "MG", "produto": "diesel", "media": 6.25, "min": 6.19, "max": 6.39, "n": 7, "data": "15/12/2026"}, {"cidade": "SETE LAGOAS", "uf": "MG", "produto": "diesel_s10", "media": 6.7, "min": 6.49, "max": 6.99, "n": 8, "data": "15/12/2026"}, {"cidade": "SETE LAGOAS", "uf": "MG", "produto": "etanol", "media": 4.14, "min": 3.98, "max": 4.39, "n": 9, "data": "15/12/2026"}, {"cidade": "SETE LAGOAS", "uf": "MG", "produto": "gasolina", "media": 5.94, "min": 5.85, "max": 6.09, "n": 14, "data": "15/12/2026"}, {"cidade": "SINOP", "uf": "MT", "produto": "diesel", "media": 7.06, "min": 6.49, "max": 7.29, "n": 4, "data": "17/12/2026"}, {"cidade": "SINOP", "uf": "MT", "produto": "diesel_s10", "media": 7.22, "min": 6.49, "max": 7.99, "n": 6, "data": "17/12/2026"}, {"cidade": "SINOP", "uf": "MT", "produto": "etanol", "media": 4.02, "min": 3.72, "max": 4.09, "n": 7, "data": "17/12/2026"}, {"cidade": "SINOP", "uf": "MT", "produto": "gasolina", "media": 6.42, "min": 5.73, "max": 6.99, "n": 8, "data": "17/12/2026"}, {"cidade": "SOBRAL", "uf": "CE", "produto": "diesel_s10", "media": 7.37, "min": 7.08, "max": 7.49, "n": 6, "data": "15/12/2026"}, {"cidade": "SOBRAL", "uf": "CE", "produto": "etanol", "media": 5.33, "min": 4.99, "max": 5.59, "n": 7, "data": "15/12/2026"}, {"cidade": "SOBRAL", "uf": "CE", "produto": "gasolina", "media": 6.83, "min": 6.49, "max": 6.99, "n": 8, "data": "15/12/2026"}, {"cidade": "SOROCABA", "uf": "SP", "produto": "diesel", "media": 6.78, "min": 6.39, "max": 7.48, "n": 6, "data": "15/12/2026"}, {"cidade": "SOROCABA", "uf": "SP", "produto": "diesel_s10", "media": 6.87, "min": 6.39, "max": 7.89, "n": 13, "data": "15/12/2026"}, {"cidade": "SOROCABA", "uf": "SP", "produto": "etanol", "media": 4.15, "min": 3.84, "max": 4.49, "n": 19, "data": "15/12/2026"}, {"cidade": "SOROCABA", "uf": "SP", "produto": "gasolina", "media": 6.23, "min": 5.57, "max": 6.59, "n": 19, "data": "15/12/2026"}, {"cidade": "SORRISO", "uf": "MT", "produto": "diesel", "media": 6.86, "min": 6.47, "max": 7.49, "n": 4, "data": "15/12/2026"}, {"cidade": "SORRISO", "uf": "MT", "produto": "diesel_s10", "media": 7.24, "min": 6.59, "max": 7.79, "n": 4, "data": "15/12/2026"}, {"cidade": "SORRISO", "uf": "MT", "produto": "etanol", "media": 4.13, "min": 3.9, "max": 4.29, "n": 7, "data": "15/12/2026"}, {"cidade": "SORRISO", "uf": "MT", "produto": "gasolina", "media": 6.68, "min": 6.25, "max": 6.89, "n": 7, "data": "15/12/2026"}, {"cidade": "SOUSA", "uf": "PB", "produto": "diesel", "media": 7.11, "min": 6.95, "max": 7.39, "n": 3, "data": "17/12/2026"}, {"cidade": "SOUSA", "uf": "PB", "produto": "diesel_s10", "media": 7.34, "min": 6.95, "max": 7.59, "n": 7, "data": "17/12/2026"}, {"cidade": "SOUSA", "uf": "PB", "produto": "etanol", "media": 5.35, "min": 4.99, "max": 5.59, "n": 4, "data": "17/12/2026"}, {"cidade": "SOUSA", "uf": "PB", "produto": "gasolina", "media": 6.28, "min": 6.15, "max": 6.49, "n": 7, "data": "17/12/2026"}, {"cidade": "SUZANO", "uf": "SP", "produto": "diesel", "media": 6.85, "min": 6.24, "max": 7.29, "n": 7, "data": "14/12/2026"}, {"cidade": "SUZANO", "uf": "SP", "produto": "diesel_s10", "media": 6.93, "min": 6.34, "max": 7.69, "n": 8, "data": "14/12/2026"}, {"cidade": "SUZANO", "uf": "SP", "produto": "etanol", "media": 4.12, "min": 3.82, "max": 4.39, "n": 9, "data": "14/12/2026"}, {"cidade": "SUZANO", "uf": "SP", "produto": "gasolina", "media": 6.23, "min": 5.64, "max": 6.89, "n": 10, "data": "14/12/2026"}, {"cidade": "TABOAO DA SERRA", "uf": "SP", "produto": "diesel", "media": 7.47, "min": 6.57, "max": 8.69, "n": 3, "data": "17/12/2026"}, {"cidade": "TABOAO DA SERRA", "uf": "SP", "produto": "diesel_s10", "media": 7.26, "min": 6.67, "max": 7.85, "n": 5, "data": "17/12/2026"}, {"cidade": "TABOAO DA SERRA", "uf": "SP", "produto": "etanol", "media": 4.36, "min": 3.97, "max": 5.99, "n": 8, "data": "17/12/2026"}, {"cidade": "TABOAO DA SERRA", "uf": "SP", "produto": "gasolina", "media": 6.41, "min": 5.89, "max": 7.99, "n": 8, "data": "17/12/2026"}, {"cidade": "TATUI", "uf": "SP", "produto": "diesel", "media": 6.81, "min": 6.19, "max": 7.39, "n": 5, "data": "15/12/2026"}, {"cidade": "TATUI", "uf": "SP", "produto": "diesel_s10", "media": 6.96, "min": 6.49, "max": 7.59, "n": 9, "data": "15/12/2026"}, {"cidade": "TATUI", "uf": "SP", "produto": "etanol", "media": 4.36, "min": 3.94, "max": 4.99, "n": 9, "data": "15/12/2026"}, {"cidade": "TATUI", "uf": "SP", "produto": "gasolina", "media": 6.26, "min": 5.94, "max": 6.99, "n": 9, "data": "15/12/2026"}, {"cidade": "TAUBATE", "uf": "SP", "produto": "diesel", "media": 6.52, "min": 6.19, "max": 6.8, "n": 4, "data": "14/12/2026"}, {"cidade": "TAUBATE", "uf": "SP", "produto": "diesel_s10", "media": 6.89, "min": 6.69, "max": 7.29, "n": 10, "data": "14/12/2026"}, {"cidade": "TAUBATE", "uf": "SP", "produto": "etanol", "media": 4.08, "min": 3.84, "max": 4.39, "n": 14, "data": "14/12/2026"}, {"cidade": "TAUBATE", "uf": "SP", "produto": "gasolina", "media": 5.95, "min": 5.59, "max": 6.29, "n": 15, "data": "14/12/2026"}, {"cidade": "TEIXEIRA DE FREITAS", "uf": "BA", "produto": "diesel", "media": 7.14, "min": 6.85, "max": 7.59, "n": 3, "data": "14/12/2026"}, {"cidade": "TEIXEIRA DE FREITAS", "uf": "BA", "produto": "diesel_s10", "media": 7.25, "min": 6.95, "max": 7.69, "n": 4, "data": "15/12/2026"}, {"cidade": "TEIXEIRA DE FREITAS", "uf": "BA", "produto": "etanol", "media": 4.83, "min": 4.69, "max": 4.99, "n": 5, "data": "15/12/2026"}, {"cidade": "TEIXEIRA DE FREITAS", "uf": "BA", "produto": "gasolina", "media": 7.0, "min": 6.97, "max": 7.08, "n": 6, "data": "15/12/2026"}, {"cidade": "TEOFILO OTONI", "uf": "MG", "produto": "diesel", "media": 6.62, "min": 6.42, "max": 6.79, "n": 4, "data": "16/12/2026"}, {"cidade": "TEOFILO OTONI", "uf": "MG", "produto": "diesel_s10", "media": 6.89, "min": 6.52, "max": 7.39, "n": 7, "data": "16/12/2026"}, {"cidade": "TEOFILO OTONI", "uf": "MG", "produto": "etanol", "media": 4.28, "min": 4.14, "max": 4.59, "n": 8, "data": "16/12/2026"}, {"cidade": "TEOFILO OTONI", "uf": "MG", "produto": "gasolina", "media": 6.09, "min": 5.79, "max": 6.99, "n": 8, "data": "16/12/2026"}, {"cidade": "TERESINA", "uf": "PI", "produto": "diesel", "media": 7.14, "min": 6.99, "max": 7.29, "n": 2, "data": "17/12/2026"}, {"cidade": "TERESINA", "uf": "PI", "produto": "diesel_s10", "media": 7.54, "min": 7.09, "max": 7.89, "n": 11, "data": "17/12/2026"}, {"cidade": "TERESINA", "uf": "PI", "produto": "etanol", "media": 4.69, "min": 4.38, "max": 5.19, "n": 21, "data": "17/12/2026"}, {"cidade": "TERESINA", "uf": "PI", "produto": "gasolina", "media": 6.56, "min": 6.37, "max": 6.89, "n": 24, "data": "17/12/2026"}, {"cidade": "TIMOTEO", "uf": "MG", "produto": "diesel", "media": 6.21, "min": 6.2, "max": 6.27, "n": 5, "data": "17/12/2026"}, {"cidade": "TIMOTEO", "uf": "MG", "produto": "diesel_s10", "media": 6.72, "min": 6.7, "max": 6.77, "n": 4, "data": "17/12/2026"}, {"cidade": "TIMOTEO", "uf": "MG", "produto": "etanol", "media": 4.44, "min": 4.17, "max": 4.51, "n": 7, "data": "17/12/2026"}, {"cidade": "TIMOTEO", "uf": "MG", "produto": "gasolina", "media": 6.18, "min": 6.15, "max": 6.26, "n": 7, "data": "17/12/2026"}, {"cidade": "TOLEDO", "uf": "PR", "produto": "diesel", "media": 6.71, "min": 6.39, "max": 7.25, "n": 7, "data": "16/12/2026"}, {"cidade": "TOLEDO", "uf": "PR", "produto": "diesel_s10", "media": 7.0, "min": 6.49, "max": 7.88, "n": 10, "data": "16/12/2026"}, {"cidade": "TOLEDO", "uf": "PR", "produto": "etanol", "media": 4.33, "min": 3.99, "max": 4.89, "n": 12, "data": "16/12/2026"}, {"cidade": "TOLEDO", "uf": "PR", "produto": "gasolina", "media": 6.46, "min": 6.09, "max": 7.25, "n": 10, "data": "16/12/2026"}, {"cidade": "TORRES", "uf": "RS", "produto": "diesel", "media": 6.82, "min": 6.69, "max": 6.99, "n": 4, "data": "15/12/2026"}, {"cidade": "TORRES", "uf": "RS", "produto": "diesel_s10", "media": 7.04, "min": 6.79, "max": 7.19, "n": 4, "data": "15/12/2026"}, {"cidade": "TORRES", "uf": "RS", "produto": "etanol", "media": 4.95, "min": 4.89, "max": 4.99, "n": 5, "data": "15/12/2026"}, {"cidade": "TORRES", "uf": "RS", "produto": "gasolina", "media": 6.42, "min": 6.16, "max": 6.59, "n": 5, "data": "15/12/2026"}, {"cidade": "TRES CORACOES", "uf": "MG", "produto": "diesel", "media": 6.94, "min": 6.49, "max": 7.09, "n": 4, "data": "17/12/2026"}, {"cidade": "TRES CORACOES", "uf": "MG", "produto": "diesel_s10", "media": 7.35, "min": 6.99, "max": 7.59, "n": 5, "data": "17/12/2026"}, {"cidade": "TRES CORACOES", "uf": "MG", "produto": "etanol", "media": 4.6, "min": 4.49, "max": 4.89, "n": 8, "data": "17/12/2026"}, {"cidade": "TRES CORACOES", "uf": "MG", "produto": "gasolina", "media": 6.66, "min": 6.57, "max": 6.79, "n": 8, "data": "17/12/2026"}, {"cidade": "TRES LAGOAS", "uf": "MS", "produto": "diesel", "media": 7.17, "min": 6.79, "max": 7.29, "n": 6, "data": "14/12/2026"}, {"cidade": "TRES LAGOAS", "uf": "MS", "produto": "diesel_s10", "media": 7.44, "min": 7.09, "max": 7.59, "n": 5, "data": "14/12/2026"}, {"cidade": "TRES LAGOAS", "uf": "MS", "produto": "etanol", "media": 4.26, "min": 4.09, "max": 4.39, "n": 7, "data": "14/12/2026"}, {"cidade": "TRES LAGOAS", "uf": "MS", "produto": "gasolina", "media": 6.49, "min": 6.34, "max": 6.79, "n": 9, "data": "14/12/2026"}, {"cidade": "TRES RIOS", "uf": "RJ", "produto": "diesel", "media": 6.39, "min": 6.39, "max": 6.39, "n": 1, "data": "17/12/2026"}, {"cidade": "TRES RIOS", "uf": "RJ", "produto": "diesel_s10", "media": 6.69, "min": 6.54, "max": 6.89, "n": 5, "data": "17/12/2026"}, {"cidade": "TRES RIOS", "uf": "RJ", "produto": "etanol", "media": 5.55, "min": 5.49, "max": 5.59, "n": 5, "data": "17/12/2026"}, {"cidade": "TRES RIOS", "uf": "RJ", "produto": "gasolina", "media": 6.86, "min": 6.79, "max": 6.89, "n": 6, "data": "17/12/2026"}, {"cidade": "TRINDADE", "uf": "GO", "produto": "diesel", "media": 6.33, "min": 6.19, "max": 6.79, "n": 8, "data": "16/12/2026"}, {"cidade": "TRINDADE", "uf": "GO", "produto": "diesel_s10", "media": 6.56, "min": 6.39, "max": 6.99, "n": 7, "data": "16/12/2026"}, {"cidade": "TRINDADE", "uf": "GO", "produto": "etanol", "media": 4.94, "min": 4.94, "max": 4.94, "n": 8, "data": "16/12/2026"}, {"cidade": "TRINDADE", "uf": "GO", "produto": "gasolina", "media": 6.84, "min": 6.84, "max": 6.84, "n": 8, "data": "16/12/2026"}, {"cidade": "TUBARAO", "uf": "SC", "produto": "diesel", "media": 6.52, "min": 6.29, "max": 6.89, "n": 6, "data": "17/12/2026"}, {"cidade": "TUBARAO", "uf": "SC", "produto": "diesel_s10", "media": 6.66, "min": 6.49, "max": 6.99, "n": 9, "data": "17/12/2026"}, {"cidade": "TUBARAO", "uf": "SC", "produto": "etanol", "media": 4.86, "min": 4.78, "max": 4.99, "n": 5, "data": "17/12/2026"}, {"cidade": "TUBARAO", "uf": "SC", "produto": "gasolina", "media": 6.28, "min": 6.23, "max": 6.43, "n": 10, "data": "17/12/2026"}, {"cidade": "UBATUBA", "uf": "SP", "produto": "diesel_s10", "media": 7.65, "min": 7.19, "max": 7.99, "n": 6, "data": "17/12/2026"}, {"cidade": "UBATUBA", "uf": "SP", "produto": "etanol", "media": 4.66, "min": 4.42, "max": 5.09, "n": 8, "data": "17/12/2026"}, {"cidade": "UBATUBA", "uf": "SP", "produto": "gasolina", "media": 6.63, "min": 6.36, "max": 6.99, "n": 8, "data": "17/12/2026"}, {"cidade": "UBERABA", "uf": "MG", "produto": "diesel", "media": 6.79, "min": 6.49, "max": 6.99, "n": 7, "data": "18/12/2026"}, {"cidade": "UBERABA", "uf": "MG", "produto": "diesel_s10", "media": 6.96, "min": 6.49, "max": 7.99, "n": 12, "data": "18/12/2026"}, {"cidade": "UBERABA", "uf": "MG", "produto": "etanol", "media": 4.22, "min": 3.89, "max": 4.59, "n": 13, "data": "18/12/2026"}, {"cidade": "UBERABA", "uf": "MG", "produto": "gasolina", "media": 6.05, "min": 5.67, "max": 6.59, "n": 13, "data": "18/12/2026"}, {"cidade": "UBERLANDIA", "uf": "MG", "produto": "diesel", "media": 6.67, "min": 6.49, "max": 6.89, "n": 5, "data": "15/12/2026"}, {"cidade": "UBERLANDIA", "uf": "MG", "produto": "diesel_s10", "media": 6.88, "min": 6.49, "max": 7.09, "n": 12, "data": "15/12/2026"}, {"cidade": "UBERLANDIA", "uf": "MG", "produto": "etanol", "media": 4.4, "min": 3.98, "max": 4.49, "n": 21, "data": "15/12/2026"}, {"cidade": "UBERLANDIA", "uf": "MG", "produto": "gasolina", "media": 6.5, "min": 5.97, "max": 6.59, "n": 21, "data": "15/12/2026"}, {"cidade": "UMUARAMA", "uf": "PR", "produto": "diesel", "media": 6.54, "min": 6.29, "max": 7.09, "n": 7, "data": "17/12/2026"}, {"cidade": "UMUARAMA", "uf": "PR", "produto": "diesel_s10", "media": 7.0, "min": 6.59, "max": 7.99, "n": 8, "data": "17/12/2026"}, {"cidade": "UMUARAMA", "uf": "PR", "produto": "etanol", "media": 4.38, "min": 4.21, "max": 4.59, "n": 13, "data": "17/12/2026"}, {"cidade": "UMUARAMA", "uf": "PR", "produto": "gasolina", "media": 6.46, "min": 6.21, "max": 6.89, "n": 12, "data": "17/12/2026"}, {"cidade": "UNAI", "uf": "MG", "produto": "diesel", "media": 6.72, "min": 6.69, "max": 6.75, "n": 2, "data": "18/12/2026"}, {"cidade": "UNAI", "uf": "MG", "produto": "diesel_s10", "media": 6.79, "min": 6.79, "max": 6.79, "n": 1, "data": "18/12/2026"}, {"cidade": "UNAI", "uf": "MG", "produto": "etanol", "media": 4.24, "min": 4.15, "max": 4.39, "n": 3, "data": "18/12/2026"}, {"cidade": "UNAI", "uf": "MG", "produto": "gasolina", "media": 6.16, "min": 6.09, "max": 6.19, "n": 3, "data": "18/12/2026"}, {"cidade": "UNIAO DA VITORIA", "uf": "PR", "produto": "diesel", "media": 6.86, "min": 6.18, "max": 7.22, "n": 7, "data": "15/12/2026"}, {"cidade": "UNIAO DA VITORIA", "uf": "PR", "produto": "diesel_s10", "media": 7.45, "min": 6.69, "max": 7.88, "n": 5, "data": "15/12/2026"}, {"cidade": "UNIAO DA VITORIA", "uf": "PR", "produto": "etanol", "media": 4.59, "min": 4.39, "max": 4.89, "n": 8, "data": "15/12/2026"}, {"cidade": "UNIAO DA VITORIA", "uf": "PR", "produto": "gasolina", "media": 6.61, "min": 6.29, "max": 6.88, "n": 8, "data": "15/12/2026"}, {"cidade": "URUGUAIANA", "uf": "RS", "produto": "diesel", "media": 7.11, "min": 6.91, "max": 7.35, "n": 4, "data": "16/12/2026"}, {"cidade": "URUGUAIANA", "uf": "RS", "produto": "diesel_s10", "media": 7.28, "min": 6.99, "max": 7.66, "n": 8, "data": "16/12/2026"}, {"cidade": "URUGUAIANA", "uf": "RS", "produto": "etanol", "media": 5.49, "min": 5.49, "max": 5.49, "n": 1, "data": "15/12/2026"}, {"cidade": "URUGUAIANA", "uf": "RS", "produto": "gasolina", "media": 6.46, "min": 6.19, "max": 6.59, "n": 8, "data": "16/12/2026"}, {"cidade": "VACARIA", "uf": "RS", "produto": "diesel", "media": 6.73, "min": 6.17, "max": 6.99, "n": 8, "data": "16/12/2026"}, {"cidade": "VACARIA", "uf": "RS", "produto": "diesel_s10", "media": 6.9, "min": 6.79, "max": 7.04, "n": 8, "data": "16/12/2026"}, {"cidade": "VACARIA", "uf": "RS", "produto": "etanol", "media": 4.96, "min": 4.75, "max": 5.19, "n": 4, "data": "16/12/2026"}, {"cidade": "VACARIA", "uf": "RS", "produto": "gasolina", "media": 6.18, "min": 5.92, "max": 6.49, "n": 8, "data": "16/12/2026"}, {"cidade": "VALENCA", "uf": "BA", "produto": "diesel", "media": 6.71, "min": 6.64, "max": 7.04, "n": 6, "data": "16/12/2026"}, {"cidade": "VALENCA", "uf": "BA", "produto": "diesel_s10", "media": 6.88, "min": 6.69, "max": 7.59, "n": 7, "data": "16/12/2026"}, {"cidade": "VALENCA", "uf": "BA", "produto": "etanol", "media": 4.9, "min": 4.86, "max": 4.99, "n": 7, "data": "16/12/2026"}, {"cidade": "VALENCA", "uf": "BA", "produto": "gasolina", "media": 6.87, "min": 6.77, "max": 7.39, "n": 7, "data": "16/12/2026"}, {"cidade": "VALENCA", "uf": "RJ", "produto": "diesel", "media": 6.88, "min": 6.85, "max": 6.89, "n": 4, "data": "14/12/2026"}, {"cidade": "VALENCA", "uf": "RJ", "produto": "diesel_s10", "media": 7.28, "min": 7.25, "max": 7.29, "n": 5, "data": "14/12/2026"}, {"cidade": "VALENCA", "uf": "RJ", "produto": "etanol", "media": 4.88, "min": 4.69, "max": 5.17, "n": 6, "data": "14/12/2026"}, {"cidade": "VALENCA", "uf": "RJ", "produto": "gasolina", "media": 6.65, "min": 6.39, "max": 6.89, "n": 8, "data": "14/12/2026"}, {"cidade": "VALINHOS", "uf": "SP", "produto": "diesel", "media": 6.84, "min": 6.49, "max": 7.19, "n": 2, "data": "17/12/2026"}, {"cidade": "VALINHOS", "uf": "SP", "produto": "diesel_s10", "media": 7.22, "min": 6.99, "max": 7.39, "n": 3, "data": "17/12/2026"}, {"cidade": "VALINHOS", "uf": "SP", "produto": "etanol", "media": 4.29, "min": 4.09, "max": 4.47, "n": 5, "data": "17/12/2026"}, {"cidade": "VALINHOS", "uf": "SP", "produto": "gasolina", "media": 6.33, "min": 5.89, "max": 6.79, "n": 5, "data": "17/12/2026"}, {"cidade": "VALPARAISO DE GOIAS", "uf": "GO", "produto": "diesel", "media": 6.89, "min": 6.79, "max": 6.99, "n": 2, "data": "16/12/2026"}, {"cidade": "VALPARAISO DE GOIAS", "uf": "GO", "produto": "diesel_s10", "media": 7.07, "min": 6.49, "max": 7.29, "n": 5, "data": "17/12/2026"}, {"cidade": "VALPARAISO DE GOIAS", "uf": "GO", "produto": "etanol", "media": 4.53, "min": 4.53, "max": 4.53, "n": 9, "data": "17/12/2026"}, {"cidade": "VALPARAISO DE GOIAS", "uf": "GO", "produto": "gasolina", "media": 6.55, "min": 6.55, "max": 6.55, "n": 9, "data": "17/12/2026"}, {"cidade": "VARGINHA", "uf": "MG", "produto": "diesel", "media": 6.99, "min": 6.99, "max": 6.99, "n": 2, "data": "16/12/2026"}, {"cidade": "VARGINHA", "uf": "MG", "produto": "diesel_s10", "media": 7.29, "min": 6.99, "max": 7.59, "n": 3, "data": "16/12/2026"}, {"cidade": "VARGINHA", "uf": "MG", "produto": "etanol", "media": 4.49, "min": 4.39, "max": 4.59, "n": 3, "data": "16/12/2026"}, {"cidade": "VARGINHA", "uf": "MG", "produto": "gasolina", "media": 6.36, "min": 5.99, "max": 6.69, "n": 3, "data": "16/12/2026"}, {"cidade": "VARZEA GRANDE", "uf": "MT", "produto": "diesel", "media": 6.95, "min": 6.43, "max": 7.49, "n": 10, "data": "18/12/2026"}, {"cidade": "VARZEA GRANDE", "uf": "MT", "produto": "diesel_s10", "media": 7.34, "min": 6.43, "max": 7.79, "n": 10, "data": "18/12/2026"}, {"cidade": "VARZEA GRANDE", "uf": "MT", "produto": "etanol", "media": 4.37, "min": 4.35, "max": 4.39, "n": 17, "data": "18/12/2026"}, {"cidade": "VARZEA GRANDE", "uf": "MT", "produto": "gasolina", "media": 6.86, "min": 6.75, "max": 6.99, "n": 17, "data": "18/12/2026"}, {"cidade": "VARZEA PAULISTA", "uf": "SP", "produto": "diesel", "media": 6.63, "min": 6.39, "max": 6.77, "n": 4, "data": "18/12/2026"}, {"cidade": "VARZEA PAULISTA", "uf": "SP", "produto": "diesel_s10", "media": 6.98, "min": 6.59, "max": 7.51, "n": 7, "data": "18/12/2026"}, {"cidade": "VARZEA PAULISTA", "uf": "SP", "produto": "etanol", "media": 4.29, "min": 3.99, "max": 4.45, "n": 8, "data": "18/12/2026"}, {"cidade": "VARZEA PAULISTA", "uf": "SP", "produto": "gasolina", "media": 6.22, "min": 5.99, "max": 6.56, "n": 8, "data": "18/12/2026"}, {"cidade": "VIAMAO", "uf": "RS", "produto": "diesel", "media": 6.96, "min": 6.69, "max": 7.24, "n": 2, "data": "17/12/2026"}, {"cidade": "VIAMAO", "uf": "RS", "produto": "diesel_s10", "media": 7.06, "min": 6.79, "max": 7.34, "n": 2, "data": "17/12/2026"}, {"cidade": "VIAMAO", "uf": "RS", "produto": "etanol", "media": 4.99, "min": 4.99, "max": 4.99, "n": 1, "data": "17/12/2026"}, {"cidade": "VIAMAO", "uf": "RS", "produto": "gasolina", "media": 5.99, "min": 5.99, "max": 5.99, "n": 2, "data": "17/12/2026"}, {"cidade": "VICOSA", "uf": "MG", "produto": "diesel", "media": 7.09, "min": 6.99, "max": 7.19, "n": 2, "data": "16/12/2026"}, {"cidade": "VICOSA", "uf": "MG", "produto": "diesel_s10", "media": 7.18, "min": 6.99, "max": 7.39, "n": 5, "data": "16/12/2026"}, {"cidade": "VICOSA", "uf": "MG", "produto": "etanol", "media": 4.38, "min": 4.14, "max": 4.55, "n": 7, "data": "16/12/2026"}, {"cidade": "VICOSA", "uf": "MG", "produto": "gasolina", "media": 6.56, "min": 6.29, "max": 6.66, "n": 8, "data": "16/12/2026"}, {"cidade": "VIDEIRA", "uf": "SC", "produto": "diesel", "media": 7.08, "min": 6.81, "max": 7.29, "n": 4, "data": "16/12/2026"}, {"cidade": "VIDEIRA", "uf": "SC", "produto": "diesel_s10", "media": 7.26, "min": 6.99, "max": 7.42, "n": 5, "data": "16/12/2026"}, {"cidade": "VIDEIRA", "uf": "SC", "produto": "etanol", "media": 4.92, "min": 4.69, "max": 5.07, "n": 3, "data": "16/12/2026"}, {"cidade": "VIDEIRA", "uf": "SC", "produto": "gasolina", "media": 6.47, "min": 6.25, "max": 6.65, "n": 7, "data": "16/12/2026"}, {"cidade": "VILA VELHA", "uf": "ES", "produto": "diesel", "media": 6.64, "min": 6.49, "max": 6.79, "n": 6, "data": "18/12/2026"}, {"cidade": "VILA VELHA", "uf": "ES", "produto": "diesel_s10", "media": 6.81, "min": 6.59, "max": 6.99, "n": 10, "data": "18/12/2026"}, {"cidade": "VILA VELHA", "uf": "ES", "produto": "etanol", "media": 4.9, "min": 4.49, "max": 5.09, "n": 14, "data": "18/12/2026"}, {"cidade": "VILA VELHA", "uf": "ES", "produto": "gasolina", "media": 6.36, "min": 6.09, "max": 6.49, "n": 16, "data": "18/12/2026"}, {"cidade": "VILHENA", "uf": "RO", "produto": "diesel", "media": 7.29, "min": 6.99, "max": 7.44, "n": 4, "data": "14/12/2026"}, {"cidade": "VILHENA", "uf": "RO", "produto": "diesel_s10", "media": 7.52, "min": 7.24, "max": 7.99, "n": 8, "data": "14/12/2026"}, {"cidade": "VILHENA", "uf": "RO", "produto": "etanol", "media": 5.21, "min": 5.09, "max": 5.3, "n": 5, "data": "14/12/2026"}, {"cidade": "VILHENA", "uf": "RO", "produto": "gasolina", "media": 7.44, "min": 7.33, "max": 7.49, "n": 7, "data": "14/12/2026"}, {"cidade": "VITORIA", "uf": "ES", "produto": "diesel_s10", "media": 6.87, "min": 6.75, "max": 6.99, "n": 2, "data": "14/12/2026"}, {"cidade": "VITORIA", "uf": "ES", "produto": "etanol", "media": 4.86, "min": 4.49, "max": 5.09, "n": 7, "data": "14/12/2026"}, {"cidade": "VITORIA", "uf": "ES", "produto": "gasolina", "media": 6.36, "min": 6.19, "max": 6.49, "n": 12, "data": "14/12/2026"}, {"cidade": "VITORIA DA CONQUISTA", "uf": "BA", "produto": "diesel", "media": 6.42, "min": 6.2, "max": 6.89, "n": 7, "data": "14/12/2026"}, {"cidade": "VITORIA DA CONQUISTA", "uf": "BA", "produto": "diesel_s10", "media": 6.74, "min": 6.34, "max": 7.29, "n": 9, "data": "14/12/2026"}, {"cidade": "VITORIA DA CONQUISTA", "uf": "BA", "produto": "etanol", "media": 4.5, "min": 4.35, "max": 4.69, "n": 12, "data": "14/12/2026"}, {"cidade": "VITORIA DA CONQUISTA", "uf": "BA", "produto": "gasolina", "media": 6.98, "min": 6.95, "max": 6.99, "n": 15, "data": "14/12/2026"}, {"cidade": "VITORIA DE SANTO ANTAO", "uf": "PE", "produto": "diesel_s10", "media": 6.4, "min": 6.34, "max": 6.79, "n": 8, "data": "16/12/2026"}, {"cidade": "VITORIA DE SANTO ANTAO", "uf": "PE", "produto": "etanol", "media": 4.8, "min": 4.79, "max": 4.89, "n": 8, "data": "16/12/2026"}, {"cidade": "VITORIA DE SANTO ANTAO", "uf": "PE", "produto": "gasolina", "media": 6.42, "min": 6.39, "max": 6.59, "n": 8, "data": "16/12/2026"}, {"cidade": "VOLTA REDONDA", "uf": "RJ", "produto": "diesel", "media": 7.04, "min": 6.79, "max": 7.19, "n": 3, "data": "14/12/2026"}, {"cidade": "VOLTA REDONDA", "uf": "RJ", "produto": "diesel_s10", "media": 7.23, "min": 6.99, "max": 7.49, "n": 8, "data": "14/12/2026"}, {"cidade": "VOLTA REDONDA", "uf": "RJ", "produto": "etanol", "media": 5.2, "min": 4.99, "max": 5.39, "n": 10, "data": "14/12/2026"}, {"cidade": "VOLTA REDONDA", "uf": "RJ", "produto": "gasolina", "media": 6.93, "min": 6.74, "max": 7.09, "n": 11, "data": "14/12/2026"}, {"cidade": "VOTORANTIM", "uf": "SP", "produto": "diesel", "media": 6.99, "min": 6.19, "max": 7.53, "n": 4, "data": "15/12/2026"}, {"cidade": "VOTORANTIM", "uf": "SP", "produto": "diesel_s10", "media": 6.67, "min": 6.29, "max": 7.39, "n": 4, "data": "15/12/2026"}, {"cidade": "VOTORANTIM", "uf": "SP", "produto": "etanol", "media": 4.21, "min": 3.89, "max": 4.59, "n": 8, "data": "15/12/2026"}, {"cidade": "VOTORANTIM", "uf": "SP", "produto": "gasolina", "media": 6.31, "min": 5.79, "max": 6.75, "n": 8, "data": "15/12/2026"}, {"cidade": "VOTUPORANGA", "uf": "SP", "produto": "diesel", "media": 6.62, "min": 6.54, "max": 6.69, "n": 4, "data": "15/12/2026"}, {"cidade": "VOTUPORANGA", "uf": "SP", "produto": "diesel_s10", "media": 6.84, "min": 6.74, "max": 6.99, "n": 4, "data": "15/12/2026"}, {"cidade": "VOTUPORANGA", "uf": "SP", "produto": "etanol", "media": 3.83, "min": 3.59, "max": 3.99, "n": 9, "data": "15/12/2026"}, {"cidade": "VOTUPORANGA", "uf": "SP", "produto": "gasolina", "media": 6.19, "min": 5.59, "max": 6.39, "n": 7, "data": "15/12/2026"}, {"cidade": "XANXERE", "uf": "SC", "produto": "diesel", "media": 6.69, "min": 6.39, "max": 6.99, "n": 4, "data": "17/12/2026"}, {"cidade": "XANXERE", "uf": "SC", "produto": "diesel_s10", "media": 7.15, "min": 6.89, "max": 7.39, "n": 7, "data": "17/12/2026"}, {"cidade": "XANXERE", "uf": "SC", "produto": "etanol", "media": 4.92, "min": 4.79, "max": 4.99, "n": 3, "data": "17/12/2026"}, {"cidade": "XANXERE", "uf": "SC", "produto": "gasolina", "media": 6.21, "min": 5.95, "max": 6.58, "n": 8, "data": "17/12/2026"}];
const POSTOS_SEED = [{"cidade": "ARACAJU", "uf": "SE", "produto": "diesel_s10", "revenda": "Posto Carmopolis", "bairro": "Industrial", "bandeira": "Branca", "preco": 6.77}, {"cidade": "ARACAJU", "uf": "SE", "produto": "diesel_s10", "revenda": "J. L. Oliveira & Barros Ltda", "bairro": "Getulio Vargas", "bandeira": "Vibra", "preco": 7.39}, {"cidade": "ARACAJU", "uf": "SE", "produto": "etanol", "revenda": "Posto Barão", "bairro": "Centro", "bandeira": "Branca", "preco": 5.1}, {"cidade": "ARACAJU", "uf": "SE", "produto": "etanol", "revenda": "Posto São Paulo", "bairro": "Centro", "bandeira": "Vibra", "preco": 5.1}, {"cidade": "ARACAJU", "uf": "SE", "produto": "etanol", "revenda": "Posto Auto Center", "bairro": "Luzia", "bandeira": "Vibra", "preco": 5.1}, {"cidade": "ARACAJU", "uf": "SE", "produto": "gasolina", "revenda": "Posto Barão", "bairro": "Centro", "bandeira": "Branca", "preco": 6.82}, {"cidade": "ARACAJU", "uf": "SE", "produto": "gasolina", "revenda": "Posto Trevo Ii", "bairro": "Ponto Novo", "bandeira": "Vibra", "preco": 6.82}, {"cidade": "ARACAJU", "uf": "SE", "produto": "gasolina", "revenda": "Posto São Paulo", "bairro": "Centro", "bandeira": "Vibra", "preco": 6.82}, {"cidade": "BELEM", "uf": "PA", "produto": "diesel_s10", "revenda": "Posto Iccar Ltda", "bairro": "Val-De-Caes", "bandeira": "J.R Distribuidora", "preco": 6.71}, {"cidade": "BELEM", "uf": "PA", "produto": "diesel_s10", "revenda": "Posto Iccar Ltda", "bairro": "Bengui", "bandeira": "J.R Distribuidora", "preco": 6.71}, {"cidade": "BELEM", "uf": "PA", "produto": "diesel_s10", "revenda": "M M Auto Posto", "bairro": "Marco", "bandeira": "Branca", "preco": 7.19}, {"cidade": "BELEM", "uf": "PA", "produto": "etanol", "revenda": "Posto Iccar Ltda", "bairro": "Pedreira", "bandeira": "J.R Distribuidora", "preco": 4.13}, {"cidade": "BELEM", "uf": "PA", "produto": "etanol", "revenda": "Posto Iccar Ltda", "bairro": "Val-De-Caes", "bandeira": "J.R Distribuidora", "preco": 4.13}, {"cidade": "BELEM", "uf": "PA", "produto": "etanol", "revenda": "Posto Iccar Ltda", "bairro": "Bengui", "bandeira": "J.R Distribuidora", "preco": 4.13}, {"cidade": "BELEM", "uf": "PA", "produto": "gasolina", "revenda": "Posto Iccar Ltda", "bairro": "Pedreira", "bandeira": "J.R Distribuidora", "preco": 5.57}, {"cidade": "BELEM", "uf": "PA", "produto": "gasolina", "revenda": "Posto Iccar Ltda", "bairro": "Val-De-Caes", "bandeira": "J.R Distribuidora", "preco": 5.57}, {"cidade": "BELEM", "uf": "PA", "produto": "gasolina", "revenda": "Posto Iccar Ltda", "bairro": "Bengui", "bandeira": "J.R Distribuidora", "preco": 5.57}, {"cidade": "BELO HORIZONTE", "uf": "MG", "produto": "diesel", "revenda": "Posto Macpetro", "bairro": "Santa Monica", "bandeira": "Branca", "preco": 6.28}, {"cidade": "BELO HORIZONTE", "uf": "MG", "produto": "diesel", "revenda": "Posto Bruna", "bairro": "Dom Bosco", "bandeira": "Ipiranga", "preco": 6.49}, {"cidade": "BELO HORIZONTE", "uf": "MG", "produto": "diesel", "revenda": "Posto Arrudao", "bairro": "Paraiso", "bandeira": "Vibra", "preco": 6.49}, {"cidade": "BELO HORIZONTE", "uf": "MG", "produto": "diesel_s10", "revenda": "Posto Macpetro", "bairro": "Santa Monica", "bandeira": "Branca", "preco": 6.58}, {"cidade": "BELO HORIZONTE", "uf": "MG", "produto": "diesel_s10", "revenda": "Posto Ouro Fino  Ii", "bairro": "Sao Joao Batista", "bandeira": "Vibra", "preco": 6.77}, {"cidade": "BELO HORIZONTE", "uf": "MG", "produto": "diesel_s10", "revenda": "Posto Minas Shopping", "bairro": "Uniao", "bandeira": "Vibra", "preco": 6.79}, {"cidade": "BELO HORIZONTE", "uf": "MG", "produto": "etanol", "revenda": "Posto Dom Bosco", "bairro": "Padre Eustaquio", "bandeira": "Raizen", "preco": 4.15}, {"cidade": "BELO HORIZONTE", "uf": "MG", "produto": "etanol", "revenda": "Posto Wap Ltda", "bairro": "Vila Futuro", "bandeira": "Raizen", "preco": 4.15}, {"cidade": "BELO HORIZONTE", "uf": "MG", "produto": "etanol", "revenda": "Posto Paulistinha Ltda", "bairro": "Carlos Prates", "bandeira": "Raizen", "preco": 4.19}, {"cidade": "BELO HORIZONTE", "uf": "MG", "produto": "gasolina", "revenda": "Posto Dom Bosco", "bairro": "Padre Eustaquio", "bandeira": "Raizen", "preco": 6.15}, {"cidade": "BELO HORIZONTE", "uf": "MG", "produto": "gasolina", "revenda": "Posto Wap Ltda", "bairro": "Vila Futuro", "bandeira": "Raizen", "preco": 6.15}, {"cidade": "BELO HORIZONTE", "uf": "MG", "produto": "gasolina", "revenda": "Posto Macpetro", "bairro": "Santa Monica", "bandeira": "Branca", "preco": 6.22}, {"cidade": "BOA VISTA", "uf": "RR", "produto": "diesel", "revenda": "Auto Posto Premium Ltda", "bairro": "Santa Teresa", "bandeira": "Vibra", "preco": 7.26}, {"cidade": "BOA VISTA", "uf": "RR", "produto": "diesel", "revenda": "Auto Posto Premium Ltda", "bairro": "Santa Tereza", "bandeira": "Atem' S", "preco": 7.26}, {"cidade": "BOA VISTA", "uf": "RR", "produto": "diesel", "revenda": "Auto Posto Premium Ltda", "bairro": "Carana", "bandeira": "Atem' S", "preco": 7.26}, {"cidade": "BOA VISTA", "uf": "RR", "produto": "diesel_s10", "revenda": "Auto Posto Premium Ltda", "bairro": "Santa Tereza", "bandeira": "Atem' S", "preco": 7.38}, {"cidade": "BOA VISTA", "uf": "RR", "produto": "diesel_s10", "revenda": "Auto Posto Premium Ltda", "bairro": "Carana", "bandeira": "Atem' S", "preco": 7.38}, {"cidade": "BOA VISTA", "uf": "RR", "produto": "diesel_s10", "revenda": "Auto Posto Cinco Estrelas Ltda", "bairro": "Caimbe", "bandeira": "Branca", "preco": 7.4}, {"cidade": "BOA VISTA", "uf": "RR", "produto": "etanol", "revenda": "Posto Bandeirante", "bairro": "Sao Francisco", "bandeira": "Vibra", "preco": 5.37}, {"cidade": "BOA VISTA", "uf": "RR", "produto": "etanol", "revenda": "Arnogas & Cia Ltda", "bairro": "Aeroporto", "bandeira": "Vibra", "preco": 5.37}, {"cidade": "BOA VISTA", "uf": "RR", "produto": "etanol", "revenda": "Roraipetro Roraima Petroleo Ltda", "bairro": "Centro", "bandeira": "Branca", "preco": 5.37}, {"cidade": "BOA VISTA", "uf": "RR", "produto": "gasolina", "revenda": "Auto Posto Cinco Estrelas Ltda", "bairro": "Caimbe", "bandeira": "Branca", "preco": 7.57}, {"cidade": "BOA VISTA", "uf": "RR", "produto": "gasolina", "revenda": "Martins Auto Posto", "bairro": "Santa Tereza", "bandeira": "Vibra", "preco": 7.57}, {"cidade": "BOA VISTA", "uf": "RR", "produto": "gasolina", "revenda": "Auto Posto Karakas", "bairro": "Cinturao Verde", "bandeira": "Vibra", "preco": 7.57}, {"cidade": "BRASILIA", "uf": "DF", "produto": "diesel", "revenda": "Cascol Combustiveis Para Veiculos Ltda", "bairro": "Sia", "bandeira": "Vibra", "preco": 6.59}, {"cidade": "BRASILIA", "uf": "DF", "produto": "diesel", "revenda": "Auto Posto Chaves Ltda", "bairro": "Recanto Das Emas", "bandeira": "Vibra", "preco": 6.79}, {"cidade": "BRASILIA", "uf": "DF", "produto": "diesel", "revenda": "Cascol Combustiveis Para Veiculos Ltda", "bairro": "Ceilandia", "bandeira": "Branca", "preco": 6.98}, {"cidade": "BRASILIA", "uf": "DF", "produto": "diesel_s10", "revenda": "Auto Posto Chaves Ltda", "bairro": "Recanto Das Emas", "bandeira": "Vibra", "preco": 6.84}, {"cidade": "BRASILIA", "uf": "DF", "produto": "diesel_s10", "revenda": "Posto J P", "bairro": "Norte (Aguas Claras)", "bandeira": "Branca", "preco": 6.99}, {"cidade": "BRASILIA", "uf": "DF", "produto": "diesel_s10", "revenda": "Auto Posto Rocha", "bairro": "Samambaia", "bandeira": "Branca", "preco": 6.99}, {"cidade": "BRASILIA", "uf": "DF", "produto": "etanol", "revenda": "Cascol Combustiveis Para Veiculos Ltda", "bairro": "Taguatinga Sul", "bandeira": "Branca", "preco": 4.25}, {"cidade": "BRASILIA", "uf": "DF", "produto": "etanol", "revenda": "Posto Governador", "bairro": "Taguatinga Centro (Taguatinga)", "bandeira": "Nexta", "preco": 4.27}, {"cidade": "BRASILIA", "uf": "DF", "produto": "etanol", "revenda": "Auto Posto Esquina Limitada", "bairro": "Asa Norte", "bandeira": "Ipiranga", "preco": 4.29}, {"cidade": "BRASILIA", "uf": "DF", "produto": "gasolina", "revenda": "Auto Posto Chaves Ltda", "bairro": "Recanto Das Emas", "bandeira": "Vibra", "preco": 6.18}, {"cidade": "BRASILIA", "uf": "DF", "produto": "gasolina", "revenda": "Auto Posto Esquina Limitada", "bairro": "Asa Norte", "bandeira": "Ipiranga", "preco": 6.19}, {"cidade": "BRASILIA", "uf": "DF", "produto": "gasolina", "revenda": "Auto Posto Sof Norte Ltda", "bairro": "Asa Norte", "bandeira": "Raizen", "preco": 6.19}, {"cidade": "CAMPO GRANDE", "uf": "MS", "produto": "diesel", "revenda": "Posto São Cristóvão", "bairro": "Vila Sao Francisco", "bandeira": "Taurus", "preco": 6.48}, {"cidade": "CAMPO GRANDE", "uf": "MS", "produto": "diesel", "revenda": "Posteko", "bairro": "Santo Amaro", "bandeira": "Branca", "preco": 6.49}, {"cidade": "CAMPO GRANDE", "uf": "MS", "produto": "diesel", "revenda": "Posto Campo Verde", "bairro": "Vila Bandeirantes", "bandeira": "Taurus", "preco": 6.57}, {"cidade": "CAMPO GRANDE", "uf": "MS", "produto": "diesel_s10", "revenda": "Posteko", "bairro": "Santo Amaro", "bandeira": "Branca", "preco": 6.5}, {"cidade": "CAMPO GRANDE", "uf": "MS", "produto": "diesel_s10", "revenda": "Posto Saito União", "bairro": "Parque Residencial Dos Girassois", "bandeira": "Ipiranga", "preco": 6.97}, {"cidade": "CAMPO GRANDE", "uf": "MS", "produto": "diesel_s10", "revenda": "Posto Independência Locatelli", "bairro": "Vila Sobrinho", "bandeira": "Ipiranga", "preco": 6.99}, {"cidade": "CAMPO GRANDE", "uf": "MS", "produto": "etanol", "revenda": "Posteko", "bairro": "Santo Amaro", "bandeira": "Branca", "preco": 3.94}, {"cidade": "CAMPO GRANDE", "uf": "MS", "produto": "etanol", "revenda": "Auto Posto Morenao", "bairro": "Vila Progresso", "bandeira": "Royal Fic", "preco": 3.95}, {"cidade": "CAMPO GRANDE", "uf": "MS", "produto": "etanol", "revenda": "Posto Modelo", "bairro": "Vila Progresso", "bandeira": "Taurus", "preco": 3.95}, {"cidade": "CAMPO GRANDE", "uf": "MS", "produto": "gasolina", "revenda": "Posto Acacia", "bairro": "Centro", "bandeira": "Branca", "preco": 6.05}, {"cidade": "CAMPO GRANDE", "uf": "MS", "produto": "gasolina", "revenda": "Auto Posto Morenao", "bairro": "Vila Progresso", "bandeira": "Royal Fic", "preco": 6.05}, {"cidade": "CAMPO GRANDE", "uf": "MS", "produto": "gasolina", "revenda": "Petroradio", "bairro": "Vl Frederico Portinho Pache", "bandeira": "Branca", "preco": 6.05}, {"cidade": "CUIABA", "uf": "MT", "produto": "diesel", "revenda": "Posto Pensilvania", "bairro": "Cidade Alta", "bandeira": "Vibra", "preco": 6.45}, {"cidade": "CUIABA", "uf": "MT", "produto": "diesel", "revenda": "Posto Vip Miguel Sutil", "bairro": "Alvorada", "bandeira": "Vibra", "preco": 6.49}, {"cidade": "CUIABA", "uf": "MT", "produto": "diesel", "revenda": "Leonisia N. N. Barroso Ltda", "bairro": "Bosque Da Saude", "bandeira": "Vibra", "preco": 6.89}, {"cidade": "CUIABA", "uf": "MT", "produto": "diesel_s10", "revenda": "Auto Posto Vitoria Ltda", "bairro": "Praeiro", "bandeira": "Branca", "preco": 6.97}, {"cidade": "CUIABA", "uf": "MT", "produto": "diesel_s10", "revenda": "Posto Santa Elisa", "bairro": "Campo Velho", "bandeira": "Branca", "preco": 6.97}, {"cidade": "CUIABA", "uf": "MT", "produto": "diesel_s10", "revenda": "Posto Realeza", "bairro": "Porto", "bandeira": "Branca", "preco": 6.97}, {"cidade": "CUIABA", "uf": "MT", "produto": "etanol", "revenda": "Posto Santa Elisa", "bairro": "Campo Velho", "bandeira": "Branca", "preco": 4.17}, {"cidade": "CUIABA", "uf": "MT", "produto": "etanol", "revenda": "Posto Positivo", "bairro": "Dom Aquino", "bandeira": "Branca", "preco": 4.17}, {"cidade": "CUIABA", "uf": "MT", "produto": "etanol", "revenda": "Posto Flamboynt", "bairro": "Morada Da Serra", "bandeira": "Vibra", "preco": 4.27}, {"cidade": "CUIABA", "uf": "MT", "produto": "gasolina", "revenda": "Posto Santa Elisa", "bairro": "Campo Velho", "bandeira": "Branca", "preco": 6.59}, {"cidade": "CUIABA", "uf": "MT", "produto": "gasolina", "revenda": "Posto Positivo", "bairro": "Dom Aquino", "bandeira": "Branca", "preco": 6.59}, {"cidade": "CUIABA", "uf": "MT", "produto": "gasolina", "revenda": "Posto Realeza", "bairro": "Porto", "bandeira": "Branca", "preco": 6.77}, {"cidade": "CURITIBA", "uf": "PR", "produto": "diesel", "revenda": "Max Posto", "bairro": "Cajuru", "bandeira": "Vibra", "preco": 6.39}, {"cidade": "CURITIBA", "uf": "PR", "produto": "diesel", "revenda": "Auto Posto Ravena Ltda", "bairro": "Parolin", "bandeira": "Ipiranga", "preco": 6.59}, {"cidade": "CURITIBA", "uf": "PR", "produto": "diesel_s10", "revenda": "Auto Posto Ilha Verde", "bairro": "Campo Comprido", "bandeira": "Vibra", "preco": 6.49}, {"cidade": "CURITIBA", "uf": "PR", "produto": "diesel_s10", "revenda": "Auto Posto Campo Comprido Ltda", "bairro": "Campo Comprido", "bandeira": "Branca", "preco": 6.59}, {"cidade": "CURITIBA", "uf": "PR", "produto": "diesel_s10", "revenda": "Pelikano", "bairro": "Vila Tingui", "bandeira": "Branca", "preco": 6.87}, {"cidade": "CURITIBA", "uf": "PR", "produto": "etanol", "revenda": "Ortona", "bairro": "Juveve", "bandeira": "Nexta", "preco": 4.05}, {"cidade": "CURITIBA", "uf": "PR", "produto": "etanol", "revenda": "Auto Posto Ilha Verde", "bairro": "Campo Comprido", "bandeira": "Vibra", "preco": 4.55}, {"cidade": "CURITIBA", "uf": "PR", "produto": "etanol", "revenda": "Auto Posto Campo Comprido Ltda", "bairro": "Campo Comprido", "bandeira": "Branca", "preco": 4.55}, {"cidade": "CURITIBA", "uf": "PR", "produto": "gasolina", "revenda": "Ortona", "bairro": "Juveve", "bandeira": "Nexta", "preco": 6.0}, {"cidade": "CURITIBA", "uf": "PR", "produto": "gasolina", "revenda": "Auto Posto Ilha Verde", "bairro": "Campo Comprido", "bandeira": "Vibra", "preco": 6.55}, {"cidade": "CURITIBA", "uf": "PR", "produto": "gasolina", "revenda": "Auto Posto Campo Comprido Ltda", "bairro": "Campo Comprido", "bandeira": "Branca", "preco": 6.55}, {"cidade": "FLORIANOPOLIS", "uf": "SC", "produto": "diesel_s10", "revenda": "Vila Rica Com De Combustivel Ltda", "bairro": "Centro", "bandeira": "Ipiranga", "preco": 7.19}, {"cidade": "FLORIANOPOLIS", "uf": "SC", "produto": "diesel_s10", "revenda": "Posto Primos Do Campeche Ltda.", "bairro": "Campeche", "bandeira": "Branca", "preco": 7.19}, {"cidade": "FLORIANOPOLIS", "uf": "SC", "produto": "diesel_s10", "revenda": "Posto Avenida", "bairro": "Agronomica", "bandeira": "Vibra", "preco": 7.69}, {"cidade": "FLORIANOPOLIS", "uf": "SC", "produto": "etanol", "revenda": "Sulcar Posto De Servicos Ltda", "bairro": "Pantanal", "bandeira": "Branca", "preco": 4.39}, {"cidade": "FLORIANOPOLIS", "uf": "SC", "produto": "etanol", "revenda": "Vila Rica Com De Combustivel Ltda", "bairro": "Centro", "bandeira": "Ipiranga", "preco": 4.49}, {"cidade": "FLORIANOPOLIS", "uf": "SC", "produto": "etanol", "revenda": "Posto Avenida", "bairro": "Agronomica", "bandeira": "Vibra", "preco": 4.79}, {"cidade": "FLORIANOPOLIS", "uf": "SC", "produto": "gasolina", "revenda": "Vila Rica Com De Combustivel Ltda", "bairro": "Centro", "bandeira": "Ipiranga", "preco": 5.99}, {"cidade": "FLORIANOPOLIS", "uf": "SC", "produto": "gasolina", "revenda": "Posto Central Comercio De Combustiveis Ltda", "bairro": "Centro", "bandeira": "Ipiranga", "preco": 5.99}, {"cidade": "FLORIANOPOLIS", "uf": "SC", "produto": "gasolina", "revenda": "Sulcar Posto De Servicos Ltda", "bairro": "Pantanal", "bandeira": "Branca", "preco": 6.25}, {"cidade": "FORTALEZA", "uf": "CE", "produto": "diesel_s10", "revenda": ".", "bairro": "Messejana", "bandeira": "Raizen", "preco": 6.66}, {"cidade": "FORTALEZA", "uf": "CE", "produto": "diesel_s10", "revenda": "Sobral & Palacio Petroleo Ltda", "bairro": "Messejana", "bandeira": "Raizen", "preco": 6.69}, {"cidade": "FORTALEZA", "uf": "CE", "produto": "diesel_s10", "revenda": "Posto Rosa Dos Ventos", "bairro": "Aracape", "bandeira": "Raizen", "preco": 6.74}, {"cidade": "FORTALEZA", "uf": "CE", "produto": "etanol", "revenda": "Chaves Comercio De Derivados De Petroleo Ltda", "bairro": "Planalto Ayrton Senna", "bandeira": "Vibra", "preco": 4.64}, {"cidade": "FORTALEZA", "uf": "CE", "produto": "etanol", "revenda": " Posto Magalhaes Iv", "bairro": "Planalto Ayrton Senna", "bandeira": "Vibra", "preco": 4.64}, {"cidade": "FORTALEZA", "uf": "CE", "produto": "etanol", "revenda": "Uirapuru Comércio De Combustiveis Ltda", "bairro": "Boa Vista", "bandeira": "Raizen", "preco": 4.67}, {"cidade": "FORTALEZA", "uf": "CE", "produto": "gasolina", "revenda": "Sobral & Palacio Petroleo Ltda", "bairro": "Messejana", "bandeira": "Raizen", "preco": 6.66}, {"cidade": "FORTALEZA", "uf": "CE", "produto": "gasolina", "revenda": "Posto Leste Oeste", "bairro": "Barra Do Ceará", "bandeira": "Raizen", "preco": 6.66}, {"cidade": "FORTALEZA", "uf": "CE", "produto": "gasolina", "revenda": ".", "bairro": "Messejana", "bandeira": "Raizen", "preco": 6.66}, {"cidade": "GOIANIA", "uf": "GO", "produto": "diesel", "revenda": "Posto Monte Carlo", "bairro": "Setor Pedro Ludovico", "bandeira": "Branca", "preco": 5.79}, {"cidade": "GOIANIA", "uf": "GO", "produto": "diesel", "revenda": "Posto Caiapo Diesel", "bairro": "Cidade Jardim", "bandeira": "Branca", "preco": 5.93}, {"cidade": "GOIANIA", "uf": "GO", "produto": "diesel", "revenda": "Rede Z + Z", "bairro": "Jardim Da Luz", "bandeira": "Raizen", "preco": 6.09}, {"cidade": "GOIANIA", "uf": "GO", "produto": "diesel_s10", "revenda": "Posto Monte Carlo", "bairro": "Setor Pedro Ludovico", "bandeira": "Branca", "preco": 5.84}, {"cidade": "GOIANIA", "uf": "GO", "produto": "diesel_s10", "revenda": "Posto Xodo", "bairro": "St Pedro Ludovico", "bandeira": "Branca", "preco": 5.84}, {"cidade": "GOIANIA", "uf": "GO", "produto": "diesel_s10", "revenda": "Posto Jardim Botânico", "bairro": "Jardim Santo Antonio", "bandeira": "Ipiranga", "preco": 5.99}, {"cidade": "GOIANIA", "uf": "GO", "produto": "etanol", "revenda": "Posto Caiapo Diesel", "bairro": "Cidade Jardim", "bandeira": "Branca", "preco": 3.84}, {"cidade": "GOIANIA", "uf": "GO", "produto": "etanol", "revenda": "\"Posto Pio Xii\"", "bairro": "Rodoviario", "bandeira": "Branca", "preco": 3.85}, {"cidade": "GOIANIA", "uf": "GO", "produto": "etanol", "revenda": "Posto Cidade  Jardim", "bairro": "St Cidade Jardim", "bandeira": "Branca", "preco": 3.85}, {"cidade": "GOIANIA", "uf": "GO", "produto": "gasolina", "revenda": "Posto Caiapo Diesel", "bairro": "Cidade Jardim", "bandeira": "Branca", "preco": 5.85}, {"cidade": "GOIANIA", "uf": "GO", "produto": "gasolina", "revenda": "Posto Cidade  Jardim", "bairro": "St Cidade Jardim", "bandeira": "Branca", "preco": 5.85}, {"cidade": "GOIANIA", "uf": "GO", "produto": "gasolina", "revenda": "J. Ferro Combustiveis E Lubrificantes Ltda", "bairro": "Setor Rodoviario", "bandeira": "Branca", "preco": 5.89}, {"cidade": "JOAO PESSOA", "uf": "PB", "produto": "diesel", "revenda": "Maxi Posto Ix Ltda", "bairro": "Oitizeiro", "bandeira": "Vibra", "preco": 6.59}, {"cidade": "JOAO PESSOA", "uf": "PB", "produto": "diesel", "revenda": "Posto Frei Damião", "bairro": "Mandacaru", "bandeira": "Raizen", "preco": 6.68}, {"cidade": "JOAO PESSOA", "uf": "PB", "produto": "diesel", "revenda": "Posto Seixas", "bairro": "Penha", "bandeira": "Federal Energia", "preco": 6.96}, {"cidade": "JOAO PESSOA", "uf": "PB", "produto": "diesel_s10", "revenda": "Maxi Posto Ix Ltda", "bairro": "Oitizeiro", "bandeira": "Vibra", "preco": 6.89}, {"cidade": "JOAO PESSOA", "uf": "PB", "produto": "diesel_s10", "revenda": "Posto Frei Damião", "bairro": "Mandacaru", "bandeira": "Raizen", "preco": 6.95}, {"cidade": "JOAO PESSOA", "uf": "PB", "produto": "diesel_s10", "revenda": "Posto Santa Ana", "bairro": "Rangel", "bandeira": "Raizen", "preco": 6.97}, {"cidade": "JOAO PESSOA", "uf": "PB", "produto": "etanol", "revenda": "Posto Alternativa De Combustivel E Servico Ltda", "bairro": "Mangabeira I", "bandeira": "Ipiranga", "preco": 4.26}, {"cidade": "JOAO PESSOA", "uf": "PB", "produto": "etanol", "revenda": "Automix Comercio De Combustiveis Ltda", "bairro": "Torre", "bandeira": "Raizen", "preco": 4.29}, {"cidade": "JOAO PESSOA", "uf": "PB", "produto": "etanol", "revenda": "Posto Santa Ana", "bairro": "Rangel", "bandeira": "Raizen", "preco": 4.29}, {"cidade": "JOAO PESSOA", "uf": "PB", "produto": "gasolina", "revenda": "Posto Alternativa De Combustivel E Servico Ltda", "bairro": "Mangabeira I", "bandeira": "Ipiranga", "preco": 6.16}, {"cidade": "JOAO PESSOA", "uf": "PB", "produto": "gasolina", "revenda": "Posto Santa Ana", "bairro": "Rangel", "bandeira": "Raizen", "preco": 6.17}, {"cidade": "JOAO PESSOA", "uf": "PB", "produto": "gasolina", "revenda": "Posto Espírito Santo", "bairro": "Bairro Dos Estados", "bandeira": "Raizen", "preco": 6.17}, {"cidade": "MANAUS", "uf": "AM", "produto": "diesel", "revenda": "Naverio Navegacao Do Rio Amazonas Ltda", "bairro": "Presidente Vargas", "bandeira": "Sabbá", "preco": 6.59}, {"cidade": "MANAUS", "uf": "AM", "produto": "diesel", "revenda": "Naverio Navegacao Do Rio Amazonas Ltda", "bairro": "Adrianopolis", "bandeira": "Sabbá", "preco": 6.59}, {"cidade": "MANAUS", "uf": "AM", "produto": "diesel", "revenda": "Podium Pneus", "bairro": "Sao Geraldo", "bandeira": "Atem' S", "preco": 6.99}, {"cidade": "MANAUS", "uf": "AM", "produto": "diesel_s10", "revenda": "Naverio Navegacao Do Rio Amazonas Ltda", "bairro": "Presidente Vargas", "bandeira": "Sabbá", "preco": 6.59}, {"cidade": "MANAUS", "uf": "AM", "produto": "diesel_s10", "revenda": "Naverio Navegacao Do Rio Amazonas Ltda", "bairro": "Adrianopolis", "bandeira": "Sabbá", "preco": 6.59}, {"cidade": "MANAUS", "uf": "AM", "produto": "diesel_s10", "revenda": "Auto Posto Sideral", "bairro": "Praca 14 De Janeiro", "bandeira": "Atem' S", "preco": 6.79}, {"cidade": "MANAUS", "uf": "AM", "produto": "etanol", "revenda": "Naverio Navegacao Do Rio Amazonas Ltda", "bairro": "Presidente Vargas", "bandeira": "Sabbá", "preco": 4.39}, {"cidade": "MANAUS", "uf": "AM", "produto": "etanol", "revenda": "Posto Texaco", "bairro": "Centro", "bandeira": "Ipiranga", "preco": 4.39}, {"cidade": "MANAUS", "uf": "AM", "produto": "etanol", "revenda": "Naverio Navegacao Do Rio Amazonas Ltda", "bairro": "Adrianopolis", "bandeira": "Sabbá", "preco": 4.39}, {"cidade": "MANAUS", "uf": "AM", "produto": "gasolina", "revenda": "Tri-Zyme Representacoes Comerciais Ltda", "bairro": "Praca 14 De Janeiro", "bandeira": "Ipiranga", "preco": 5.97}, {"cidade": "MANAUS", "uf": "AM", "produto": "gasolina", "revenda": "Naverio Navegacao Do Rio Amazonas Ltda", "bairro": "Presidente Vargas", "bandeira": "Sabbá", "preco": 5.99}, {"cidade": "MANAUS", "uf": "AM", "produto": "gasolina", "revenda": "Naverio Navegacao Do Rio Amazonas Ltda", "bairro": "Adrianopolis", "bandeira": "Sabbá", "preco": 5.99}, {"cidade": "NATAL", "uf": "RN", "produto": "diesel", "revenda": "Posto Pinheiro", "bairro": "Bom Pastor", "bandeira": "Ale", "preco": 6.79}, {"cidade": "NATAL", "uf": "RN", "produto": "diesel", "revenda": "Cavalcanti & Rocha Ltda", "bairro": "Igapo", "bandeira": "Ale", "preco": 6.89}, {"cidade": "NATAL", "uf": "RN", "produto": "diesel", "revenda": "M M Comercial De Combustiveis Planalto Ltda", "bairro": "Igapo", "bandeira": "Setta Distribuidora", "preco": 6.89}, {"cidade": "NATAL", "uf": "RN", "produto": "diesel_s10", "revenda": "Postos Canaa", "bairro": "Potengi", "bandeira": "Vibra", "preco": 6.69}, {"cidade": "NATAL", "uf": "RN", "produto": "diesel_s10", "revenda": "Cais Comercio Varejista De Combustivel Ltda", "bairro": "Ribeira", "bandeira": "Branca", "preco": 6.89}, {"cidade": "NATAL", "uf": "RN", "produto": "diesel_s10", "revenda": "Cavalcanti & Rocha Ltda", "bairro": "Igapo", "bandeira": "Ale", "preco": 6.89}, {"cidade": "NATAL", "uf": "RN", "produto": "etanol", "revenda": "Posto Pinheiro", "bairro": "Neopolis", "bandeira": "Branca", "preco": 4.39}, {"cidade": "NATAL", "uf": "RN", "produto": "etanol", "revenda": "Postos Canaa", "bairro": "Potengi", "bandeira": "Vibra", "preco": 4.44}, {"cidade": "NATAL", "uf": "RN", "produto": "etanol", "revenda": "F P Combustiveis Ltda", "bairro": "Alecrim", "bandeira": "Branca", "preco": 4.44}, {"cidade": "NATAL", "uf": "RN", "produto": "gasolina", "revenda": "Postos Canaa", "bairro": "Potengi", "bandeira": "Vibra", "preco": 5.87}, {"cidade": "NATAL", "uf": "RN", "produto": "gasolina", "revenda": "Posto Pinheiro", "bairro": "Neopolis", "bandeira": "Branca", "preco": 5.88}, {"cidade": "NATAL", "uf": "RN", "produto": "gasolina", "revenda": "Posto Luana", "bairro": "Lagoa Nova", "bandeira": "Branca", "preco": 5.89}, {"cidade": "PALMAS", "uf": "TO", "produto": "diesel", "revenda": "Super Posto Portal De Palmas - Eireli", "bairro": "Taquaralto", "bandeira": "Branca", "preco": 6.69}, {"cidade": "PALMAS", "uf": "TO", "produto": "diesel", "revenda": "Auto Posto Disbrava Ltda", "bairro": "Plano  Diretor Norte", "bandeira": "Ipiranga", "preco": 7.09}, {"cidade": "PALMAS", "uf": "TO", "produto": "diesel", "revenda": "Auto Posto De Combustiveis Serra Do Carmo Ltda", "bairro": "Centro", "bandeira": "Vibra", "preco": 7.39}, {"cidade": "PALMAS", "uf": "TO", "produto": "diesel_s10", "revenda": "Posto 32", "bairro": "Plano Diretor Norte", "bandeira": "Vibra", "preco": 6.69}, {"cidade": "PALMAS", "uf": "TO", "produto": "diesel_s10", "revenda": "Auto Posto De Combustíveis Entre Serras", "bairro": "Plano Diretor Sul", "bandeira": "Branca", "preco": 6.69}, {"cidade": "PALMAS", "uf": "TO", "produto": "diesel_s10", "revenda": "Super Posto Portal De Palmas - Eireli", "bairro": "Taquaralto", "bandeira": "Branca", "preco": 6.69}, {"cidade": "PALMAS", "uf": "TO", "produto": "etanol", "revenda": "Mcm-Com De Derivados De Petroleo Ltda", "bairro": "Plano Diretor Sul", "bandeira": "Vibra", "preco": 4.88}, {"cidade": "PALMAS", "uf": "TO", "produto": "etanol", "revenda": "Santana E Castro Posto De Combustiveis Ltda", "bairro": "Plano Diretor Sul", "bandeira": "Branca", "preco": 4.89}, {"cidade": "PALMAS", "uf": "TO", "produto": "etanol", "revenda": "Superpetro Combustivel Ltda", "bairro": "Santa Fe", "bandeira": "Ipiranga", "preco": 4.89}, {"cidade": "PALMAS", "uf": "TO", "produto": "gasolina", "revenda": "Posto 32", "bairro": "Plano Diretor Norte", "bandeira": "Vibra", "preco": 6.89}, {"cidade": "PALMAS", "uf": "TO", "produto": "gasolina", "revenda": "Auto Posto De Combustíveis Entre Serras", "bairro": "Plano Diretor Sul", "bandeira": "Branca", "preco": 6.98}, {"cidade": "PALMAS", "uf": "TO", "produto": "gasolina", "revenda": "Auto Posto Disbrava Ltda", "bairro": "Plano  Diretor Norte", "bandeira": "Ipiranga", "preco": 6.98}, {"cidade": "PORTO ALEGRE", "uf": "RS", "produto": "diesel", "revenda": "Comercial De Combustiveis Via Porto Ltda", "bairro": "Vila Ipiranga", "bandeira": "Branca", "preco": 6.79}, {"cidade": "PORTO ALEGRE", "uf": "RS", "produto": "diesel", "revenda": "Tortelli Comercio De Combustiveis Ltda", "bairro": "Sao Joao", "bandeira": "Branca", "preco": 6.79}, {"cidade": "PORTO ALEGRE", "uf": "RS", "produto": "diesel", "revenda": "Sim Rede De Postos Ltda", "bairro": "Sarandi", "bandeira": "Branca", "preco": 6.79}, {"cidade": "PORTO ALEGRE", "uf": "RS", "produto": "diesel_s10", "revenda": "Vaz Comercio De Combustiveis Ltda", "bairro": "Navegantes", "bandeira": "Ipiranga", "preco": 6.39}, {"cidade": "PORTO ALEGRE", "uf": "RS", "produto": "diesel_s10", "revenda": "Posto Avenida Brasil Ltda", "bairro": "Navegantes", "bandeira": "Branca", "preco": 6.69}, {"cidade": "PORTO ALEGRE", "uf": "RS", "produto": "diesel_s10", "revenda": "Jardim Do Sol Comercio De Combustiveis Eireli", "bairro": "Cavalhada", "bandeira": "Branca", "preco": 6.69}, {"cidade": "PORTO ALEGRE", "uf": "RS", "produto": "etanol", "revenda": "Posto Agronomia", "bairro": "Sao Jose", "bandeira": "Branca", "preco": 4.36}, {"cidade": "PORTO ALEGRE", "uf": "RS", "produto": "etanol", "revenda": "Lf Castro Comercio De Combustiveis Ltda", "bairro": "Jardim Botanico", "bandeira": "Vibra", "preco": 4.36}, {"cidade": "PORTO ALEGRE", "uf": "RS", "produto": "etanol", "revenda": "Garagem Barcelona", "bairro": "Partenon", "bandeira": "Branca", "preco": 4.38}, {"cidade": "PORTO ALEGRE", "uf": "RS", "produto": "gasolina", "revenda": "Comercial De Combustiveis Intercap Ltda", "bairro": "Agronomia", "bandeira": "Branca", "preco": 5.94}, {"cidade": "PORTO ALEGRE", "uf": "RS", "produto": "gasolina", "revenda": "Posto Agronomia", "bairro": "Sao Jose", "bandeira": "Branca", "preco": 5.94}, {"cidade": "PORTO ALEGRE", "uf": "RS", "produto": "gasolina", "revenda": "Garagem Barcelona", "bairro": "Partenon", "bandeira": "Branca", "preco": 5.96}, {"cidade": "PORTO VELHO", "uf": "RO", "produto": "diesel", "revenda": "Irmaos Russi Ltda", "bairro": "Roque", "bandeira": "Vibra", "preco": 6.76}, {"cidade": "PORTO VELHO", "uf": "RO", "produto": "diesel", "revenda": "Posto Jatuarana", "bairro": "Nova Floresta", "bandeira": "Vibra", "preco": 7.0}, {"cidade": "PORTO VELHO", "uf": "RO", "produto": "diesel", "revenda": "Neyjhon Comércio De Derivados De Petróleo Ltda. - Me.", "bairro": "Flodoaldo Pontes Pinto", "bandeira": "Branca", "preco": 7.06}, {"cidade": "PORTO VELHO", "uf": "RO", "produto": "diesel_s10", "revenda": "Irmaos Russi Ltda", "bairro": "Roque", "bandeira": "Vibra", "preco": 6.93}, {"cidade": "PORTO VELHO", "uf": "RO", "produto": "diesel_s10", "revenda": "Auto Posto Pai Ii", "bairro": "Eldorado", "bandeira": "Branca", "preco": 6.95}, {"cidade": "PORTO VELHO", "uf": "RO", "produto": "diesel_s10", "revenda": "Neyjhon Comércio De Derivados De Petróleo Ltda. - Me.", "bairro": "Flodoaldo Pontes Pinto", "bandeira": "Branca", "preco": 7.12}, {"cidade": "PORTO VELHO", "uf": "RO", "produto": "etanol", "revenda": "Comercio De Derivados De Petroleo Mra Ltda", "bairro": "Escola De Policia", "bandeira": "Ipiranga", "preco": 4.88}, {"cidade": "PORTO VELHO", "uf": "RO", "produto": "etanol", "revenda": "Posto M M Kuriyama Comercio De Derivados De Petroleo  Ltda", "bairro": "Agenor De Carvalho", "bandeira": "Atem' S", "preco": 4.88}, {"cidade": "PORTO VELHO", "uf": "RO", "produto": "etanol", "revenda": "Auto Posto Pai Ii", "bairro": "Eldorado", "bandeira": "Branca", "preco": 4.89}, {"cidade": "PORTO VELHO", "uf": "RO", "produto": "gasolina", "revenda": "Neyjhon Comércio De Derivados De Petróleo Ltda. - Me.", "bairro": "Flodoaldo Pontes Pinto", "bandeira": "Branca", "preco": 6.99}, {"cidade": "PORTO VELHO", "uf": "RO", "produto": "gasolina", "revenda": "Auto Posto Pai Ii", "bairro": "Eldorado", "bandeira": "Branca", "preco": 7.36}, {"cidade": "PORTO VELHO", "uf": "RO", "produto": "gasolina", "revenda": "Irmaos Russi Ltda", "bairro": "Roque", "bandeira": "Vibra", "preco": 7.39}, {"cidade": "RECIFE", "uf": "PE", "produto": "diesel_s10", "revenda": "Posto Lira", "bairro": "Afogados", "bandeira": "Branca", "preco": 6.39}, {"cidade": "RECIFE", "uf": "PE", "produto": "diesel_s10", "revenda": "247 Comercio Ltda", "bairro": "Afogados", "bandeira": "Tdc Distribuidora", "preco": 6.49}, {"cidade": "RECIFE", "uf": "PE", "produto": "diesel_s10", "revenda": "S B Comercio De Petroleo Ltda", "bairro": "Apipucos", "bandeira": "Vibra", "preco": 6.59}, {"cidade": "RECIFE", "uf": "PE", "produto": "etanol", "revenda": "Posto Lira", "bairro": "Afogados", "bandeira": "Branca", "preco": 4.39}, {"cidade": "RECIFE", "uf": "PE", "produto": "etanol", "revenda": "Posto Tancredo Neves", "bairro": "Afogados", "bandeira": "Vibra", "preco": 4.45}, {"cidade": "RECIFE", "uf": "PE", "produto": "etanol", "revenda": "Therezinha Moura De Andrade Com De Comb.", "bairro": "Cordeiro", "bandeira": "Dislub", "preco": 4.59}, {"cidade": "RECIFE", "uf": "PE", "produto": "gasolina", "revenda": "Posto Lira", "bairro": "Afogados", "bandeira": "Branca", "preco": 6.55}, {"cidade": "RECIFE", "uf": "PE", "produto": "gasolina", "revenda": "247 Comercio Ltda", "bairro": "Afogados", "bandeira": "Tdc Distribuidora", "preco": 6.55}, {"cidade": "RECIFE", "uf": "PE", "produto": "gasolina", "revenda": "Posto Tancredo Neves", "bairro": "Afogados", "bandeira": "Vibra", "preco": 6.57}, {"cidade": "RIO BRANCO", "uf": "AC", "produto": "diesel", "revenda": "Dantas & Dantas Ltda", "bairro": "Ivete Vargas", "bandeira": "Branca", "preco": 7.54}, {"cidade": "RIO BRANCO", "uf": "AC", "produto": "diesel", "revenda": "Auto Posto Santo Antonio Ltda", "bairro": "Est Experimental", "bandeira": "Vibra", "preco": 7.59}, {"cidade": "RIO BRANCO", "uf": "AC", "produto": "diesel", "revenda": "Joafra - Auto Posto Ltda", "bairro": "Conjunto Rui Lino", "bandeira": "Ipiranga", "preco": 7.69}, {"cidade": "RIO BRANCO", "uf": "AC", "produto": "diesel_s10", "revenda": "Dantas & Dantas Ltda", "bairro": "Ivete Vargas", "bandeira": "Branca", "preco": 7.79}, {"cidade": "RIO BRANCO", "uf": "AC", "produto": "diesel_s10", "revenda": "Codepe", "bairro": "Portal Da Amazonia", "bandeira": "Vibra", "preco": 7.99}, {"cidade": "RIO BRANCO", "uf": "AC", "produto": "diesel_s10", "revenda": "Auto Posto Castanheira", "bairro": "Floresta Sul", "bandeira": "Equador", "preco": 7.99}, {"cidade": "RIO BRANCO", "uf": "AC", "produto": "etanol", "revenda": "Dantas & Dantas Ltda", "bairro": "Ivete Vargas", "bandeira": "Branca", "preco": 4.58}, {"cidade": "RIO BRANCO", "uf": "AC", "produto": "etanol", "revenda": "Auto Posto Ale V", "bairro": "7 Bec", "bandeira": "Vibra", "preco": 4.74}, {"cidade": "RIO BRANCO", "uf": "AC", "produto": "etanol", "revenda": "Auto Posto Gurgel Comercio E Derivados De Petroleo Ltda", "bairro": "Bosque", "bandeira": "Vibra", "preco": 4.75}, {"cidade": "RIO BRANCO", "uf": "AC", "produto": "gasolina", "revenda": "Auto Posto Acauan", "bairro": "Vila Acre", "bandeira": "Vibra", "preco": 6.99}, {"cidade": "RIO BRANCO", "uf": "AC", "produto": "gasolina", "revenda": "Auto Posto Distrito Ltda.", "bairro": "Distrito Industrial", "bandeira": "Vibra", "preco": 6.99}, {"cidade": "RIO BRANCO", "uf": "AC", "produto": "gasolina", "revenda": "Dantas & Dantas Ltda", "bairro": "Ivete Vargas", "bandeira": "Branca", "preco": 6.99}, {"cidade": "RIO DE JANEIRO", "uf": "RJ", "produto": "diesel", "revenda": "Aconchego", "bairro": "Senador Camara", "bandeira": "Ipiranga", "preco": 6.79}, {"cidade": "RIO DE JANEIRO", "uf": "RJ", "produto": "diesel", "revenda": "Fleming - Centro De Comercio E Servico Ltda", "bairro": "Barra Da Tijuca", "bandeira": "Branca", "preco": 6.87}, {"cidade": "RIO DE JANEIRO", "uf": "RJ", "produto": "diesel", "revenda": "Piraquara Auto Posto Ltda", "bairro": "Realengo", "bandeira": "Raizen", "preco": 6.89}, {"cidade": "RIO DE JANEIRO", "uf": "RJ", "produto": "diesel_s10", "revenda": "Posto Portal Da Serra", "bairro": "Jacarepagua", "bandeira": "Branca", "preco": 6.69}, {"cidade": "RIO DE JANEIRO", "uf": "RJ", "produto": "diesel_s10", "revenda": "Posto De Gasolina Estrada Dos Bandeirantes De Vargem Pequena Ltda", "bairro": "Vargem Pequena", "bandeira": "Raizen", "preco": 6.79}, {"cidade": "RIO DE JANEIRO", "uf": "RJ", "produto": "diesel_s10", "revenda": "Ml De Sao Cristovao", "bairro": "Sao Cristovao", "bandeira": "Branca", "preco": 6.79}, {"cidade": "RIO DE JANEIRO", "uf": "RJ", "produto": "etanol", "revenda": "Portal Da Praia Auto Posto Ltda", "bairro": "Barra Da Tijuca", "bandeira": "Vibra", "preco": 4.09}, {"cidade": "RIO DE JANEIRO", "uf": "RJ", "produto": "etanol", "revenda": "Centro De Abastecimento Chessed Ltda", "bairro": "Engenho De Dentro", "bandeira": "Ale", "preco": 4.44}, {"cidade": "RIO DE JANEIRO", "uf": "RJ", "produto": "etanol", "revenda": "Gnvia Rio Posto De Serviços Ltda.", "bairro": "Rocha Miranda", "bandeira": "Branca", "preco": 4.52}, {"cidade": "RIO DE JANEIRO", "uf": "RJ", "produto": "gasolina", "revenda": "Centro De Abastecimento Chessed Ltda", "bairro": "Engenho De Dentro", "bandeira": "Ale", "preco": 6.08}, {"cidade": "RIO DE JANEIRO", "uf": "RJ", "produto": "gasolina", "revenda": "Posto De Gasolina Gasoal Ltda", "bairro": "Engenho Novo", "bandeira": "Branca", "preco": 6.19}, {"cidade": "RIO DE JANEIRO", "uf": "RJ", "produto": "gasolina", "revenda": "Posto E Servios Dimanches Ltda", "bairro": "Jacarepagua", "bandeira": "Branca", "preco": 6.19}, {"cidade": "SALVADOR", "uf": "BA", "produto": "diesel_s10", "revenda": "Posto Budião", "bairro": "Costa Azul", "bandeira": "Raizen", "preco": 6.53}, {"cidade": "SALVADOR", "uf": "BA", "produto": "diesel_s10", "revenda": "Posto Transicao Ltda", "bairro": "Retiro", "bandeira": "Branca", "preco": 6.63}, {"cidade": "SALVADOR", "uf": "BA", "produto": "diesel_s10", "revenda": "J A Sobral & Cia Ltda", "bairro": "Brotas", "bandeira": "Vibra", "preco": 6.65}, {"cidade": "SALVADOR", "uf": "BA", "produto": "etanol", "revenda": "Posto Budião", "bairro": "Costa Azul", "bandeira": "Raizen", "preco": 4.21}, {"cidade": "SALVADOR", "uf": "BA", "produto": "etanol", "revenda": "J A Sobral & Cia Ltda", "bairro": "Brotas", "bandeira": "Vibra", "preco": 4.7}, {"cidade": "SALVADOR", "uf": "BA", "produto": "etanol", "revenda": "Posto Casagrande", "bairro": "Brotas", "bandeira": "Branca", "preco": 4.7}, {"cidade": "SALVADOR", "uf": "BA", "produto": "gasolina", "revenda": "Posto Budião", "bairro": "Costa Azul", "bandeira": "Raizen", "preco": 5.99}, {"cidade": "SALVADOR", "uf": "BA", "produto": "gasolina", "revenda": "Hiper Posto Caminho Das Arvores Ltda", "bairro": "Caminho Das Arvores", "bandeira": "Raizen", "preco": 5.99}, {"cidade": "SALVADOR", "uf": "BA", "produto": "gasolina", "revenda": "J A Sobral & Cia Ltda", "bairro": "Brotas", "bandeira": "Vibra", "preco": 6.11}, {"cidade": "SAO LUIS", "uf": "MA", "produto": "diesel", "revenda": "S M F De Sousa Gomes", "bairro": "Pedrinhas", "bandeira": "Branca", "preco": 6.26}, {"cidade": "SAO LUIS", "uf": "MA", "produto": "diesel", "revenda": "Posto Sao Joao", "bairro": "Anil", "bandeira": "Branca", "preco": 6.38}, {"cidade": "SAO LUIS", "uf": "MA", "produto": "diesel", "revenda": "Posto Magnolia", "bairro": "Pedrinhas", "bandeira": "Branca", "preco": 6.54}, {"cidade": "SAO LUIS", "uf": "MA", "produto": "diesel_s10", "revenda": "S M F De Sousa Gomes", "bairro": "Pedrinhas", "bandeira": "Branca", "preco": 6.29}, {"cidade": "SAO LUIS", "uf": "MA", "produto": "diesel_s10", "revenda": "Posto Sao Joao", "bairro": "Anil", "bandeira": "Branca", "preco": 6.38}, {"cidade": "SAO LUIS", "uf": "MA", "produto": "diesel_s10", "revenda": "Posto Magnolia", "bairro": "Pedrinhas", "bandeira": "Branca", "preco": 6.59}, {"cidade": "SAO LUIS", "uf": "MA", "produto": "etanol", "revenda": "Garcia Comercio De Petroleo Ltda", "bairro": "Forquilha", "bandeira": "Branca", "preco": 4.55}, {"cidade": "SAO LUIS", "uf": "MA", "produto": "etanol", "revenda": "Posto Sao Joao", "bairro": "Anil", "bandeira": "Branca", "preco": 4.58}, {"cidade": "SAO LUIS", "uf": "MA", "produto": "etanol", "revenda": "Auto Posto Jr Ii", "bairro": "Cohapam", "bandeira": "Branca", "preco": 4.6}, {"cidade": "SAO LUIS", "uf": "MA", "produto": "gasolina", "revenda": "S M F De Sousa Gomes", "bairro": "Pedrinhas", "bandeira": "Branca", "preco": 5.59}, {"cidade": "SAO LUIS", "uf": "MA", "produto": "gasolina", "revenda": "Posto Sao Joao", "bairro": "Anil", "bandeira": "Branca", "preco": 5.74}, {"cidade": "SAO LUIS", "uf": "MA", "produto": "gasolina", "revenda": "Posto Itapiracó", "bairro": "Cohatrac Iv", "bandeira": "Branca", "preco": 5.87}, {"cidade": "SAO PAULO", "uf": "SP", "produto": "diesel", "revenda": "Posto De Servicos Anhanguera Ltda", "bairro": "Parque Sao Domingos", "bandeira": "Branca", "preco": 6.19}, {"cidade": "SAO PAULO", "uf": "SP", "produto": "diesel", "revenda": "Centro Automotivo Iris Ltda", "bairro": "Vila Anastacio", "bandeira": "Branca", "preco": 6.27}, {"cidade": "SAO PAULO", "uf": "SP", "produto": "diesel", "revenda": "Auto Posto Iberico Ltda", "bairro": "Vila Aricanduva", "bandeira": "Raizen", "preco": 6.43}, {"cidade": "SAO PAULO", "uf": "SP", "produto": "diesel_s10", "revenda": "Maranello - Comercio Varejista De Combustiveis Ltda", "bairro": "Vila Nilo", "bandeira": "Branca", "preco": 6.29}, {"cidade": "SAO PAULO", "uf": "SP", "produto": "diesel_s10", "revenda": "Auto Posto De Servicos Petro Master Ltda", "bairro": "Catumbi", "bandeira": "Branca", "preco": 6.29}, {"cidade": "SAO PAULO", "uf": "SP", "produto": "diesel_s10", "revenda": "Auto Posto Gigante Tancredo Ltda", "bairro": "Vila Nancy", "bandeira": "Branca", "preco": 6.29}, {"cidade": "SAO PAULO", "uf": "SP", "produto": "etanol", "revenda": "Auto Posto Jardim Cambara Ltda", "bairro": "Jardim Cambara", "bandeira": "Branca", "preco": 3.74}, {"cidade": "SAO PAULO", "uf": "SP", "produto": "etanol", "revenda": "Wgas Rb", "bairro": "Cidade Dutra", "bandeira": "Branca", "preco": 3.78}, {"cidade": "SAO PAULO", "uf": "SP", "produto": "etanol", "revenda": "Centro Automotivo Cantareira", "bairro": "Brasilandia", "bandeira": "Branca", "preco": 3.79}, {"cidade": "SAO PAULO", "uf": "SP", "produto": "gasolina", "revenda": "Centro Automotivo Cantareira", "bairro": "Brasilandia", "bandeira": "Branca", "preco": 5.49}, {"cidade": "SAO PAULO", "uf": "SP", "produto": "gasolina", "revenda": "Auto Posto Jardim Cambara Ltda", "bairro": "Jardim Cambara", "bandeira": "Branca", "preco": 5.59}, {"cidade": "SAO PAULO", "uf": "SP", "produto": "gasolina", "revenda": "Auto Posto De Servicos Petro Master Ltda", "bairro": "Catumbi", "bandeira": "Branca", "preco": 5.59}, {"cidade": "TERESINA", "uf": "PI", "produto": "diesel", "revenda": "Cacique Petroleo Ltda", "bairro": "Fatima", "bandeira": "Vibra", "preco": 6.99}, {"cidade": "TERESINA", "uf": "PI", "produto": "diesel", "revenda": "Posto Mirante", "bairro": "Morros", "bandeira": "Ipiranga", "preco": 7.29}, {"cidade": "TERESINA", "uf": "PI", "produto": "diesel_s10", "revenda": "Posto Flex Combustiveis Ltda", "bairro": "Morros", "bandeira": "Branca", "preco": 7.09}, {"cidade": "TERESINA", "uf": "PI", "produto": "diesel_s10", "revenda": "Planalto Petroleo Uniao Ltda", "bairro": "Memorare", "bandeira": "Ipiranga", "preco": 7.19}, {"cidade": "TERESINA", "uf": "PI", "produto": "diesel_s10", "revenda": "Iguatemi Distribuidora Ltda", "bairro": "Fatima", "bandeira": "Branca", "preco": 7.29}, {"cidade": "TERESINA", "uf": "PI", "produto": "etanol", "revenda": "Posto Nossa Senhora De Fatima 2", "bairro": "Centro", "bandeira": "Branca", "preco": 4.38}, {"cidade": "TERESINA", "uf": "PI", "produto": "etanol", "revenda": "Posto Mercury Sao Cristovao", "bairro": "São Cristóvão", "bandeira": "Sabbá", "preco": 4.39}, {"cidade": "TERESINA", "uf": "PI", "produto": "etanol", "revenda": "Posto Flex Combustiveis Ltda", "bairro": "Morros", "bandeira": "Branca", "preco": 4.39}, {"cidade": "TERESINA", "uf": "PI", "produto": "gasolina", "revenda": "Posto Nossa Senhora De Fatima 2", "bairro": "Centro", "bandeira": "Branca", "preco": 6.37}, {"cidade": "TERESINA", "uf": "PI", "produto": "gasolina", "revenda": "Posto São Raimundo", "bairro": "Sao Cristovao", "bandeira": "Branca", "preco": 6.39}, {"cidade": "TERESINA", "uf": "PI", "produto": "gasolina", "revenda": "Posto Mercury Sao Cristovao", "bairro": "São Cristóvão", "bandeira": "Sabbá", "preco": 6.39}, {"cidade": "VITORIA", "uf": "ES", "produto": "diesel_s10", "revenda": "Posto Modelo", "bairro": "Horto", "bandeira": "Branca", "preco": 6.75}, {"cidade": "VITORIA", "uf": "ES", "produto": "diesel_s10", "revenda": "Posto Atlântico", "bairro": "Jardim Camburi", "bandeira": "Raizen", "preco": 6.99}, {"cidade": "VITORIA", "uf": "ES", "produto": "etanol", "revenda": "Renova Comercio Combustivel E Servicos Ltda", "bairro": "Santa Lucia", "bandeira": "Branca", "preco": 4.49}, {"cidade": "VITORIA", "uf": "ES", "produto": "etanol", "revenda": "Posto Modelo", "bairro": "Horto", "bandeira": "Branca", "preco": 4.59}, {"cidade": "VITORIA", "uf": "ES", "produto": "etanol", "revenda": "Auto Serviço Ideal", "bairro": "Gurigica", "bandeira": "Ipiranga", "preco": 4.89}, {"cidade": "VITORIA", "uf": "ES", "produto": "gasolina", "revenda": "Posto Modelo", "bairro": "Horto", "bandeira": "Branca", "preco": 6.19}, {"cidade": "VITORIA", "uf": "ES", "produto": "gasolina", "revenda": "Auto Serviço Ideal", "bairro": "Gurigica", "bandeira": "Ipiranga", "preco": 6.19}, {"cidade": "VITORIA", "uf": "ES", "produto": "gasolina", "revenda": "Posto Parada Vitoria Ltda", "bairro": "Consolacao", "bandeira": "Vibra", "preco": 6.19}];
const BASE_PRECO_VERSAO = "anp-2026-12-13_19";
const DICAS = [
  ["O limite é do seu veículo","A regra dos 70% é só uma referência. O limite real é o consumo com etanol dividido pelo consumo com gasolina do seu modelo, e é isso que o sistema usa."],
  ["Calibre os pneus","Pneus abaixo da pressão recomendada aumentam a resistência ao rolamento e o consumo. Confira a pressão a cada 15 dias."],
  ["Dirija com suavidade","Acelerações e frenagens bruscas elevam o consumo. Antecipar o trânsito e manter velocidade constante costuma economizar combustível."],
  ["Compare os postos","A diferença de preço entre postos da mesma cidade pode ser grande. Veja os mais baratos do seu município na tela Preços antes de abastecer."],
  ["Manutenção em dia","Filtros, velas e injeção em bom estado ajudam o motor a render o que o fabricante prevê. Siga o plano de revisões do manual."]
];
const CFG = { TEMP_REF:20, PERDA_POR_GRAU:0.003, PERDA_MAXIMA:0.30 };
const ROT = { gasolina:"Gasolina", etanol:"Etanol", diesel:"Diesel comum", diesel_s10:"Diesel S10" };

/* Catálogo de modelos flex de referência (valores cidade/estrada km/L, ponderados 55/45 ao carregar).
   Valores aproximados de referência: confira o consumo real no manual ou no PBE do Inmetro. */
const MODELOS_BRUTO = [
  {marca:"Chevrolet", modelo:"Onix 1.0 turbo", ano:2024, gc:13.9, ge:17.4, ec:9.7, ee:12.1},
  {marca:"Chevrolet", modelo:"Onix Plus 1.0 turbo", ano:2024, gc:14.3, ge:17.6, ec:10.0, ee:12.4},
  {marca:"Chevrolet", modelo:"Tracker 1.2 turbo", ano:2024, gc:11.8, ge:14.1, ec:8.2, ee:9.8},
  {marca:"Chevrolet", modelo:"Montana 1.2 turbo", ano:2024, gc:11.8, ge:14.2, ec:8.2, ee:9.9},
  {marca:"Volkswagen", modelo:"Polo Track 1.0", ano:2024, gc:13.5, ge:15.2, ec:9.5, ee:10.6},
  {marca:"Volkswagen", modelo:"Gol 1.0", ano:2022, gc:12.4, ge:14.0, ec:8.8, ee:9.7},
  {marca:"Volkswagen", modelo:"T-Cross 200TSI", ano:2024, gc:11.5, ge:13.5, ec:8.0, ee:9.5},
  {marca:"Volkswagen", modelo:"Nivus 200TSI", ano:2024, gc:12.0, ge:14.0, ec:8.4, ee:9.8},
  {marca:"Volkswagen", modelo:"Saveiro 1.6", ano:2023, gc:11.8, ge:13.5, ec:8.2, ee:9.4},
  {marca:"Fiat", modelo:"Mobi 1.0", ano:2024, gc:13.8, ge:15.7, ec:9.7, ee:11.0},
  {marca:"Fiat", modelo:"Argo 1.0", ano:2024, gc:13.4, ge:15.3, ec:9.4, ee:10.6},
  {marca:"Fiat", modelo:"Strada 1.3", ano:2024, gc:11.6, ge:13.4, ec:8.1, ee:9.2},
  {marca:"Fiat", modelo:"Toro 1.3 turbo", ano:2024, gc:10.5, ge:12.3, ec:7.3, ee:8.6},
  {marca:"Hyundai", modelo:"HB20 1.0", ano:2024, gc:13.2, ge:15.5, ec:9.3, ee:10.8},
  {marca:"Hyundai", modelo:"HB20S 1.0", ano:2024, gc:13.4, ge:15.8, ec:9.4, ee:11.0},
  {marca:"Hyundai", modelo:"Creta 1.0 turbo", ano:2024, gc:11.2, ge:13.0, ec:7.8, ee:9.0},
  {marca:"Toyota", modelo:"Etios 1.5", ano:2021, gc:12.6, ge:14.5, ec:8.8, ee:10.1},
  {marca:"Toyota", modelo:"Corolla 2.0", ano:2024, gc:11.8, ge:14.0, ec:8.2, ee:9.7},
  {marca:"Honda", modelo:"City 1.5", ano:2024, gc:12.9, ge:15.6, ec:9.0, ee:10.8},
  {marca:"Honda", modelo:"HR-V 1.5 turbo", ano:2024, gc:11.2, ge:12.5, ec:7.8, ee:8.7},
  {marca:"Ford", modelo:"Ka 1.0", ano:2021, gc:12.6, ge:14.4, ec:8.8, ee:10.0},
  {marca:"Renault", modelo:"Kwid 1.0", ano:2024, gc:14.9, ge:16.0, ec:10.4, ee:11.2},
  {marca:"Renault", modelo:"Sandero 1.0", ano:2022, gc:11.6, ge:13.5, ec:8.1, ee:9.4},
  {marca:"Nissan", modelo:"March 1.6", ano:2021, gc:12.3, ge:14.0, ec:8.6, ee:9.8},
  {marca:"Jeep", modelo:"Renegade 1.3 turbo", ano:2024, gc:10.8, ge:12.0, ec:7.5, ee:8.4},
  {marca:"Chevrolet", modelo:"Spin 1.8", ano:2023, gc:11.1, ge:13.7, ec:7.8, ee:9.5},
  {marca:"Volkswagen", modelo:"Virtus 170TSI", ano:2024, gc:12.0, ge:14.7, ec:8.4, ee:10.3},
  {marca:"Fiat", modelo:"Uno 1.0", ano:2021, gc:13.7, ge:15.5, ec:9.6, ee:10.8},
  {marca:"Fiat", modelo:"Pulse 1.3", ano:2024, gc:11.5, ge:13.8, ec:8.0, ee:9.6},
  {marca:"Fiat", modelo:"Fastback 1.3 turbo", ano:2024, gc:10.8, ge:13.0, ec:7.5, ee:9.0},
  {marca:"Toyota", modelo:"Yaris 1.5", ano:2023, gc:12.5, ge:14.6, ec:8.7, ee:10.2},
  {marca:"Toyota", modelo:"Corolla Cross 2.0", ano:2024, gc:11.5, ge:13.7, ec:8.0, ee:9.6},
  {marca:"Honda", modelo:"WR-V 1.5", ano:2022, gc:11.7, ge:14.0, ec:8.2, ee:9.8},
  {marca:"Honda", modelo:"Civic 2.0 flex", ano:2021, gc:11.0, ge:13.2, ec:7.7, ee:9.2},
  {marca:"Ford", modelo:"EcoSport 1.5", ano:2021, gc:11.0, ge:13.2, ec:7.7, ee:9.2},
  {marca:"Renault", modelo:"Duster 1.6", ano:2023, gc:11.2, ge:13.8, ec:7.8, ee:9.6},
  {marca:"Renault", modelo:"Captur 1.6", ano:2022, gc:11.0, ge:13.5, ec:7.7, ee:9.4},
  {marca:"Renault", modelo:"Oroch 1.6", ano:2023, gc:10.8, ge:13.0, ec:7.5, ee:9.0},
  {marca:"Nissan", modelo:"Kicks 1.6", ano:2024, gc:12.0, ge:14.2, ec:8.4, ee:9.9},
  {marca:"Nissan", modelo:"Versa 1.6", ano:2024, gc:12.8, ge:15.0, ec:8.9, ee:10.5},
  {marca:"Peugeot", modelo:"208 1.6", ano:2023, gc:11.8, ge:14.3, ec:8.2, ee:10.0},
  {marca:"Peugeot", modelo:"2008 1.6", ano:2022, gc:11.0, ge:13.3, ec:7.7, ee:9.3},
  {marca:"Citroën", modelo:"C3 1.0", ano:2024, gc:13.2, ge:15.0, ec:9.2, ee:10.5},
  {marca:"Citroën", modelo:"C4 Cactus 1.6", ano:2023, gc:11.4, ge:13.8, ec:8.0, ee:9.6}
];
const MODELOS = [];
for (const m of MODELOS_BRUTO){
  const gasolina = Math.round((m.gc*0.55 + m.ge*0.45)*10)/10;
  const etanol = Math.round((m.ec*0.55 + m.ee*0.45)*10)/10;
  for (let ano = m.ano; ano >= Math.max(2015, m.ano-3); ano--){
    const rotulo = `${m.marca} ${m.modelo} (${ano})`;
    MODELOS.push({...m, ano, gasolina, etanol, rotulo, chave: rotulo});
  }
}
const chavesModelos = new Set(MODELOS.map(m=>m.chave));
if (Array.isArray(window.CATALOGO_ESTENDIDO)){
  for (const m of window.CATALOGO_ESTENDIDO){
    const gasolina = (m.gc>0 && m.ge>0) ? Math.round((m.gc*0.55 + m.ge*0.45)*10)/10 : (m.gc || m.ge || 0);
    const etanol = (m.ec>0 && m.ee>0) ? Math.round((m.ec*0.55 + m.ee*0.45)*10)/10 : null;
    for (let ano = m.ano; ano >= Math.max(2015, m.ano-3); ano--){
      const rotulo = `${m.marca} ${m.modelo} (${ano})`;
      if (chavesModelos.has(rotulo)) continue;
      chavesModelos.add(rotulo);
      MODELOS.push({...m, ano, gasolina, etanol, rotulo, chave: rotulo});
    }
  }
}
MODELOS.sort((a,b)=> (a.marca+a.modelo).localeCompare(b.marca+b.modelo) || b.ano-a.ano);
function modeloPorChave(chave){ return MODELOS.find(m=>m.chave===chave) || null; }
function obterModeloCascade(prefixo){
  const marca = document.querySelector(`#${prefixo}-marca`)?.value || "";
  const modelo = document.querySelector(`#${prefixo}-modelo-sel`)?.value || "";
  const ano = document.querySelector(`#${prefixo}-ano`)?.value || "";
  if (!marca || !modelo || !ano) return null;
  return MODELOS.find(m=>m.marca===marca && m.modelo===modelo && String(m.ano)===String(ano)) || null;
}
function atualizarCascade(prefixo){
  const selMarca = document.querySelector(`#${prefixo}-marca`), selModelo = document.querySelector(`#${prefixo}-modelo-sel`), selAno = document.querySelector(`#${prefixo}-ano`);
  if (!selMarca || !selModelo || !selAno) return;
  const marcaAtual = selMarca.value, modeloAtual = selModelo.value, anoAtual = selAno.value;
  const marcas = [...new Set(MODELOS.map(m=>m.marca))].sort();
  selMarca.innerHTML = `<option value="">Selecione a marca…</option>` + marcas.map(m=>`<option value="${escapeHtml(m)}">${escapeHtml(m)}</option>`).join("");
  if (marcas.includes(marcaAtual)) selMarca.value = marcaAtual;
  const modelos = selMarca.value ? [...new Set(MODELOS.filter(m=>m.marca===selMarca.value).map(m=>m.modelo))].sort() : [];
  selModelo.innerHTML = `<option value="">${selMarca.value?"Selecione o modelo…":"Primeiro a marca"}</option>` + modelos.map(m=>`<option value="${escapeHtml(m)}">${escapeHtml(m)}</option>`).join("");
  if (modelos.includes(modeloAtual)) selModelo.value = modeloAtual;
  const anos = (selMarca.value && selModelo.value) ? [...new Set(MODELOS.filter(m=>m.marca===selMarca.value && m.modelo===selModelo.value).map(m=>m.ano))].sort((a,b)=>b-a) : [];
  selAno.innerHTML = `<option value="">${selModelo.value?"Selecione o ano…":"Primeiro o modelo"}</option>` + anos.map(a=>`<option value="${a}">${a}</option>`).join("");
  if (anos.map(String).includes(String(anoAtual))) selAno.value = String(anoAtual);
  selModelo.disabled = !selMarca.value;
  selAno.disabled = !selModelo.value;
}
function montarCascade(prefixo, aoMudar){
  atualizarCascade(prefixo);
  for (const sufixo of ["marca","modelo-sel","ano"]){
    const el = document.querySelector(`#${prefixo}-${sufixo}`);
    if (el && !el.dataset.cascadeLigado){
      el.dataset.cascadeLigado = "1";
      el.addEventListener("change", ()=>{ atualizarCascade(prefixo); if (aoMudar) aoMudar(); });
    }
  }
}
function definirCascade(prefixo, chave){
  const m = modeloPorChave(chave); if (!m) return;
  const selMarca = document.querySelector(`#${prefixo}-marca`);
  if (selMarca) selMarca.value = m.marca;
  atualizarCascade(prefixo);
  const selModelo = document.querySelector(`#${prefixo}-modelo-sel`);
  if (selModelo) selModelo.value = m.modelo;
  atualizarCascade(prefixo);
  const selAno = document.querySelector(`#${prefixo}-ano`);
  if (selAno) selAno.value = String(m.ano);
}

/* Coordenadas aproximadas das cidades da base (para buscar o clima no Open-Meteo) */
const COORDS_CIDADE = {
  "MANAUS|AM":[-3.1190,-60.0217], "BELEM|PA":[-1.4558,-48.5044], "FORTALEZA|CE":[-3.7172,-38.5434],
  "RECIFE|PE":[-8.0543,-34.8813], "SALVADOR|BA":[-12.9714,-38.5014], "BRASILIA|DF":[-15.7942,-47.8822],
  "GOIANIA|GO":[-16.6869,-49.2648], "BELO HORIZONTE|MG":[-19.9167,-43.9345], "RIO DE JANEIRO|RJ":[-22.9068,-43.1729],
  "SAO PAULO|SP":[-23.5505,-46.6333], "CURITIBA|PR":[-25.4284,-49.2733], "PORTO ALEGRE|RS":[-30.0346,-51.2177]
};

/* ============ IndexedDB ============ */
let DB_NAME = "combustivel-mais", DB_VER = 2;
let dbPromise = null;
function openDB(){
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((res, rej) => {
    const req = indexedDB.open(DB_NAME, DB_VER);
    req.onupgradeneeded = () => {
      const d = req.result;
      if (!d.objectStoreNames.contains("perfil")) d.createObjectStore("perfil", {keyPath:"id"});
      if (!d.objectStoreNames.contains("veiculos")) d.createObjectStore("veiculos", {keyPath:"id", autoIncrement:true});
      if (!d.objectStoreNames.contains("consultas")) d.createObjectStore("consultas", {keyPath:"id", autoIncrement:true});
      if (!d.objectStoreNames.contains("precos")) d.createObjectStore("precos", {keyPath:"chave"});
      if (!d.objectStoreNames.contains("postos")) d.createObjectStore("postos", {keyPath:"chave"});
      if (!d.objectStoreNames.contains("clima")) d.createObjectStore("clima", {keyPath:"chave"});
    };
    req.onsuccess = () => res(req.result);
    req.onerror = () => rej(req.error);
  });
  return dbPromise;
}
const KEYPATH = {perfil:"id", veiculos:"id", consultas:"id", precos:"chave", postos:"chave", clima:"chave"};
const AUTOINC = new Set(["veiculos","consultas"]);
const MEM = {}; let usarMemoria = false, memSeq = 1;
const memStore = s => MEM[s] || (MEM[s] = new Map());
function memPut(store, val){
  if (AUTOINC.has(store)){ if (val.id == null) val.id = memSeq++; else if (typeof val.id === "number" && val.id >= memSeq) memSeq = val.id + 1; }
  memStore(store).set(val[KEYPATH[store]], structuredClone(val));
  return val;
}
async function dbAll(store){
  if (usarMemoria) return [...memStore(store).values()].map(v=>structuredClone(v));
  const d = await openDB(); return new Promise((res,rej)=>{ const r=d.transaction(store).objectStore(store).getAll(); r.onsuccess=()=>res(r.result||[]); r.onerror=()=>rej(r.error); });
}
async function dbGet(store,id){
  if (usarMemoria){ const v = memStore(store).get(id); return v ? structuredClone(v) : null; }
  const d = await openDB(); return new Promise((res,rej)=>{ const r=d.transaction(store).objectStore(store).get(id); r.onsuccess=()=>res(r.result||null); r.onerror=()=>rej(r.error); });
}
async function dbPut(store,val){
  if (usarMemoria) return structuredClone(memPut(store, {...val}));
  const d = await openDB(); return new Promise((res,rej)=>{ const t=d.transaction(store,"readwrite"); const r=t.objectStore(store).put(val); r.onsuccess=()=>res(val); r.onerror=()=>rej(r.error); });
}
async function dbDel(store,id){
  if (usarMemoria){ memStore(store).delete(id); return true; }
  const d = await openDB(); return new Promise((res,rej)=>{ const t=d.transaction(store,"readwrite"); const r=t.objectStore(store).delete(id); r.onsuccess=()=>res(true); r.onerror=()=>rej(r.error); });
}
async function dbClear(store){
  if (usarMemoria){ memStore(store).clear(); return true; }
  const d = await openDB(); return new Promise((res,rej)=>{ const t=d.transaction(store,"readwrite"); const r=t.objectStore(store).clear(); r.onsuccess=()=>res(true); r.onerror=()=>rej(r.error); });
}
async function dbAdd(store,val){
  if (usarMemoria){ const v = memPut(store, {...val}); return v.id; }
  const d = await openDB(); return new Promise((res,rej)=>{ const t=d.transaction(store,"readwrite"); const r=t.objectStore(store).add(val); r.onsuccess=()=>res(r.result); r.onerror=()=>rej(r.error); });
}
async function dbPutMany(store, itens){
  if (usarMemoria){ for (const item of itens) memPut(store, {...item}); return true; }
  const d = await openDB();
  return new Promise((res, rej) => {
    const t = d.transaction(store, "readwrite");
    const st = t.objectStore(store);
    for (const item of itens) st.put(item);
    t.oncomplete = () => res(true); t.onerror = () => rej(t.error);
  });
}
async function seedIfEmpty(){
  const [perfil, veiculos, precos] = await Promise.all([dbGet("perfil","eu"), dbAll("veiculos"), dbAll("precos")]);
  let perfilAtual = perfil;
  if (!perfilAtual){
    perfilAtual = {id:"eu", nome:contaAtual?.nome||"", cidade:"", uf:"", kmMes:1000, criadoEm:new Date().toISOString(), basePrecoVersao:BASE_PRECO_VERSAO};
    await dbPut("perfil", perfilAtual);
  }
  const baseAtualizada = perfilAtual.basePrecoVersao === BASE_PRECO_VERSAO && precos.length;
  if (!baseAtualizada){
    await dbClear("precos"); await dbClear("postos");
    await dbPutMany("precos", PRECOS_SEED.map(p => ({...p, chave:`${p.cidade}|${p.uf}|${p.produto}`})));
    await dbPutMany("postos", POSTOS_SEED.map(p => ({...p, chave:`${p.cidade}|${p.uf}|${p.produto}|${p.revenda}|${p.preco}`})));
    if (perfilAtual.basePrecoVersao !== BASE_PRECO_VERSAO){
      perfilAtual = {...perfilAtual, basePrecoVersao:BASE_PRECO_VERSAO};
      await dbPut("perfil", perfilAtual);
    }
  }
}

/* ============ Estado e utilidades ============ */
let perfil = {nome:"", cidade:"", uf:"", kmMes:1000};
let veiculos = [], consultas = [], precosDB = [], postosDB = [];
let ultimoResultadoId = null;
let produtoPrecos = "etanol";

const $ = s => document.querySelector(s);
const titleCase = s => s ? s.toLowerCase().replace(/(^|\s)\S/g, c => c.toUpperCase()) : s;
const NOMES_CIDADE = {"SAO PAULO":"São Paulo","BELEM":"Belém","BRASILIA":"Brasília","GOIANIA":"Goiânia"};
function cidadeNome(c){ return NOMES_CIDADE[c] || titleCase(c); }
const brl = v => (v==null || isNaN(v)) ? "-" : v.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const num = (v,c=2) => (v==null || isNaN(v)) ? "-" : Number(v).toLocaleString("pt-BR",{minimumFractionDigits:c,maximumFractionDigits:c});
const pct = v => (v==null || isNaN(v)) ? "-" : num(v,1) + "%";
const dataBr = iso => { try{ return new Date(iso).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"}); }catch{ return iso||""; } };
function parseNum(v){ if (v==null) return NaN; const s=String(v).trim(); if (s.includes(",")) return parseFloat(s.replace(/\./g,"").replace(",",".")); return parseFloat(s); }
function fmtInput(v){ return (v==null||v==="")?"":String(v).replace(".",","); }
function erro(msg){ const e=$("#erro-global"); if(!msg){e.style.display="none";return;} e.textContent=msg; e.style.display="block"; e.scrollIntoView({behavior:"smooth",block:"start"}); }
function escapeHtml(s){ return String(s??"").replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function toast(mensagem, tipo="info"){
  const classe = ["success","error","info"].includes(tipo) ? tipo : "info";
  if ([...document.querySelectorAll(".toast")].some(t=>t.textContent===mensagem)) return;
  const el = document.createElement("div");
  el.className = `toast toast--${classe}`;
  el.setAttribute("role", classe==="error" ? "alert" : "status");
  el.setAttribute("aria-live", classe==="error" ? "assertive" : "polite");
  el.textContent = mensagem;
  document.body.appendChild(el);
  setTimeout(()=>{ el.remove(); }, 4000);
}
function download(nome, conteudo, tipo){
  const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([conteudo],{type:tipo})); a.download=nome; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),2000);
}

/* Cidades conhecidas (seed) */
function cidadesConhecidas(){
  const m = new Map();
  for (const p of precosDB) m.set(p.cidade+"|"+p.uf, {cidade:p.cidade, uf:p.uf});
  return [...m.values()].sort((a,b)=> (a.cidade+"|"+a.uf).localeCompare(b.cidade+"|"+b.uf));
}
function precoCidade(cidade, uf, produto){
  const exato = precosDB.find(p=>p.cidade===cidade && p.uf===uf && p.produto===produto);
  if (exato) return {...exato, escopo:"municipio"};
  const doEstado = precosDB.filter(p=>p.uf===uf && p.produto===produto);
  if (doEstado.length){
    const somaN = doEstado.reduce((s,p)=>s+(p.n||0),0) || doEstado.length;
    const media = doEstado.reduce((s,p)=>s+p.media*(p.n||1),0)/somaN;
    return {cidade, uf, produto, media, min:Math.min(...doEstado.map(p=>p.min)), max:Math.max(...doEstado.map(p=>p.max)), n:doEstado.reduce((s,p)=>s+p.n,0), data:doEstado[0].data, escopo:"estado"};
  }
  return null;
}
function preencherCidades(select, atual){
  const lista = cidadesConhecidas();
  select.innerHTML = lista.map(c=>`<option value="${c.cidade}|${c.uf}" ${atual===c.cidade+"|"+c.uf?"selected":""}>${cidadeNome(c.cidade)}/${c.uf}</option>`).join("");
}

/* ============ Temperatura automática (Open-Meteo, com cache local) ============ */
let temperaturaFonteCalc = "manual";
async function buscarTemperaturaCoords(lat, lon){
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m&timezone=auto`;
  const resp = await fetch(url);
  if (!resp.ok) throw new Error("Serviço de clima indisponível");
  const json = await resp.json();
  const t = json?.current?.temperature_2m;
  if (t == null) throw new Error("Temperatura não retornada pelo serviço de clima");
  return Number(t);
}
async function temperaturaDaCidade(cidade, uf, forcado=false){
  const chave = `${cidade}|${uf}`;
  let cache = null;
  try{ cache = await dbGet("clima", chave); }catch(e){}
  if (!forcado && cache && Date.now() - cache.fetchedAt < 60*60*1000) return {temp:cache.temp, cache:true};
  try{
    let coords = COORDS_CIDADE[chave] || null;
    if (!coords){
      const q = encodeURIComponent(`${cidadeNome(cidade)} ${uf} Brasil`);
      const resp = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${q}&count=1&language=pt&format=json`);
      if (!resp.ok) throw new Error("Busca de cidade indisponível");
      const json = await resp.json();
      const r = json?.results?.[0];
      if (!r) throw new Error("Cidade não encontrada no serviço de clima");
      coords = [r.latitude, r.longitude];
    }
    const temp = await buscarTemperaturaCoords(coords[0], coords[1]);
    try{ await dbPut("clima", {chave, temp, fetchedAt:Date.now()}); }catch(e){}
    return {temp, cache:false};
  }catch(e){
    // sem internet: reaproveita a última temperatura salva para esta cidade, avisando a idade dela
    if (cache) return {temp:cache.temp, cache:true, antigo:true, quando:cache.fetchedAt};
    throw e;
  }
}
function mensagemTemperatura(r, cidade, uf){
  const hora = new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"});
  if (r.antigo) return `Sem internet: usando a última temperatura salva para ${cidade}/${uf} (${num(r.temp,0)} °C, de ${dataBr(r.quando)}).`;
  if (r.cache) return `Temperatura automática salva para ${cidade}/${uf}: ${num(r.temp,0)} °C. Toque em buscar para atualizar.`;
  return `Temperatura automática em ${cidade}/${uf}: ${num(r.temp,0)} °C (Open-Meteo, às ${hora}).`;
}
function aplicarTemperaturaCalc(temp, fonte){
  const arred = Math.round(Math.max(0, Math.min(40, temp)));
  $("#calc-temp").value = arred;
  $("#calc-temp-saida").textContent = `${arred} °C`;
  temperaturaFonteCalc = fonte;
}
async function atualizarTemperaturaAutomatica(forcado=false){
  const [cidade, uf] = ($("#calc-cidade").value||"|").split("|");
  const status = $("#calc-temp-status"), btn = $("#btn-atualizar-temp");
  if (btn) btn.disabled = true;
  status.textContent = "Buscando temperatura automática...";
  const sk = document.createElement("div"); sk.className = "skeleton"; sk.setAttribute("aria-hidden","true"); status.appendChild(sk);
  try{
    const r = await temperaturaDaCidade(cidade, uf, forcado);
    aplicarTemperaturaCalc(r.temp, "automática");
    status.textContent = mensagemTemperatura(r, cidadeNome(cidade), uf);
  }catch(e){
    aplicarTemperaturaCalc(25, "referência");
    status.textContent = "Sem internet e sem temperatura salva para esta cidade. Usando 25 °C como referência.";
    toast("Não foi possível obter a temperatura. Usando 25 °C como referência.", "info");
  }finally{
    sk.remove();
    if (btn) btn.disabled = false;
  }
}
function cidadeMaisProxima(lat, lon){
  let melhor = null, menor = Infinity;
  for (const [chave, [clat, clon]] of Object.entries(COORDS_CIDADE)){
    const d = haversineKm({lat, lon}, {lat:clat, lon:clon});
    if (d < menor){ menor = d; melhor = chave; }
  }
  return menor <= 150 ? melhor : null;
}
function usarMinhaLocalizacao(){
  const status = $("#calc-temp-status");
  if (!navigator.geolocation){ status.textContent = "Geolocalização não disponível neste navegador. Escolha a cidade na lista."; return; }
  status.textContent = "Obtendo sua localização...";
  navigator.geolocation.getCurrentPosition(async pos=>{
    const {latitude:lat, longitude:lon} = pos.coords;
    const chave = cidadeMaisProxima(lat, lon);
    let msgRegiao;
    if (chave && $("#calc-cidade").querySelector(`option[value="${chave}"]`)){
      const [c,u] = chave.split("|");
      await definirRegiao(c, u);
      msgRegiao = `Região definida pela sua localização: ${cidadeNome(c)}/${u}.`;
    } else {
      msgRegiao = "Você está longe das cidades da base de preços. Escolha a sua região na lista.";
    }
    try{
      const temp = await buscarTemperaturaCoords(lat, lon);
      aplicarTemperaturaCalc(temp, "automática");
      try{ await dbPut("clima", {chave: chave || "GPS", temp, fetchedAt:Date.now()}); }catch(e){}
      status.textContent = `${msgRegiao} Temperatura automática: ${num(temp,0)} °C (Open-Meteo).`;
    }catch(e){
      aplicarTemperaturaCalc(25, "referência");
      status.textContent = `${msgRegiao} Não foi possível buscar o clima (sem internet?). Usando 25 °C como referência.`;
      toast("Não foi possível obter a temperatura. Usando 25 °C como referência.", "info");
    }
  }, ()=>{ status.textContent = "Não foi possível obter sua localização. Escolha a cidade na lista."; });
}
async function usarTemperaturaNoSimulador(forcado=false){
  const status = $("#sim-temp-status");
  status.textContent = "Buscando temperatura automática da sua cidade...";
  const sk = document.createElement("div"); sk.className = "skeleton"; sk.setAttribute("aria-hidden","true"); status.appendChild(sk);
  try{
    const r = await temperaturaDaCidade(perfil.cidade, perfil.uf, forcado);
    $("#sim-temp").value = Math.round(Math.max(0, Math.min(40, r.temp)));
    atualizarSimulador();
    status.textContent = mensagemTemperatura(r, cidadeNome(perfil.cidade), perfil.uf);
  }catch(e){
    $("#sim-temp").value = 25;
    atualizarSimulador();
    status.textContent = "Sem internet e sem temperatura salva para esta cidade. Usando 25 °C como referência.";
    toast("Não foi possível obter a temperatura. Usando 25 °C como referência.", "info");
  }finally{
    sk.remove();
  }
}

/* ============ Cálculo (portado do rules.py original) ============ */
function fatorFrio(temp){
  if (temp >= CFG.TEMP_REF) return 1;
  return Math.max(1-CFG.PERDA_MAXIMA, 1-CFG.PERDA_POR_GRAU*(CFG.TEMP_REF-temp));
}
function calcular(pg, pe, kmg, kme, temp){
  if ([pg,pe,kmg,kme].some(v=>!(v>0))) throw new Error("Preços e consumos devem ser positivos.");
  const f = fatorFrio(temp), kmeAj = kme*f;
  const cg = pg/kmg, ce = pe/kmeAj;
  const relacao = pe/pg, limiteBase = kme/kmg, limite = kmeAj/kmg;
  const melhor = Math.min(cg,ce), pior = Math.max(cg,ce);
  const economia = pior>0 ? (pior-melhor)/pior*100 : 0;
  return {
    recomendado: ce < cg ? "Etanol" : "Gasolina", empate: economia < 1,
    relacao:+relacao.toFixed(4), limite:+limite.toFixed(4), limiteBase:+limiteBase.toFixed(4),
    fatorFrio:+f.toFixed(4), perdaFrioPct:+((1-f)*100).toFixed(2), kmEtaAj:+kmeAj.toFixed(2),
    custoKmGasolina:+cg.toFixed(4), custoKmEtanol:+ce.toFixed(4),
    custo100Gasolina:+(cg*100).toFixed(2), custo100Etanol:+(ce*100).toFixed(2),
    economiaPct:+economia.toFixed(2), precoEquilibrio:+(pg*limite).toFixed(3)
  };
}
function projetar(calc, kmMes){
  const g=calc.custoKmGasolina*kmMes, e=calc.custoKmEtanol*kmMes;
  return {mensalGasolina:+g.toFixed(2), mensalEtanol:+e.toFixed(2), economiaMensal:+Math.abs(g-e).toFixed(2), economiaAnual:+(Math.abs(g-e)*12).toFixed(2)};
}

/* ============ Região: uma única fonte para todas as telas ============ */
let ultimoPadraoOrigem = null;
async function definirRegiao(cidade, uf){
  if (!cidade || !uf) return;
  const mudou = perfil.cidade !== cidade || perfil.uf !== uf;
  perfil = {...perfil, cidade, uf};
  try{ await dbPut("perfil", perfil); }catch(e){ console.warn("Não foi possível salvar a região:", e); }
  sincronizarRegiao();
  if (mudou){ void atualizarTemperaturaAutomatica(false); void usarTemperaturaNoSimulador(false); }
}
function sincronizarRegiao(){
  const chave = `${perfil.cidade}|${perfil.uf}`;
  for (const sel of [$("#calc-cidade"), $("#precos-cidade"), $("#pf-cidade")]){
    if (!sel) continue;
    if (![...sel.options].some(o=>o.value===chave)) preencherCidades(sel, chave);
    sel.value = chave;
  }
  preencherPrecosCalc();
  const pg = precoCidade(perfil.cidade, perfil.uf, "gasolina"), pe = precoCidade(perfil.cidade, perfil.uf, "etanol");
  if (pg) $("#sim-pg").value = fmtInput(pg.media);
  if (pe) $("#sim-pe").value = fmtInput(pe.media);
  if (perfil.kmMes) $("#sim-km").value = perfil.kmMes;
  aplicarVeiculoNoSimulador();
  const padrao = `${cidadeNome(perfil.cidade)}/${perfil.uf}`;
  const origemAtual = $("#viagem-origem").value.trim();
  if (!origemAtual || origemAtual === ultimoPadraoOrigem){ $("#viagem-origem").value = padrao; locaisSelecionados.origem = null; }
  ultimoPadraoOrigem = padrao;
  preencherPrecosViagem(); atualizarResumoViagem();
  renderizarPainel(); renderizarPrecos(); renderizarPerfil(); atualizarResumoCalc();
  if (mapaViagem){ const c = COORDS_CIDADE[chave]; if (c) mapaViagem.setView(c, 11); }
}

/* ============ Painel ============ */
function renderizarPainel(){
  if (!contaAtual){
    $("#painel-titulo").innerHTML = `Bem-vindo <em>.</em>`;
    atualizarTopo(null, null);
    $("#painel-resumo").innerHTML = `<span>Entre ou crie sua conta para ver os preços da sua região, sua garagem e seu histórico.</span>
      <button class="btn imp" id="btn-entrar-painel" type="button">Entrar ou criar conta</button>`;
    $("#painel-precos-titulo").textContent = "Preços na região";
    $("#painel-precos-sub").textContent = "";
    $("#painel-precos").innerHTML = `<p class="mini">Depois de entrar, escolha sua região para ver os preços.</p>`;
    $("#painel-recentes").innerHTML = ""; $("#painel-grafico").innerHTML = ""; $("#painel-sem-veiculo").innerHTML = "";
    return;
  }
  const primeiro = (perfil.nome||"").split(" ")[0] || "motorista";
  $("#painel-titulo").innerHTML = `Olá, ${escapeHtml(primeiro)} <em>.</em>`;
  atualizarTopo(perfil.nome||primeiro, contaAtual.email);
  const cidade = perfil.cidade, uf = perfil.uf;
  const pg = precoCidade(cidade,uf,"gasolina"), pe = precoCidade(cidade,uf,"etanol");
  const ultimo = consultas[0];
  const veiculoPrincipal = veiculos.find(v=>v.principal) || veiculos[0];
  const limitePrincipal = veiculoPrincipal ? veiculoPrincipal.kmEta/veiculoPrincipal.kmGas : null;
  let resumo = "";
  if (ultimo) resumo += `<span><span class="rot">Última recomendação</span><b style="color:var(--imp)">${escapeHtml(ultimo.recomendado)}</b> · ${escapeHtml(cidadeNome(ultimo.cidade))}/${escapeHtml(ultimo.uf)}</span>`;
  if (pg && pe){
    const rel = pe.media/pg.media;
    resumo += `<span><span class="rot">Relação etanol/gasolina</span><b>${num(rel)}</b>${limitePrincipal?` · limite do ${escapeHtml(veiculoPrincipal.apelido)} ${num(limitePrincipal)}`:""}</span>`;
    if (veiculoPrincipal) resumo += `<span><span class="rot">Ponto de equilíbrio</span>etanol até <b>${brl(pg.media*limitePrincipal)}/L</b></span>`;
  } else resumo += `<span>Defina sua cidade em Configurações para ver a relação de preços.</span>`;
  $("#painel-resumo").innerHTML = resumo;

  $("#painel-precos-titulo").textContent = `Preços em ${cidadeNome(cidade)}${uf?"/"+uf:""}`;
  const precos = ["gasolina","etanol","diesel_s10"].map(k=>({k, d:precoCidade(cidade,uf,k)})).filter(x=>x.d);
  $("#painel-precos-sub").textContent = precos.length ? `Levantamento ANP, semana de 13 a 19/12/2026 · coleta ${precos[0].d.data||""}${precos[0].d.escopo==="estado"?" · média do estado":""}` : "";
  $("#painel-precos").innerHTML = precos.length
    ? precos.map(({k,d})=>`<div class="priceline"><span>${ROT[k]} ${k==="etanol"?'<span class="tag">em análise</span>':""}</span><span><b>${brl(d.media)}</b> <small>· ${d.n} postos</small></span></div>`).join("")
    : `<p class="mini">Sem preços para esta cidade na base local.</p>`;

  const dica = DICAS[new Date().getDate() % DICAS.length];
  $("#dica-titulo").textContent = dica[0]; $("#dica-texto").textContent = dica[1];

  $("#painel-recentes").innerHTML = consultas.length ? `
    <table><tr><th>Data</th><th>Local</th><th>Veículo</th><th>Resultado</th><th></th></tr>
    ${consultas.slice(0,4).map(c=>`<tr><td>${dataBr(c.criadoEm)}</td><td>${escapeHtml(cidadeNome(c.cidade))}/${escapeHtml(c.uf)}</td><td>${escapeHtml(c.veiculoNome||"Veículo maior")}</td><td><span class="tag ${c.recomendado==="Etanol"?"":"neutral"}">${escapeHtml(c.recomendado)}</span></td><td><a href="#resultado" data-abrir="${c.id}">Abrir</a></td></tr>`).join("")}</table>`
    : `<div class="vazio"><h3>Nenhuma consulta ainda</h3><p>Faça a primeira consulta para ver o histórico aqui.</p><a class="btn imp" href="#calcular">Fazer consulta</a></div>`;

  const comLimite = consultas.filter(c=> (c.resultado?.calculo?.limite ?? c.limite) != null).slice(-6);
  if (comLimite.length >= 2){
    const pts = (get) => comLimite.map((c,i)=>{ const x=10+i*(270/(comLimite.length-1)); const v=Math.max(.4,Math.min(1,get(c))); const y=95-((v-.4)/.6)*80; return `${x.toFixed(0)},${y.toFixed(0)}`; }).join(" ");
    $("#painel-grafico").innerHTML = `<svg viewBox="0 0 300 110" width="100%" height="110"><title>Relação etanol/gasolina e limite de equivalência</title><desc>Evolução da relação de preços entre etanol e gasolina comparada ao limite de equivalência do veículo nas últimas consultas.</desc><polyline points="${pts(c=>c.resultado?.calculo?.limite ?? c.limite)}" fill="none" stroke="#CDCFCC" stroke-dasharray="6 5" stroke-width="2"/><polyline points="${pts(c=>c.resultado?.calculo?.relacao ?? c.relacao)}" fill="none" stroke="#FF8C1A" stroke-width="3" stroke-linecap="round"/><text x="10" y="105" fill="#8f918d" font-size="11">laranja: relação · tracejado: limite</text></svg>`;
  } else $("#painel-grafico").innerHTML = `<p class="mini">O gráfico aparece depois de duas consultas com carro ou moto.</p>`;

  $("#painel-sem-veiculo").innerHTML = veiculos.length ? "" : `
    <div class="card" style="display:flex;gap:16px;align-items:center;flex-wrap:wrap"><div style="flex:1;min-width:220px"><h2>Cadastre seu primeiro veículo</h2><p>Com o consumo do seu veículo, o resultado fica mais preciso e as consultas ficam mais rápidas.</p></div><a class="btn imp" href="#veiculo-form" id="btn-add-veiculo-painel">Adicionar veículo</a></div>`;
}

/* ============ Calcular ============ */
function tipoCalc(){ return document.querySelector('input[name="calc-tipo"]:checked')?.value || "carro"; }
function veiculoSelecionado(){
  const id = $("#calc-veiculo").value;
  return veiculos.find(v=>String(v.id)===String(id)) || null;
}
function fonteCalc(){ return document.querySelector('input[name="calc-fonte"]:checked')?.value || "garagem"; }
function consumoCalc(){
  const tipo = tipoCalc();
  if (tipo === "veiculo_maior") return null;
  const fonte = fonteCalc();
  if (fonte === "garagem"){
    const v = veiculoSelecionado();
    if (!v) throw new Error("Nenhum veículo dessa categoria na garagem. Escolha outra opção ou cadastre o veículo.");
    return {kmGas:v.kmGas, kmEta:v.kmEta, nome:v.apelido, origem:v.origem};
  }
  if (fonte === "catalogo"){
    const m = obterModeloCascade("calc");
    if (!m) throw new Error("Selecione a marca, o modelo e o ano do veículo.");
    if (m.etanol == null) throw new Error("Este modelo é só gasolina. Escolha um modelo flex ou informe o consumo manualmente.");
    return {kmGas:m.gasolina, kmEta:m.etanol, nome:m.rotulo, origem:"base"};
  }
  return {kmGas:parseNum($("#calc-kmg").value), kmEta:parseNum($("#calc-kme").value), nome:$("#calc-modelo-livre").value.trim()||"Veículo informado", origem:"manual"};
}
function specsModelo(m){
  return [m.motor, m.potenciaCv ? `${m.potenciaCv} cv` : "", m.cambio, m.categoria].filter(Boolean).join(" · ");
}
function textoModelo(m, opts={}){
  if (!m) return "";
  const specs = specsModelo(m);
  let consumo;
  if (m.etanol == null) consumo = (opts.viagem && m.tipo === "diesel") ? "só gasolina/diesel" : "só gasolina";
  else consumo = `gasolina ${num(m.gasolina,1)} km/L · etanol ${num(m.etanol,1)} km/L` + (opts.limite ? ` · limite ${num(m.etanol/m.gasolina)}` : "");
  return `<b style="color:#fff">${escapeHtml(m.rotulo)}</b>${specs ? ` · ${escapeHtml(specs)}` : ""} · ${consumo}`;
}
function atualizarPreviewCalc(){
  const m = obterModeloCascade("calc");
  const p = $("#calc-modelo-preview");
  if (!p) return;
  if (m){ p.hidden=false; p.innerHTML = textoModelo(m, {limite:true}); }
  else p.hidden = true;
}
function atualizarBlocosCalc(){
  const tipo = tipoCalc();
  const ehMaior = tipo === "veiculo_maior";
  $("#bloco-veiculo").hidden = ehMaior;
  $("#nota-diesel").hidden = !ehMaior;
  $("#bloco-precos").style.display = ehMaior ? "none" : "";
  if (tipo === "moto" && fonteCalc() === "catalogo"){
    const radio = document.querySelector('input[name="calc-fonte"][value="manual"]');
    if (radio) radio.checked = true;
  }
  const sel = $("#calc-veiculo");
  const valorAnterior = sel.value;
  const daGaragem = veiculos.filter(v=>v.tipo===tipo);
  sel.innerHTML = daGaragem.map(v=>`<option value="${v.id}">${escapeHtml(v.apelido)}${v.principal?" (principal)":""}</option>`).join("") || `<option value="">Nenhum veículo na garagem para esta categoria</option>`;
  if (valorAnterior && [...sel.options].some(o=>o.value===valorAnterior)) sel.value = valorAnterior;
  const fonte = fonteCalc();
  $("#calc-fonte-garagem").hidden = fonte !== "garagem";
  $("#calc-fonte-catalogo").hidden = fonte !== "catalogo";
  $("#calc-fonte-manual").hidden = fonte !== "manual";
  $("#dica-moto").hidden = tipo !== "moto";
  atualizarPreviewCalc();
  atualizarResumoCalc();
}
function atualizarResumoCalc(){
  const [cidade, uf] = ($("#calc-cidade").value||"|").split("|");
  const tipo = tipoCalc();
  let nomeVeiculoResumo = "Veículo";
  if (tipo === "veiculo_maior") nomeVeiculoResumo = "Veículo maior (diesel)";
  else { try{ nomeVeiculoResumo = consumoCalc().nome; }catch(e){ nomeVeiculoResumo = "Selecione o veículo"; } }
  $("#calc-resumo-titulo").innerHTML = `${escapeHtml(cidadeNome(cidade))}/${escapeHtml(uf)}<br>${escapeHtml(nomeVeiculoResumo)}`;
  if (tipo === "veiculo_maior"){
    const d = precoCidade(cidade,uf,"diesel_s10");
    $("#calc-resumo-corpo").innerHTML = d ? `Diesel S10 <b style="color:#fff">${brl(d.media)}/L</b><br><span class="mini">média em ${d.n} postos (ANP, 13 a 19/12/2026)</span>` : "Sem coleta de diesel na base local.";
  } else {
    const pg = parseNum($("#calc-pg").value), pe = parseNum($("#calc-pe").value);
    $("#calc-resumo-corpo").innerHTML = `Gasolina <b style="color:#fff">${brl(pg)}/L</b><br>Etanol <b style="color:#fff">${brl(pe)}/L</b><br>Relação estimada <b style="color:#fff">${(pg>0&&pe>0)?num(pe/pg):"-"}</b>`;
  }
  const p = precoCidade(cidade,uf,"gasolina");
  $("#chip-escopo").textContent = p?.escopo==="estado" ? "Sem coleta na cidade: média do estado" : "Preços do município";
  $("#chip-escopo").classList.toggle("on", p?.escopo!=="estado");
}
function preencherPrecosCalc(){
  const [cidade, uf] = ($("#calc-cidade").value||"|").split("|");
  const pg = precoCidade(cidade,uf,"gasolina"), pe = precoCidade(cidade,uf,"etanol");
  if (pg) $("#calc-pg").value = fmtInput(pg.media);
  if (pe) $("#calc-pe").value = fmtInput(pe.media);
  atualizarResumoCalc();
}
async function submeterCalculo(ev){
  ev.preventDefault(); erro("");
  try{
    const [cidade, uf] = ($("#calc-cidade").value||"|").split("|");
    const cidadeExibicao = cidadeNome(cidade);
    const temp = parseNum($("#calc-temp").value);
    const tipo = tipoCalc();
    let resultado, veiculoNome = null, tipoConsulta;
    if (tipo === "veiculo_maior"){
      tipoConsulta = "diesel";
      const ds10 = precoCidade(cidade,uf,"diesel_s10"), dcomum = precoCidade(cidade,uf,"diesel");
      resultado = {tipo:"diesel", precos:{diesel_s10:ds10?.media??null, diesel:dcomum?.media??null}, detalhe:{diesel_s10:ds10, diesel:dcomum}};
    } else {
      tipoConsulta = tipo;
      const c = consumoCalc();
      const calc = calcular(parseNum($("#calc-pg").value), parseNum($("#calc-pe").value), c.kmGas, c.kmEta, temp);
      veiculoNome = c.nome;
      resultado = {tipo:"flex", calculo:calc, veiculo:{nome:c.nome, kmGas:c.kmGas, kmEta:c.kmEta, origem:c.origem},
        precos:{gasolina:parseNum($("#calc-pg").value), etanol:parseNum($("#calc-pe").value)},
        temperatura:temp, temperaturaFonte:temperaturaFonteCalc, local:{cidade:cidadeExibicao, uf}};
    }
    const base = precoCidade(cidade,uf,"gasolina");
    const registro = {criadoEm:new Date().toISOString(), tipo:tipoConsulta, veiculoNome, cidade:cidadeExibicao, uf,
      recomendado: resultado.tipo==="diesel" ? "Diesel" : resultado.calculo.recomendado,
      relacao: resultado.calculo?.relacao ?? null, limite: resultado.calculo?.limite ?? null, temperatura: temp,
      base:{escopo:base?.escopo||"municipio", data:base?.data||"", nPostos:base?.n||0}, resultado};
    ultimoResultadoId = await dbAdd("consultas", registro);
    consultas = (await dbAll("consultas")).sort((a,b)=>b.id-a.id);
    renderizarResultado(registro);
    renderizarPainel(); renderizarHistorico();
    location.hash = "#resultado";
    const eq = resultado.calculo?.precoEquilibrio;
    toast("Consulta salva. " + (registro.recomendado === "Etanol" ? "Etanol compensa até R$ " + brl(eq) + "/L." : eq != null ? "Gasolina é mais vantajosa. Equilíbrio em R$ " + brl(eq) + "/L." : "Resultado salvo no histórico."), "success");
  }catch(e){ erro(e.message || "Não foi possível calcular. Confira os valores."); toast("Não foi possível salvar a consulta neste navegador. Tente novamente.", "error"); }
}

/* ============ Resultado ============ */
function renderizarResultado(c){
  const box = $("#resultado-conteudo");
  if (!c){ box.innerHTML = `<div class="card vazio"><h3>Nenhum resultado selecionado</h3><p>Faça uma consulta para ver o resultado aqui.</p><a class="btn imp" href="#calcular">Nova consulta</a></div>`; return; }
  const r = c.resultado;
  const avisoBase = c.base?.escopo==="estado" ? `<div class="note" style="margin-bottom:16px">Não há coleta da ANP em ${escapeHtml(c.cidade)}. Usamos a média do estado (${escapeHtml(c.uf)}); para mais precisão, escolha uma cidade vizinha de maior porte.</div>` : "";
  const avisoDemo = `<div class="note" style="margin-bottom:16px">Preços do levantamento ANP da semana de 13 a 19/12/2026.</div>`;
  if (r.tipo === "viagem"){
    const v = r.viagem;
    box.innerHTML = `${avisoDemo}
      <div class="hero"><div><small>${escapeHtml(v.origem)} para ${escapeHtml(v.destino)}</small>
        <h2>Viagem de <em>${num(v.distKm,0)} km</em></h2>
        <p>Você precisa de ${num(v.litrosRecomendado*(1+v.margem/100),1)} litros de ${escapeHtml(v.recomendado.toLowerCase())} (com margem de ${num(v.margem,0)}%). Tempo estimado: ${formatarDuracao(v.durSec)}.</p></div>
        <div class="eco"><b>${num(v.litrosRecomendado*(1+v.margem/100),1)} L</b><span>de ${escapeHtml(v.recomendado.toLowerCase())}</span></div></div>
      <div class="card"><h2>Detalhes da viagem</h2>
        <dl class="dl" style="grid-template-columns:1fr 1fr">
          <div><dt>Veículo</dt><dd style="font-size:14px">${escapeHtml(v.veiculo)}</dd></div>
          <div><dt>Gasolina</dt><dd>${num(v.litrosGas*(1+v.margem/100),1)} L · ${brl(v.custoGas*(1+v.margem/100))}</dd></div>
          <div><dt>Etanol</dt><dd>${v.litrosEta!=null?num(v.litrosEta*(1+v.margem/100),1)+" L · "+brl(v.custoEta*(1+v.margem/100)):"-"}</dd></div>
          <div><dt>Fonte da rota</dt><dd style="font-size:14px">${escapeHtml(v.fonteRota)}</dd></div>
        </dl>
        <p class="mini">Viagem registrada em ${dataBr(c.criadoEm)}. Estimativa pelo consumo médio do veículo.</p>
      </div>`;
    return;
  }
  if (r.tipo === "diesel"){
    box.innerHTML = `${avisoDemo}${avisoBase}
      <div class="hero"><div><small>Veículo maior · ${escapeHtml(c.cidade)}/${escapeHtml(c.uf)}</small><h2>Diesel</h2><p>O etanol não se aplica a veículos a diesel. Estes são os preços do seu município.</p></div></div>
      <div class="grid2e">${["diesel_s10","diesel"].map(k=>{const d=r.detalhe?.[k]; return `<div class="price"><span>${ROT[k]}</span><b>${d?brl(d.media):"-"}</b><small>${d?`de ${brl(d.min)} a ${brl(d.max)} · ${d.n} postos`:"sem coleta"}</small></div>`;}).join("")}</div>
      ${r.precos.diesel!=null && r.precos.diesel_s10!=null ? `<p class="mini">O diesel S10 custa ${brl(Math.abs(r.precos.diesel_s10-r.precos.diesel))}/L ${r.precos.diesel_s10>r.precos.diesel?"a mais":"a menos"} que o comum neste município. Use o combustível indicado no manual.</p>`:""}
      <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center"><a class="btn imp" href="#historico">Salvar no histórico</a><a href="#precos" style="font-weight:700;color:var(--imp);padding:12px 6px">Ver preços da região</a></div>`;
    return;
  }
  const calc = r.calculo, v = r.veiculo, ehEtanol = calc.recomendado==="Etanol";
  const maior = Math.max(calc.custo100Etanol, calc.custo100Gasolina);
  const pctX = x => Math.max(0, Math.min(100, ((Math.max(.4,Math.min(1,x))-.4)/.6)*100));
  box.innerHTML = `${avisoDemo}${avisoBase}
    <div class="hero"><div><small>${escapeHtml(c.cidade)}/${escapeHtml(c.uf)} · ${escapeHtml(v.nome)}</small>
      <h2>${calc.empate ? "Praticamente empate" : `<em>${escapeHtml(calc.recomendado)}</em> compensa`}</h2>
      <p>${calc.empate ? `A diferença é menor que 1%. Leve vantagem para ${escapeHtml(calc.recomendado.toLowerCase())}; escolha pelo que for mais conveniente.` : `Etanol a ${brl(r.precos.etanol)}/L e gasolina a ${brl(r.precos.gasolina)}/L.`}</p></div>
      <div class="eco"><b>${pct(calc.economiaPct)}</b><span>menos por km rodado</span></div></div>
    <div class="grid2" style="grid-template-columns:1.25fr .9fr">
      <div class="card"><h2>Custo para rodar 100 km</h2>
        <div class="bar-row"><span>Etanol</span><div class="track"><div class="fill ${ehEtanol?"hot":""}" style="width:${(calc.custo100Etanol/maior*100).toFixed(1)}%"></div></div><b>${brl(calc.custo100Etanol)}</b></div>
        <div class="bar-row"><span>Gasolina</span><div class="track"><div class="fill ${!ehEtanol?"hot":""}" style="width:${(calc.custo100Gasolina/maior*100).toFixed(1)}%"></div></div><b>${brl(calc.custo100Gasolina)}</b></div>
        <div class="gauge"><h2 style="margin-bottom:16px">Relação de preços × limite do veículo</h2>
          <div class="rail" role="img" aria-label="Relação ${num(calc.relacao)}; limite ${num(calc.limite)}">
            <div class="zone" style="width:${pctX(calc.limite)}%"></div>
            <div class="limit" style="left:${pctX(calc.limite)}%"></div>
            <div class="dot" style="left:${pctX(calc.relacao)}%"></div></div>
          <div class="scale"><span>0,40</span><span>limite ${num(calc.limite)}</span><span>1,00</span></div>
          <p>Relação hoje: <b style="color:var(--imp)">${num(calc.relacao)}</b> · O etanol compensa enquanto custar até <b style="color:#fff">${brl(calc.precoEquilibrio)}/L</b>.</p>
        </div>
      </div>
      <div class="card"><h2>Detalhes do cálculo</h2>
        <dl class="dl" style="grid-template-columns:1fr 1fr">
          <div><dt>Temperatura</dt><dd>${num(r.temperatura,0)} °C</dd></div>
          <div><dt>Limite do veículo</dt><dd>${num(calc.limite)}${calc.perdaFrioPct>0?` <small>(sem ajuste ${num(calc.limiteBase)})</small>`:""}</dd></div>
          <div><dt>Gasolina</dt><dd>${num(v.kmGas,1)} km/L</dd></div>
          <div><dt>Etanol</dt><dd>${num(v.kmEta,1)} km/L${calc.perdaFrioPct>0?` <small>(ajustado ${num(calc.kmEtaAj,1)})</small>`:""}</dd></div>
          <div><dt>Preço equilíbrio</dt><dd>${brl(calc.precoEquilibrio)}/L</dd></div>
          <div><dt>Base</dt><dd>ANP 13 a 19/12/2026${c.base?.nPostos?` <small>(${c.base.nPostos} postos)</small>`:""}</dd></div>
        </dl>
        <p class="mini">Consumo: ${v.origem==="base"?"catálogo PBE de referência":"informado por você"} · Temperatura ${escapeHtml(r.temperaturaFonte||"manual")} · ${dataBr(c.criadoEm)}.</p>
        ${calc.perdaFrioPct>0?`<p class="note">Com ${num(r.temperatura,0)} °C, o rendimento estimado do etanol foi reduzido em ${pct(calc.perdaFrioPct)}, baixando o limite de ${num(calc.limiteBase)} para ${num(calc.limite)}.</p>`:""}
      </div>
    </div>
    <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
      <a class="btn imp" href="#historico">Salvar no histórico</a>
      <a class="btn" href="#simulador">Simular economia</a>
      <a href="#precos" style="font-weight:700;color:var(--imp);padding:12px 6px">Ver preços da região</a>
      <a href="#calcular" style="font-weight:700;color:var(--sec);padding:12px 6px">Nova consulta</a>
    </div>`;
}

/* ============ Veículos ============ */
function renderizarVeiculos(){
  const box = $("#veiculos-lista");
  if (!veiculos.length){
    box.innerHTML = `<div class="card vazio"><h3>Sua garagem está vazia</h3><p>Adicione um veículo para personalizar o cálculo.</p><a class="btn imp" href="#veiculo-form">Adicionar veículo</a></div>`;
    return;
  }
  box.innerHTML = `<div class="grid2e">${veiculos.map(v=>`
    <div class="card veh">
      <span class="tag ${v.principal?"":"neutral"}">${v.principal?"Principal":(v.origem==="base"?"Base PBE":"Informado por você")}</span>
      <h2 style="font-size:21px;margin-top:12px">${escapeHtml(v.apelido)}</h2>
      <p>${v.tipo==="moto"?"Moto":"Carro"} · ${v.origem==="base"?"consumo da base (média cidade/estrada)":"consumo informado"}</p>
      <div class="consumo"><div><b>${num(v.kmGas,1)}</b><span>Gasolina km/L</span></div><div><b>${num(v.kmEta,1)}</b><span>Etanol km/L</span></div><div><b>${v.kmGas>0 ? num(v.kmEta/v.kmGas) : "&#8212;"}</b><span>Limite</span></div></div>
      <p style="margin-top:16px;display:flex;gap:8px;flex-wrap:wrap">
        <button class="btn" type="button" data-usar="${v.id}">Calcular com este</button>
        <button class="btn ghost" type="button" data-editar="${v.id}">Editar</button>
        <button class="btn ghost" type="button" data-excluir="${v.id}" style="color:#ff9c86">Excluir</button>
      </p>
    </div>`).join("")}</div>`;
}
function atualizarFormVeiculo(){
  const tipo = document.querySelector('input[name="vf-tipo"]:checked')?.value;
  const origem = document.querySelector('input[name="vf-origem"]:checked')?.value;
  $("#vf-bloco-base").hidden = !(tipo==="carro" && origem==="base");
  $("#vf-bloco-manual").hidden = !(tipo==="moto" || origem==="manual");
  $("#vf-origens").style.opacity = tipo==="moto" ? ".45" : "1";
  atualizarPreviaModelo();
}
function atualizarPreviaModelo(){
  const m = obterModeloCascade("vf");
  const p = $("#vf-previa");
  if (m){ p.hidden=false; p.innerHTML = textoModelo(m, {limite:true}); }
  else p.hidden = true;
}
function abrirFormVeiculo(id){
  const v = id ? veiculos.find(x=>String(x.id)===String(id)) : null;
  $("#vf-id").value = v?.id || "";
  $("#veiculo-form-titulo").innerHTML = (v?"Editar veículo":"Novo veículo") + " <em>.</em>";
  $("#vf-apelido").value = v?.apelido || "";
  document.querySelectorAll('input[name="vf-tipo"]').forEach(r=>r.checked = (v?.tipo||"carro")===r.value);
  const naoCatalogo = !!v && v.origem==="base" && !modeloPorChave(v.modeloRef);
  const origemForm = naoCatalogo ? "manual" : ((v?.origem)||"base");
  document.querySelectorAll('input[name="vf-origem"]').forEach(r=>r.checked = origemForm===r.value);
  if (!v){ $("#vf-marca").value = ""; atualizarCascade("vf"); }
  if (v?.modeloRef && origemForm==="base") definirCascade("vf", v.modeloRef);
  $("#vf-kmg").value = v ? fmtInput(v.kmGas) : "";
  $("#vf-kme").value = v ? fmtInput(v.kmEta) : "";
  $("#vf-gc").value = v ? fmtInput(v.kmGasCidade ?? v.kmGas) : ""; $("#vf-ge").value = v ? fmtInput(v.kmGasEstrada ?? v.kmGas) : "";
  $("#vf-ec").value = v ? fmtInput(v.kmEtaCidade ?? v.kmEta) : ""; $("#vf-ee").value = v ? fmtInput(v.kmEtaEstrada ?? v.kmEta) : "";
  const refManual = origemForm==="manual" ? (v?.modeloRef||"") : "";
  const anoMatch = refManual.match(/\((19|20)\d{2}\)\s*$/);
  $("#vf-ano-livre").value = anoMatch ? anoMatch[0].replace(/[()]/g,"") : "";
  $("#vf-marca-modelo").value = anoMatch ? refManual.replace(/\s*\((19|20)\d{2}\)\s*$/,"") : refManual;
  $("#vf-principal").checked = !!v?.principal;
  atualizarFormVeiculo();
  location.hash = "#veiculo-form";
}
async function salvarVeiculo(ev){
  ev.preventDefault(); erro("");
  try{
    const tipo = document.querySelector('input[name="vf-tipo"]:checked').value;
    let origem = document.querySelector('input[name="vf-origem"]:checked').value;
    let kmGas, kmEta, modeloRef = "", consumoDetalhado = null;
    if (tipo==="moto") origem = "manual";
    if (origem==="base"){
      const m = obterModeloCascade("vf");
      if (!m) throw new Error("Selecione a marca, o modelo e o ano do veículo ou informe o consumo manualmente.");
      if (m.etanol == null) throw new Error("Este modelo é só gasolina. Escolha um modelo flex ou cadastre o veículo manualmente.");
      kmGas=m.gasolina; kmEta=m.etanol; modeloRef=m.chave;
    } else {
      const gc=parseNum($("#vf-gc").value), ge=parseNum($("#vf-ge").value), ec=parseNum($("#vf-ec").value), ee=parseNum($("#vf-ee").value);
      if ([gc,ge,ec,ee].some(v=>v>0)){
        if (![gc,ge,ec,ee].every(v=>v>0)) throw new Error("Preencha cidade e estrada dos dois combustíveis, ou use só os campos de média.");
        kmGas=Math.round((gc*0.55+ge*0.45)*10)/10;
        kmEta=Math.round((ec*0.55+ee*0.45)*10)/10;
        consumoDetalhado = {kmGasCidade:gc, kmGasEstrada:ge, kmEtaCidade:ec, kmEtaEstrada:ee};
      } else {
        kmGas=parseNum($("#vf-kmg").value); kmEta=parseNum($("#vf-kme").value);
      }
      if (!(kmGas>0&&kmEta>0)) throw new Error("Informe consumo maior que zero para gasolina e etanol.");
      const livre=$("#vf-marca-modelo").value.trim(), ano=$("#vf-ano-livre").value.trim();
      modeloRef = livre ? (ano?`${livre} (${ano})`:livre) : "";
    }
    const apelido = $("#vf-apelido").value.trim();
    if (!apelido) throw new Error("Informe o nome do veículo.");
    const id = $("#vf-id").value;
    const principal = $("#vf-principal").checked;
    if (!id && veiculos.length>=10) throw new Error("Limite de 10 veículos atingido.");
    const existente = veiculos.find(v=>String(v.id)===String(id));
    const dados = {apelido, tipo, modeloRef, kmGas, kmEta, origem, principal, criadoEm: existente?.criadoEm || new Date().toISOString(), ...(consumoDetalhado || {})};
    if (principal) for (const v of veiculos) if (String(v.id)!==String(id)){ v.principal=false; await dbPut("veiculos", v); }
    if (id){ dados.id = Number(id); await dbPut("veiculos", dados); }
    else await dbAdd("veiculos", dados);
    veiculos = (await dbAll("veiculos")).sort((a,b)=>a.id-b.id);
    if (!veiculos.some(v=>v.principal) && veiculos[0]){ veiculos[0].principal=true; await dbPut("veiculos", veiculos[0]); }
    renderizarVeiculos(); preencherOpcoesVeiculos();
    location.hash = "#veiculos";
  }catch(e){ erro(e.message); }
}
function preencherOpcoesVeiculos(){
  atualizarBlocosCalc();
  const selSim = $("#sim-veiculo");
  selSim.innerHTML = veiculos.map(v=>`<option value="${v.id}">${escapeHtml(v.apelido)}</option>`).join("") + `<option value="manual">Informar consumo…</option>`;
  const princ = veiculos.find(v=>v.principal) || veiculos[0];
  if (princ) selSim.value = String(princ.id);
  aplicarVeiculoNoSimulador();
  preencherOpcoesViagem();
}

/* ============ Preços ============ */
function renderizarPrecos(){
  const [cidade, uf] = ($("#precos-cidade").value||"|").split("|");
  const prods = ["gasolina","etanol","diesel_s10","diesel"];
  const tiles = prods.map(k=>{
    const d = precoCidade(cidade,uf,k); if(!d) return "";
    return `<div class="price ${k==="etanol"?"hot":""}"><span>${ROT[k]}</span><b>${brl(d.media)}</b><small>mín. ${brl(d.min)} · máx. ${brl(d.max)} · ${d.n} postos</small></div>`;
  }).join("");
  const pg = precoCidade(cidade,uf,"gasolina"), pe = precoCidade(cidade,uf,"etanol");
  const rel = (pg&&pe) ? pe.media/pg.media : null;
  const postos = postosDB.filter(p=>p.cidade===cidade && p.uf===uf && p.produto===produtoPrecos).sort((a,b)=>a.preco-b.preco).slice(0,5);
  $("#precos-resultado").innerHTML = `
    ${pg?.escopo==="estado"?`<div class="note" style="margin-bottom:16px">Não há coleta em ${cidadeNome(cidade)}. Os valores são a média do estado (${uf}).</div>`:""}
    <div class="price-grid">${tiles}</div>
    <div class="grid2e">
      <div class="card"><h2>Relação etanol/gasolina</h2>
        ${rel!=null?`<div style="font-size:34px;color:#fff;font-weight:900">${num(rel)}</div><p class="mini">${rel<0.70?"Abaixo de 0,70: etanol tende a compensar na maioria dos veículos.":rel<0.75?"Perto do limite: depende do consumo do seu veículo.":"Acima de 0,75: a gasolina tende a compensar na maioria dos veículos."}</p>
        <p class="mini">Use a <a href="#calcular" style="color:var(--imp);font-weight:700">calculadora</a> para o resultado do seu modelo.</p>`:`<p class="mini">Sem preços de etanol e gasolina para calcular a relação.</p>`}
      </div>
      <div class="card"><h2>Como ler</h2><p>Média, mínimo e máximo são do levantamento ANP por município. A diferença entre postos da mesma cidade pode ser grande. Confira os mais baratos abaixo.</p></div>
    </div>
    <div class="card"><div class="headrow" style="align-items:center"><h2>Postos mais baratos · ${ROT[produtoPrecos]}</h2>
      <div class="chips">${["etanol","gasolina","diesel_s10"].map(k=>`<button type="button" class="chip ${k===produtoPrecos?"on":""}" data-produto="${k}">${ROT[k]}</button>`).join("")}</div></div>
      ${postos.length?`<table><tr><th>#</th><th>Posto</th><th>Bairro</th><th>Bandeira</th><th class="num">Preço</th></tr>
      ${postos.map((p,i)=>`<tr><td>${i+1}</td><td><b>${escapeHtml(titleCase(p.revenda))}</b></td><td>${escapeHtml(titleCase(p.bairro||"-"))}</td><td>${escapeHtml(p.bandeira||"-")}</td><td class="num"><b>${brl(p.preco)}</b></td></tr>`).join("")}</table>
      <p class="mini">Preços por posto do levantamento ANP da semana. Confirme no posto antes de abastecer.</p>`:`<p class="mini">Nenhum posto com esse produto na base local.</p>`}
    </div>`;
}

/* ============ Viagem: quanto de combustível precisa para chegar ============ */
const ESTADOS_NOME_UF = {"ACRE":"AC","ALAGOAS":"AL","AMAPA":"AP","AMAZONAS":"AM","BAHIA":"BA","CEARA":"CE","DISTRITO FEDERAL":"DF","ESPIRITO SANTO":"ES","GOIAS":"GO","MARANHAO":"MA","MATO GROSSO":"MT","MATO GROSSO DO SUL":"MS","MINAS GERAIS":"MG","PARA":"PA","PARAIBA":"PB","PARANA":"PR","PERNAMBUCO":"PE","PIAUI":"PI","RIO DE JANEIRO":"RJ","RIO GRANDE DO NORTE":"RN","RIO GRANDE DO SUL":"RS","RONDONIA":"RO","RORAIMA":"RR","SANTA CATARINA":"SC","SAO PAULO":"SP","SERGIPE":"SE","TOCANTINS":"TO"};
let ultimaViagem = null;
let locaisSelecionados = {origem:null, destino:null};
let viagemAlvoAtivo = "origem";
let mapaViagem = null, marcadoresViagem = {};
const normalizarTexto = s => String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().trim().replace(/\s+/g," ");
function analisarLocalTexto(txt){
  const partes = String(txt||"").split("/").map(x=>x.trim());
  const uf = partes.length>1 && /^[A-Za-z]{2}$/.test(partes[partes.length-1]) ? partes.pop().toUpperCase() : "";
  return {cidadeTxt: partes.join("/").trim(), uf};
}
let viagemOrigemGPS = null;
function formatarEnderecoNominatim(j){
  const a = j?.address || {};
  const cidade = a.city || a.town || a.village || a.municipality || a.county || "";
  const ufIso = (a["ISO3166-2-lvl4"]||"").split("-").pop() || "";
  const rua = [a.road, a.house_number].filter(Boolean).join(", ");
  const bairro = a.suburb || a.neighbourhood || a.bairro || "";
  const partes = [];
  if (rua) partes.push(rua + (bairro?` - ${bairro}`:""));
  else if (bairro) partes.push(bairro);
  if (cidade) partes.push(ufIso?`${cidade}/${ufIso}`:cidade);
  return {texto: partes.join(", ") || String(j?.display_name||"").split(",").slice(0,3).join(","), uf:ufIso, cidade};
}
async function resolverLocal(texto, campo){
  const limpo = String(texto||"").trim();
  if (!limpo) throw new Error("Informe a cidade ou o endereço.");
  if (campo && locaisSelecionados[campo] && locaisSelecionados[campo].texto === limpo) return {...locaisSelecionados[campo]};
  if (viagemOrigemGPS && viagemOrigemGPS.texto === limpo) return {...viagemOrigemGPS};
  const {cidadeTxt, uf} = analisarLocalTexto(limpo);
  const pareceEndereco = /(rua|avenida|av\.|rodovia|estrada|travessa|alameda|praça|praca)/i.test(limpo) || /\d/.test(limpo) || (limpo.match(/,/g)||[]).length >= 1;
  if (pareceEndereco){
    const nomeEstado = Object.entries(ESTADOS_NOME_UF).find(([,v])=>v===uf)?.[0] || "";
    const consultas = [...new Set([
      /brasil/i.test(limpo) ? limpo : limpo + ", Brasil",
      `${limpo.replace(/\/[A-Za-z]{2}\s*$/,"").trim()} ${nomeEstado} Brasil`.trim(),
      `${cidadeTxt} ${nomeEstado || uf} Brasil`.trim()
    ])];
    for (const consulta of consultas){
      try{
        const resp = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(consulta)}&format=jsonv2&limit=1&countrycodes=br&addressdetails=1&accept-language=pt`);
        if (!resp.ok) continue;
        const arr = await resp.json();
        const r = arr?.[0];
        if (r){
          const f = formatarEnderecoNominatim(r);
          return {nome:f.texto || limpo, uf:f.uf || uf, lat:Number(r.lat), lon:Number(r.lon)};
        }
      }catch(e){ /* tenta a próxima formulação */ }
    }
  }
  const chaveSeed = cidadesConhecidas().find(c => normalizarTexto(c.cidade)===normalizarTexto(cidadeTxt) && (!uf || c.uf===uf));
  if (chaveSeed){
    const coords = COORDS_CIDADE[`${chaveSeed.cidade}|${chaveSeed.uf}`] || null;
    if (coords) return {nome:`${cidadeNome(chaveSeed.cidade)}/${chaveSeed.uf}`, uf:chaveSeed.uf, lat:coords[0], lon:coords[1]};
  }
  const termoCidade = pareceEndereco ? limpo : `${cidadeTxt} ${uf} Brasil`;
  const q = encodeURIComponent(termoCidade);
  const resp = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${q}&count=1&language=pt&format=json`);
  if (!resp.ok) throw new Error("Busca de local indisponível no momento.");
  const json = await resp.json();
  const r = json?.results?.[0];
  if (!r) throw new Error(`Local não encontrado: ${cidadeTxt}. Confira o endereço ou a grafia da cidade.`);
  const ufResolvida = uf || ESTADOS_NOME_UF[normalizarTexto(r.admin1||"")] || "";
  return {nome: ufResolvida ? `${r.name}/${ufResolvida}` : r.name, uf:ufResolvida, lat:r.latitude, lon:r.longitude};
}
function cidadeDoTextoViagem(txt){
  const n = normalizarTexto(txt);
  return cidadesConhecidas()
    .filter(c=> n.includes(normalizarTexto(c.cidade)))
    .sort((a,b)=>normalizarTexto(b.cidade).length - normalizarTexto(a.cidade).length)[0] || null;
}
function haversineKm(a, b){
  const R=6371, rad=x=>x*Math.PI/180;
  const dLat=rad(b.lat-a.lat), dLon=rad(b.lon-a.lon);
  const h=Math.sin(dLat/2)**2 + Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(dLon/2)**2;
  return 2*R*Math.asin(Math.sqrt(h));
}
async function calcularRota(a, b){
  try{
    const resp = await fetch(`https://router.project-osrm.org/route/v1/driving/${a.lon},${a.lat};${b.lon},${b.lat}?overview=full&geometries=geojson&steps=false`);
    if (!resp.ok) throw new Error("Rota indisponível");
    const json = await resp.json();
    const rota = json?.routes?.[0];
    if (!rota) throw new Error("Rota não encontrada");
    return {distKm: rota.distance/1000, durSec: rota.duration, fonte:"Rota rodoviária (OSRM)", geojson: rota.geometry};
  }catch(e){
    const distKm = haversineKm(a,b)*1.3;
    toast("Não foi possível calcular a rota. Exibindo linha reta como estimativa.", "info");
    return {distKm, durSec: distKm/80*3600, fonte:"Estimativa por linha reta corrigida (sem rota online)", geojson: null};
  }
}
function formatarDuracao(seg){
  const h = Math.floor(seg/3600), m = Math.round((seg%3600)/60);
  return h>0 ? `${h}h${m?` ${m}min`:""}` : `${m}min`;
}
function fonteViagem(){ return document.querySelector('input[name="viagem-fonte"]:checked')?.value || "garagem"; }
function preencherOpcoesViagem(){
  const sel = $("#viagem-veiculo"); if (!sel) return;
  const anterior = sel.value;
  sel.innerHTML = veiculos.map(v=>`<option value="${v.id}">${escapeHtml(v.apelido)}${v.principal?" (principal)":""}</option>`).join("") || `<option value="">Nenhum veículo na garagem</option>`;
  if (anterior && [...sel.options].some(o=>o.value===anterior)) sel.value = anterior;
  atualizarBlocosViagem();
}
function atualizarPreviewViagem(){
  const m = obterModeloCascade("viagem");
  const p = $("#viagem-modelo-preview");
  if (!p) return;
  if (m){ p.hidden=false; p.innerHTML = textoModelo(m, {viagem:true}); }
  else p.hidden = true;
}
function atualizarBlocosViagem(){
  const fonte = fonteViagem();
  $("#viagem-fonte-garagem").hidden = fonte !== "garagem";
  $("#viagem-fonte-catalogo").hidden = fonte !== "catalogo";
  $("#viagem-fonte-manual").hidden = fonte !== "manual";
  atualizarPreviewViagem();
  atualizarResumoViagem();
}
function consumoViagem(){
  const fonte = fonteViagem();
  if (fonte === "garagem"){
    const v = veiculos.find(x=>String(x.id)===String($("#viagem-veiculo").value));
    if (!v) throw new Error("Nenhum veículo na garagem. Escolha o modelo no catálogo ou informe manualmente.");
    return {kmGas:v.kmGas, kmEta:v.kmEta, nome:v.apelido, origem:v.origem};
  }
  if (fonte === "catalogo"){
    const m = obterModeloCascade("viagem");
    if (!m) throw new Error("Selecione a marca, o modelo e o ano do veículo.");
    return {kmGas:m.gasolina, kmEta:m.etanol, nome:m.rotulo, origem:"base"};
  }
  const kmEta = parseNum($("#viagem-kme").value);
  return {kmGas:parseNum($("#viagem-kmg").value), kmEta: kmEta>0?kmEta:null, nome:$("#viagem-modelo-livre").value.trim()||"Veículo informado", origem:"manual"};
}
function preencherPrecosViagem(){
  const {uf} = analisarLocalTexto($("#viagem-origem").value);
  const seed = cidadeDoTextoViagem($("#viagem-origem").value);
  const cidade = seed?.cidade;
  const ufEfetiva = seed?.uf || uf;
  if (!cidade || !ufEfetiva) return;
  const pg = precoCidade(cidade, ufEfetiva, "gasolina"), pe = precoCidade(cidade, ufEfetiva, "etanol");
  if (pg) $("#viagem-pg").value = fmtInput(pg.media);
  if (pe) $("#viagem-pe").value = fmtInput(pe.media);
}
function atualizarResumoViagem(){
  const origem = $("#viagem-origem").value.trim(), destino = $("#viagem-destino").value.trim();
  $("#viagem-resumo-titulo").textContent = (origem||"Origem") + " para " + (destino||"destino");
  let nomeVeiculo = "Veículo";
  try{ nomeVeiculo = consumoViagem().nome; }catch(e){}
  const pg=parseNum($("#viagem-pg").value), pe=parseNum($("#viagem-pe").value);
  $("#viagem-resumo-corpo").innerHTML = `<p><b style="color:#fff">${escapeHtml(nomeVeiculo)}</b><br>Gasolina <b style="color:#fff">${brl(pg)}/L</b> · Etanol <b style="color:#fff">${brl(pe)}/L</b> na origem<br>Margem de segurança: ${$("#viagem-margem").value}%</p>`;
}
async function submeterViagem(ev){
  ev.preventDefault(); erro("");
  const btn = $("#btn-calcular-viagem"), status = $("#viagem-status"), resultadoBox = $("#viagem-resultado");
  btn.disabled = true; status.textContent = "Calculando a rota...";
  const sk = document.createElement("div"); sk.className = "skeleton"; sk.setAttribute("aria-hidden","true");
  resultadoBox.innerHTML = ""; resultadoBox.appendChild(sk);
  try{
    const origemTxt = $("#viagem-origem").value.trim(), destinoTxt = $("#viagem-destino").value.trim();
    if (!origemTxt || !destinoTxt) throw new Error("Informe a cidade de partida e o destino.");
    const consumo = consumoViagem();
    if (!(consumo.kmGas>0)) throw new Error("Informe um consumo de gasolina maior que zero.");
    const pg = parseNum($("#viagem-pg").value), pe = parseNum($("#viagem-pe").value);
    if (!(pg>0)) throw new Error("Informe o preço da gasolina na origem.");
    if (consumo.kmEta!=null && !(pe>0)) throw new Error("Informe o preço do etanol na origem ou use só gasolina.");
    const [a, b] = await Promise.all([resolverLocal(origemTxt, "origem"), resolverLocal(destinoTxt, "destino")]);
    if (haversineKm(a,b) < 1) throw new Error("Origem e destino parecem ser o mesmo lugar.");
    const rota = await calcularRota(a,b);
    inicializarMapaViagem();
    if (window.MapaMelhorias && rota.geojson && mapaViagem) MapaMelhorias.mostrarRota(mapaViagem, rota.geojson, {enquadrar:true});
    else if (window.MapaMelhorias && mapaViagem) MapaMelhorias.limparRota(mapaViagem);
    const margem = parseNum($("#viagem-margem").value)||0;
    const fator = 1 + margem/100;
    const litrosGas = rota.distKm/consumo.kmGas, litrosEta = consumo.kmEta? rota.distKm/consumo.kmEta : null;
    const custoGas = litrosGas*pg, custoEta = litrosEta!=null ? litrosEta*pe : null;
    const recomendado = custoEta!=null && custoEta < custoGas ? "Etanol" : "Gasolina";
    const litrosRec = recomendado==="Etanol" ? litrosEta : litrosGas;
    ultimaViagem = {origem:a.nome, ufOrigem:a.uf, destino:b.nome, distKm:rota.distKm, durSec:rota.durSec, fonteRota:rota.fonte,
      veiculo:consumo.nome, kmGas:consumo.kmGas, kmEta:consumo.kmEta, pg, pe, margem,
      litrosGas, litrosEta, custoGas, custoEta, recomendado, litrosRecomendado:litrosRec, criadoEm:new Date().toISOString()};
    const tile = (rot, litros, custo, preco, hot) => litros==null ? "" : `
      <div class="price ${hot?"hot":""}"><span>${rot}</span><b style="font-size:26px">${num(litros*fator,1)} L</b>
      <small>sem margem: ${num(litros,1)} L<br>${brl(preco)}/L · custo com margem: <b style="color:#fff">${brl(custo*fator)}</b></small></div>`;
    $("#viagem-resultado").innerHTML = `
      <div class="hero"><div><small>${escapeHtml(a.nome)} para ${escapeHtml(b.nome)}</small>
        <h2>Você precisa de <em>${num(litrosRec*fator,1)} litros</em> de ${escapeHtml(recomendado.toLowerCase())}</h2>
        <p>Para percorrer ${num(rota.distKm,0)} km em cerca de ${formatarDuracao(rota.durSec)}, abasteça antes de sair. Valor já inclui a margem de ${num(margem,0)}%.</p></div>
        <div class="eco"><b>${num(rota.distKm,0)} km</b><span>distância total · ${formatarDuracao(rota.durSec)}</span></div></div>
      <div class="grid2e" style="margin-bottom:16px">
        ${tile("Gasolina", litrosGas, custoGas, pg, recomendado==="Gasolina")}
        ${tile("Etanol", litrosEta, custoEta, pe, recomendado==="Etanol")}
      </div>
      <div class="card"><h2>Detalhes da viagem</h2>
        <dl class="dl" style="grid-template-columns:1fr 1fr">
          <div><dt>Distância</dt><dd>${num(rota.distKm,0)} km</dd></div>
          <div><dt>Tempo estimado</dt><dd>${formatarDuracao(rota.durSec)}</dd></div>
          <div><dt>Veículo</dt><dd style="font-size:14px">${escapeHtml(consumo.nome)}</dd></div>
          <div><dt>Consumo gasolina</dt><dd>${num(consumo.kmGas,1)} km/L</dd></div>
          <div><dt>Consumo etanol</dt><dd>${consumo.kmEta?num(consumo.kmEta,1)+" km/L":"-"}</dd></div>
          <div><dt>Fonte da rota</dt><dd style="font-size:14px">${escapeHtml(rota.fonte)}</dd></div>
        </dl>
        <p class="mini">Custo estimado na origem: gasolina ${brl(custoGas*fator)}${custoEta!=null?` · etanol ${brl(custoEta*fator)}`:""}. Consumo médio ponderado do veículo; releve trânsito, carga e velocidade.</p>
      </div>
      <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;margin-top:16px">
        <button class="btn imp" type="button" id="btn-salvar-viagem">Salvar viagem no histórico</button>
        <button class="btn imp" type="button" id="btn-navegar-viagem">Navegar com GPS</button>
        <a href="#calcular" style="font-weight:700;color:var(--imp);padding:12px 6px">Comparar etanol e gasolina</a>
      </div>`;
    const btnNav = $("#btn-navegar-viagem");
    if (btnNav) btnNav.addEventListener("click", async ()=>{
      const status = $("#viagem-status");
      try{
        inicializarMapaViagem();
        if (!window.NavegacaoGPS || !mapaViagem) throw new Error("Navegação indisponível neste navegador.");
        let dest = locaisSelecionados.destino;
        if (!dest || dest.lat == null) dest = await resolverLocal($("#viagem-destino").value.trim(), "destino");
        if (!dest || dest.lat == null) throw new Error("Defina o destino no mapa ou escolha uma sugestão.");
        status.textContent = "Iniciando navegação…";
        await NavegacaoGPS.iniciarRota({lat:dest.lat, lon:dest.lon, nome:dest.nome || "Destino"});
        status.textContent = "Navegação ativa. O painel do GPS aparece sobre o mapa.";
        document.getElementById("viagem-mapa")?.scrollIntoView({behavior:"smooth", block:"center"});
      }catch(e){ status.textContent = e.message || "Não foi possível iniciar a navegação."; }
    });
    status.textContent = "Viagem calculada.";
    $("#viagem-resultado").scrollIntoView({behavior:"smooth", block:"start"});
  }catch(e){
    status.textContent = "";
    erro(e instanceof TypeError ? "Sem conexão com a internet para localizar os endereços. Use o GPS, toque no mapa ou escolha uma cidade da base (ex.: Manaus/AM)." : (e.message || "Não foi possível calcular a viagem."));
  }finally{
    sk.remove(); btn.disabled = false;
  }
}
function definirLocalViagem(campo, local){
  const texto = local.nome || local.texto || `${local.lat}, ${local.lon}`;
  locaisSelecionados[campo] = {...local, texto, nome:local.nome || texto};
  $(`#viagem-${campo}`).value = texto;
  if (campo === "origem") preencherPrecosViagem();
  atualizarResumoViagem();
  atualizarMarcadoresMapa();
  if (window.MapaMelhorias && mapaViagem) MapaMelhorias.limparRota(mapaViagem);
}
async function enderecoReverso(lat, lon){
  const resp = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}&zoom=18&addressdetails=1&accept-language=pt`);
  if (!resp.ok) throw new Error("sem endereço reverso");
  const j = await resp.json();
  const f = formatarEnderecoNominatim(j);
  return {texto:f.texto || `${lat.toFixed(5)}, ${lon.toFixed(5)}`, uf:f.uf || ""};
}
function usarMinhaLocalizacaoViagem(campo){
  const status = $("#viagem-status");
  if (!navigator.geolocation){ status.textContent = "Geolocalização não disponível neste navegador."; return; }
  status.textContent = "Obtendo sua localização...";
  navigator.geolocation.getCurrentPosition(async pos=>{
    const {latitude:lat, longitude:lon} = pos.coords;
    let texto = "", uf = "";
    try{
      const rev = await enderecoReverso(lat, lon);
      texto = rev.texto; uf = rev.uf;
    }catch(e){
      const chave = cidadeMaisProxima(lat, lon);
      if (chave){ const [c, u] = chave.split("|"); texto = `${cidadeNome(c)}/${u}`; uf = u; }
      else texto = `${lat.toFixed(5)}, ${lon.toFixed(5)}`;
    }
    if (campo === "origem") viagemOrigemGPS = {texto, nome:texto, uf, lat, lon};
    definirLocalViagem(campo, {nome:texto, uf, lat, lon});
    status.textContent = (campo === "origem" ? "Origem" : "Destino") + " definida pela sua localização precisa.";
  }, ()=>{ status.textContent = "Não foi possível obter sua localização. Digite o endereço ou toque no mapa."; });
}
async function buscarSugestoesViagem(texto){
  const q = encodeURIComponent(/brasil/i.test(texto) ? texto : texto + ", Brasil");
  const resp = await fetch(`https://nominatim.openstreetmap.org/search?q=${q}&format=jsonv2&limit=6&countrycodes=br&addressdetails=1&accept-language=pt`);
  if (!resp.ok) throw new Error("Busca indisponível");
  const arr = await resp.json();
  return (arr||[]).map(r=>{
    const f = formatarEnderecoNominatim(r);
    return {nome:f.texto || r.display_name, completo:r.display_name, uf:f.uf || "", lat:Number(r.lat), lon:Number(r.lon)};
  });
}
function ligarAutocompleteViagem(campo){
  const input = $(`#viagem-${campo}`), caixa = $(`#viagem-${campo}-sugestoes`);
  if (!input || !caixa) return;
  let timer = null, itens = [], selecionado = -1;
  const fechar = ()=>{ caixa.classList.remove("on"); caixa.innerHTML=""; selecionado=-1; };
  input.addEventListener("input", ()=>{
    if (locaisSelecionados[campo]) locaisSelecionados[campo] = null;
    if (campo === "origem") preencherPrecosViagem();
    atualizarResumoViagem();
    clearTimeout(timer);
    const texto = input.value.trim();
    if (texto.length < 3){ fechar(); return; }
    timer = setTimeout(async ()=>{
      let semRede = false;
      try{
        itens = await buscarSugestoesViagem(texto);
      }catch(e){ itens = []; semRede = e instanceof TypeError; toast("Não encontramos esse endereço. Tente outro termo ou clique no mapa.", "error"); }
      selecionado = -1;
      caixa.innerHTML = itens.length
        ? itens.map((it,i)=>`<button type="button" role="option" data-idx="${i}">${escapeHtml(it.nome)}<small>${escapeHtml(it.completo)}</small></button>`).join("")
        : `<button type="button" disabled>${semRede ? "Sem internet para buscar sugestões. Digite a cidade completa." : `Nenhum endereço encontrado para "${escapeHtml(texto)}"`}</button>`;
      caixa.classList.add("on");
    }, 350);
  });
  caixa.addEventListener("click", ev=>{
    const btn = ev.target.closest("button[data-idx]");
    if (!btn) return;
    const it = itens[Number(btn.dataset.idx)];
    if (it) definirLocalViagem(campo, it);
    fechar();
  });
  input.addEventListener("keydown", ev=>{
    const botoes = [...caixa.querySelectorAll("button[data-idx]")];
    if (ev.key === "Escape"){ fechar(); return; }
    if (!caixa.classList.contains("on") || !botoes.length) return;
    if (ev.key === "ArrowDown" || ev.key === "ArrowUp"){
      ev.preventDefault();
      selecionado = ev.key === "ArrowDown" ? Math.min(selecionado+1, botoes.length-1) : Math.max(selecionado-1, 0);
      botoes.forEach((b,i)=>b.classList.toggle("sel", i===selecionado));
    } else if (ev.key === "Enter"){
      const alvo = botoes[selecionado] || botoes[0];
      if (alvo){ ev.preventDefault(); alvo.click(); }
    }
  });
  document.addEventListener("click", ev=>{
    if (!ev.target.closest(".loc-wrap")) fechar();
  });
}
function atualizarMarcadoresMapa(){
  if (!mapaViagem || !window.L) return;
  for (const k of Object.keys(marcadoresViagem)){ if (marcadoresViagem[k]) mapaViagem.removeLayer(marcadoresViagem[k]); }
  marcadoresViagem = {};
  if (locaisSelecionados.origem) marcadoresViagem.origem = L.circleMarker([locaisSelecionados.origem.lat, locaisSelecionados.origem.lon], {color:"#FF8C1A", radius:9, weight:2, fillColor:"#FF8C1A", fillOpacity:.85}).addTo(mapaViagem).bindPopup("Origem: " + escapeHtml(locaisSelecionados.origem.nome||""));
  if (locaisSelecionados.destino) marcadoresViagem.destino = L.circleMarker([locaisSelecionados.destino.lat, locaisSelecionados.destino.lon], {color:"#CDCFCC", radius:9, weight:2, fillColor:"#CDCFCC", fillOpacity:.85}).addTo(mapaViagem).bindPopup("Destino: " + escapeHtml(locaisSelecionados.destino.nome||""));
}
function inicializarMapaViagem(){
  const div = $("#viagem-mapa");
  if (!div || mapaViagem) return;
  if (!window.L){
    div.innerHTML = `<p class="mini" style="padding:16px">Mapa indisponível agora. Digite o endereço ou use o GPS.</p>`;
    return;
  }
  div.innerHTML = "";
  const coordsPerfil = COORDS_CIDADE[`${perfil.cidade}|${perfil.uf}`] || [-23.5505,-46.6333];
  mapaViagem = L.map("viagem-mapa").setView(coordsPerfil, 11);
  const camada = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {maxZoom:19, attribution:"OpenStreetMap"});
  camada.on("tileerror", ()=>{ const a=$("#viagem-mapa-aviso"); if (a){ a.hidden=false; a.textContent="Sem internet, o mapa de fundo não carrega. Você ainda pode usar a digitação ou o GPS."; } });
  camada.addTo(mapaViagem);
  if (window.MapaMelhorias) MapaMelhorias.instalar(mapaViagem, L);
  if (window.NavegacaoGPS) NavegacaoGPS.instalar(mapaViagem, L);
  mapaViagem.on("click", async ev=>{
    const {lat, lng} = ev.latlng;
    const campo = viagemAlvoAtivo;
    const status = $("#viagem-status");
    status.textContent = "Buscando o endereço do ponto clicado...";
    let texto = `${lat.toFixed(5)}, ${lng.toFixed(5)}`, uf = "";
    try{
      const rev = await enderecoReverso(lat, lng);
      texto = rev.texto; uf = rev.uf;
    }catch(e){}
    definirLocalViagem(campo, {nome:texto, uf, lat, lon:lng});
    status.textContent = (campo === "origem" ? "Origem" : "Destino") + " definido no mapa: " + texto;
  });
  atualizarMarcadoresMapa();
  setTimeout(()=>{ try{ mapaViagem.invalidateSize(); }catch(e){} }, 200);
}

/* ============ Simulador ============ */
function aplicarVeiculoNoSimulador(){
  const v = veiculos.find(x=>String(x.id)===String($("#sim-veiculo").value));
  if (v){ $("#sim-kmg").value=fmtInput(v.kmGas); $("#sim-kme").value=fmtInput(v.kmEta); }
  atualizarSimulador();
}
function atualizarSimulador(){
  const sel = $("#sim-veiculo");
  if (!sel) return;
  const kmg=parseNum($("#sim-kmg").value), kme=parseNum($("#sim-kme").value), pg=parseNum($("#sim-pg").value), pe=parseNum($("#sim-pe").value);
  const kmMes=parseNum($("#sim-km").value), temp=parseNum($("#sim-temp").value);
  const kmMesVal = Number.isFinite(kmMes) && kmMes>=0 ? kmMes : 1000;
  const tempVal = Number.isFinite(temp) ? temp : 25;
  document.querySelector('label[for="sim-km"] .val').textContent = `${num(kmMesVal,0)} km`;
  document.querySelector('label[for="sim-temp"] .val').textContent = `${num(tempVal,0)} °C`;
  const box = $("#sim-resultado"), graf = $("#sim-grafico");
  if (!(kmg>0&&kme>0&&pg>0&&pe>0)){
    box.innerHTML = `<div class="card vazio"><h3>Preencha os parâmetros</h3><p>Informe consumo e preços para ver a simulação.</p></div>`; graf.innerHTML=""; return;
  }
  const calc = calcular(pg,pe,kmg,kme,tempVal), proj = projetar(calc, kmMesVal);
  box.innerHTML = `
    <div class="card" style="background:radial-gradient(420px 200px at 90% 0%,rgba(255,140,26,.16),transparent 60%),var(--card);border-color:rgba(255,140,26,.4)">
      <small style="color:var(--mut);font-weight:800;letter-spacing:.1em">MELHOR OPÇÃO</small>
      <div class="headrow" style="align-items:center"><h2 style="font-size:34px;margin:6px 0;color:${calc.empate?"#fff":"var(--imp)"}">${escapeHtml(calc.recomendado)}</h2>
      <div class="eco"><b style="font-size:30px">${brl(proj.economiaMensal)}</b><span>economia /mês · ${brl(proj.economiaAnual)}/ano</span></div></div>
      <div class="sim-out">
        <div class="price ${calc.recomendado==="Etanol"?"hot":""}" style="padding:15px"><span>Etanol</span><b style="font-size:24px">${brl(proj.mensalEtanol)}<span style="font-size:13px;color:var(--mut)">/mês</span></b><small>${brl(proj.mensalEtanol*12)}/ano</small></div>
        <div class="price ${calc.recomendado==="Gasolina"?"hot":""}" style="padding:15px"><span>Gasolina</span><b style="font-size:24px">${brl(proj.mensalGasolina)}<span style="font-size:13px;color:var(--mut)">/mês</span></b><small>${brl(proj.mensalGasolina*12)}/ano</small></div>
      </div>
      <p class="mini">O etanol compensa enquanto custar até ${brl(calc.precoEquilibrio)}/L (hoje: ${brl(pe)}/L).</p>
    </div>`;
  // grafico sensibilidade
  const f=fatorFrio(tempVal), kmeAj=kme*f;
  const custosG = pg/kmg*kmMesVal;
  const pMin=pe*0.7, pMax=pe*1.3;
  const cMin=(pMin/kmeAj)*kmMesVal, cMax=(pMax/kmeAj)*kmMesVal;
  const lo=Math.min(cMin,custosG)*0.92, hi=Math.max(cMax,custosG)*1.08;
  const X=p=>40+((p-pMin)/(pMax-pMin))*460, Y=c=>125-((c-lo)/(hi-lo))*95;
  graf.innerHTML = `<svg viewBox="0 0 520 150" width="100%" height="150" role="img" aria-label="Custo mensal do etanol conforme o preço comparado à gasolina"><title>Projeção de economia mensal e anual</title><desc>Custo mensal do etanol em diferentes preços comparado ao custo da gasolina, com projeção de economia mensal e anual.</desc>
    <line x1="40" y1="125" x2="500" y2="125" stroke="#3a3d44"/><line x1="40" y1="30" x2="500" y2="30" stroke="#3a3d44"/>
    <line x1="40" y1="${Y(custosG)}" x2="500" y2="${Y(custosG)}" stroke="#CDCFCC" stroke-width="2.5"/>
    <line x1="40" y1="${Y(cMin)}" x2="500" y2="${Y(cMax)}" stroke="#FF8C1A" stroke-width="3"/>
    <circle cx="${X(calc.precoEquilibrio)}" cy="${Y(custosG)}" r="6" fill="#FF8C1A"/>
    <text x="40" y="144" fill="#8f918d" font-size="11">${brl(pMin)}</text><text x="455" y="144" fill="#8f918d" font-size="11">${brl(pMax)}</text>
    <text x="${Math.min(430,X(calc.precoEquilibrio)+8)}" y="${Math.max(20,Y(custosG)-10)}" fill="#FF8C1A" font-size="12" font-weight="bold">cruza aqui</text></svg>`;
}
function normalizarSimulador(){
  const kmEl = $("#sim-km"), tempEl = $("#sim-temp");
  const km = parseNum(kmEl.value);
  if (!Number.isFinite(km) || km < 0) kmEl.value = 1000;
  const temp = parseNum(tempEl.value);
  tempEl.value = Number.isFinite(temp) ? Math.round(Math.max(0, Math.min(40, temp))) : 25;
  atualizarSimulador();
}

/* ============ Histórico ============ */
function consultasFiltradas(){
  const busca = ($("#hist-busca").value||"").toLowerCase();
  const filtro = $("#hist-filtro").value;
  return consultas.filter(c=>{
    if (filtro && c.recomendado!==filtro) return false;
    if (busca && !`${c.cidade} ${c.uf} ${c.veiculoNome||""}`.toLowerCase().includes(busca)) return false;
    return true;
  });
}
function renderizarHistorico(){
  const lista = consultasFiltradas();
  $("#hist-sub").textContent = `${consultas.length} consulta${consultas.length===1?"":"s"} salvas neste dispositivo. Nada sai do aparelho.`;
  $("#hist-lista").innerHTML = lista.length ? `
    <table><tr><th>Data</th><th>Local</th><th>Veículo</th><th>Resultado</th><th class="num">Relação</th><th class="num">Limite</th><th class="num">Temp.</th><th><span class="sr-only">Ações</span></th></tr>
    ${lista.map(c=>`<tr><td>${dataBr(c.criadoEm)}</td><td>${escapeHtml(cidadeNome(c.cidade))}/${escapeHtml(c.uf)}</td><td>${escapeHtml(c.veiculoNome||"Veículo maior")}</td>
      <td><span class="tag ${c.recomendado==="Etanol"?"":"neutral"}">${escapeHtml(c.recomendado)}</span></td>
      <td class="num">${c.relacao!=null?num(c.relacao):"-"}</td><td class="num">${c.limite!=null?num(c.limite):"-"}</td><td class="num">${c.temperatura!=null?num(c.temperatura,0)+" °C":"-"}</td>
      <td style="white-space:nowrap"><a href="#resultado" data-abrir="${c.id}">Abrir</a> · <button type="button" data-excluir-consulta="${c.id}" style="background:none;border:0;color:#ff9c86;cursor:pointer;font-weight:700">Excluir</button></td></tr>`).join("")}</table>`
    : `<div class="vazio"><h3>${consultas.length?"Nada encontrado":"Seu histórico está vazio"}</h3><p>${consultas.length?"Nenhuma consulta combina com os filtros aplicados.":"Nenhuma consulta salva ainda. Faça seu primeiro cálculo para comparar etanol e gasolina."}</p><a class="btn imp" href="#calcular">Calcular agora</a></div>`;
}
async function exportarCSV(){
  const lista = consultasFiltradas();
  if (!lista.length){ erro("Não há consultas para exportar."); return; }
  const linhas = [["data","cidade","uf","veiculo","resultado","relacao","limite","temperatura","preco_gasolina","preco_etanol","custo100_gasolina","custo100_etanol"]];
  for (const c of lista){
    const r=c.resultado||{};
    linhas.push([new Date(c.criadoEm).toISOString(), c.cidade, c.uf, c.veiculoNome||"", c.recomendado, c.relacao??"", c.limite??"", c.temperatura??"", r.precos?.gasolina??"", r.precos?.etanol??"", r.calculo?.custo100Gasolina??"", r.calculo?.custo100Etanol??""]);
  }
  const celula = v => { let s = String(v); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return `"${s.replace(/"/g,'""')}"`; };
  download("historico-combustivel.csv", "\ufeff" + linhas.map(l=>l.map(celula).join(";")).join("\n"), "text/csv;charset=utf-8");
}

/* ============ Contas locais: criar conta, entrar, finalizar sessão, excluir conta ============ */
let contaAtual = null;
const CONTAS_DB = "combustivel-contas";
let contasPromise = null, contasMem = null;
function abrirContas(){
  if (contasPromise) return contasPromise;
  contasPromise = new Promise(res=>{
    try{
      const req = indexedDB.open(CONTAS_DB, 1);
      req.onupgradeneeded = ()=>{ if (!req.result.objectStoreNames.contains("contas")) req.result.createObjectStore("contas", {keyPath:"email"}); };
      req.onsuccess = ()=>res(req.result);
      req.onerror = ()=>{ contasMem = new Map(); res(null); };
    }catch(e){ contasMem = new Map(); res(null); }
  });
  return contasPromise;
}
async function contaGet(email){
  const d = await abrirContas();
  if (!d) return contasMem.get(email) || null;
  return new Promise((res,rej)=>{ const r=d.transaction("contas").objectStore("contas").get(email); r.onsuccess=()=>res(r.result||null); r.onerror=()=>rej(r.error); });
}
async function contaPut(c){
  const d = await abrirContas();
  if (!d){ contasMem.set(c.email, c); return true; }
  return new Promise((res,rej)=>{ const t=d.transaction("contas","readwrite"); t.objectStore("contas").put(c); t.oncomplete=()=>res(true); t.onerror=()=>rej(t.error); });
}
async function contaDel(email){
  const d = await abrirContas();
  if (!d){ contasMem.delete(email); return true; }
  return new Promise((res,rej)=>{ const t=d.transaction("contas","readwrite"); t.objectStore("contas").delete(email); t.oncomplete=()=>res(true); t.onerror=()=>rej(t.error); });
}
function hashLocal(texto){
  let h = 5381; for (const ch of texto) h = ((h*33) ^ ch.charCodeAt(0)) >>> 0;
  return "local:" + h.toString(16);
}
async function hashSha256(texto){
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(texto));
  return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,"0")).join("");
}
async function hashTexto(texto){
  try{
    if (window.crypto?.subtle) return await hashSha256(texto);
  }catch(e){}
  return hashLocal(texto);
}
function comparaHash(a, b){
  const s1 = String(a ?? ""), s2 = String(b ?? "");
  let dif = s1.length ^ s2.length;
  const n = Math.max(s1.length, s2.length);
  for (let i = 0; i < n; i++) dif |= (s1.charCodeAt(i) || 0) ^ (s2.charCodeAt(i) || 0);
  return dif === 0;
}
async function senhaConfere(conta, senha){
  const texto = conta.salt + "::" + senha;
  const candidatos = [hashLocal(texto)];
  try{ if (window.crypto?.subtle) candidatos.unshift(await hashSha256(texto)); }catch(e){}
  return candidatos.some(h => comparaHash(h, conta.senhaHash));
}
const bancoDaConta = email => "combustivel-u-" + email;
async function fecharBanco(){ if (dbPromise){ try{ (await dbPromise).close(); }catch(e){} } dbPromise = null; }
async function trocarBanco(email){
  await fecharBanco();
  DB_NAME = bancoDaConta(email);
  for (const k of Object.keys(MEM)) delete MEM[k];
  memSeq = 1; usarMemoria = false;
}
function apagarBanco(nome){
  return new Promise(res=>{ try{ const r=indexedDB.deleteDatabase(nome); r.onsuccess=r.onerror=r.onblocked=()=>res(); }catch(e){ res(); } });
}

function mostrarLogin(modo="entrar"){
  setAbaLogin(modo);
  $("#regiao-onb").classList.remove("on");
  $("#entrar").classList.add("on");
  setTimeout(()=>$("#la-email").focus(), 50);
}
function esconderLogin(){ $("#entrar").classList.remove("on"); }
function setAbaLogin(modo){
  const criar = modo === "criar";
  $("#form-entrar").dataset.modo = modo;
  $("#aba-entrar").classList.toggle("on", !criar);
  $("#aba-criar").classList.toggle("on", criar);
  $("#campo-nome").hidden = !criar; $("#campo-senha2").hidden = !criar;
  $("#entrar-titulo").textContent = criar ? "Criar sua conta" : "Entrar na sua conta";
  $("#btn-auth").textContent = criar ? "Criar conta" : "Entrar";
  $("#la-senha").autocomplete = criar ? "new-password" : "current-password";
  $("#la-erro").hidden = true;
}
let autenticacaoLigada = false;
function ligarAutenticacao(){
  if (autenticacaoLigada) return;
  autenticacaoLigada = true;
  $("#aba-entrar").addEventListener("click", ()=>setAbaLogin("entrar"));
  $("#aba-criar").addEventListener("click", ()=>setAbaLogin("criar"));
  $("#btn-fechar-entrar").addEventListener("click", ()=>{ esconderLogin(); location.hash = "#painel"; mostrarTela(); });
  document.addEventListener("click", ev=>{ if (!contaAtual && ev.target.closest("#btn-entrar-painel")) mostrarLogin("entrar"); });
  $("#form-entrar").addEventListener("submit", enviarAuth);
  $("#btn-onb-continuar").addEventListener("click", confirmarRegiaoOnboarding);
  $("#btn-onb-gps").addEventListener("click", usarGPSNaOnboarding);
  $("#btn-onb-sair").addEventListener("click", finalizarSessao);
}
async function enviarAuth(ev){
  ev.preventDefault();
  const modo = $("#form-entrar").dataset.modo || "entrar";
  const email = $("#la-email").value.trim().toLowerCase();
  const senha = $("#la-senha").value;
  const erroEl = $("#la-erro");
  const mostrar = m => { erroEl.textContent = m; erroEl.hidden = false; };
  erroEl.hidden = true;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return mostrar("Informe um e-mail válido.");
  if (senha.length < 6) return mostrar("A senha precisa ter pelo menos 6 caracteres.");
  try{
    if (modo === "criar"){
      const nome = $("#la-nome").value.trim();
      if (!nome) return mostrar("Informe seu nome.");
      if ($("#la-senha2").value !== senha) return mostrar("As senhas não coincidem.");
      if (await contaGet(email)) return mostrar("Já existe uma conta com este e-mail. Use a aba Entrar.");
      const salt = [...crypto.getRandomValues(new Uint8Array(16))].map(b=>b.toString(16).padStart(2,"0")).join("");
      const conta = {email, nome, salt, senhaHash: await hashTexto(salt+"::"+senha), criadoEm: new Date().toISOString()};
      await contaPut(conta);
      await entrarNoApp(conta);
    } else {
      const conta = await contaGet(email);
      if (!conta || !(await senhaConfere(conta, senha))) return mostrar("E-mail ou senha incorretos.");
      await entrarNoApp(conta);
    }
  }catch(e){ mostrar("Não foi possível acessar a conta neste navegador: " + (e.message || e)); }
}
async function prepararDados(){
  try{ await seedIfEmpty(); await carregar(); }
  catch(e){
    console.warn("IndexedDB indisponível, usando memória nesta sessão:", e);
    usarMemoria = true;
    try{ await seedIfEmpty(); await carregar(); }catch(e2){ console.error(e2); }
    const aviso = document.querySelector(".storage");
    if (aviso) aviso.innerHTML = "<b>Modo sem armazenamento</b>Seu navegador bloqueou o banco local. Os dados ficam só nesta aba e somem ao fechá-la.";
  }
}
function exigirRegiao(){
  const falta = !perfil.cidade || !perfil.uf;
  $("#regiao-onb").classList.toggle("on", falta);
  if (falta) setTimeout(()=>$("#onb-cidade").focus(), 50);
}
async function entrarNoApp(conta){
  contaAtual = {email:conta.email, nome:conta.nome, criadoEm:conta.criadoEm};
  await trocarBanco(conta.email);
  await prepararDados();
  iniciarTelasComDados();
  $("#la-senha").value = ""; $("#la-senha2").value = "";
  esconderLogin();
  mostrarTela();
  exigirRegiao();
}
function iniciarTelasComDados(){
  const chave = perfil.cidade ? `${perfil.cidade}|${perfil.uf}` : "";
  preencherCidades($("#calc-cidade"), chave);
  preencherCidades($("#precos-cidade"), chave);
  preencherCidades($("#pf-cidade"), chave);
  const onb = $("#onb-cidade"); preencherCidades(onb, chave);
  if (!chave) onb.insertAdjacentHTML("afterbegin", '<option value="" selected>Selecione sua cidade…</option>');
  $("#pf-nome").value = perfil.nome || ""; $("#pf-km").value = perfil.kmMes || 1000;
  locaisSelecionados = {origem:null, destino:null};
  ultimaViagem = null; viagemOrigemGPS = null;
  preencherOpcoesVeiculos();
  if (chave){
    ultimoPadraoOrigem = null;
    sincronizarRegiao();
    void atualizarTemperaturaAutomatica(false); void usarTemperaturaNoSimulador(false);
  } else {
    preencherPrecosCalc(); renderizarPainel(); renderizarPrecos(); renderizarHistorico();
  }
  renderizarVeiculos(); renderizarPerfil();
}
async function confirmarRegiaoOnboarding(){
  const msg = $("#onb-msg"), v = $("#onb-cidade").value;
  if (!v){ msg.hidden = false; msg.textContent = "Escolha a sua cidade para continuar."; return; }
  const [c,u] = v.split("|");
  await definirRegiao(c, u);
  msg.hidden = true;
  $("#regiao-onb").classList.remove("on");
  mostrarTela();
}
function usarGPSNaOnboarding(){
  const msg = $("#onb-msg"); msg.hidden = false; msg.textContent = "Obtendo sua localização...";
  if (!navigator.geolocation){ msg.textContent = "Geolocalização indisponível. Escolha na lista."; return; }
  navigator.geolocation.getCurrentPosition(pos=>{
    const chave = cidadeMaisProxima(pos.coords.latitude, pos.coords.longitude);
    if (chave && $("#onb-cidade").querySelector(`option[value="${chave}"]`)){
      $("#onb-cidade").value = chave; void confirmarRegiaoOnboarding();
    } else msg.textContent = "Você está longe das cidades da base. Escolha na lista.";
  }, ()=>{ msg.textContent = "Não foi possível obter sua localização. Escolha na lista."; });
}
async function finalizarSessao(){
  contaAtual = null;
  await fecharBanco();
  perfil = {nome:"", cidade:"", uf:"", kmMes:1000};
  veiculos = []; consultas = []; ultimoResultadoId = null; ultimaViagem = null;
  location.hash = "#painel"; mostrarTela();
}

/* ============ Perfil e conta ============ */
function renderizarPerfil(){
  const nome = perfil.nome || contaAtual?.nome || "Motorista";
  $("#perfil-avatar").textContent = nome.charAt(0).toUpperCase();
  $("#perfil-nome-titulo").textContent = nome;
  $("#perfil-meta").textContent = perfil.cidade ? `${cidadeNome(perfil.cidade)}/${perfil.uf} · ${num(perfil.kmMes,0)} km/mês` : "Região não escolhida";
  $("#perfil-stats").innerHTML =
    `<span><b>${veiculos.length}</b> veículo(s)</span>` +
    `<span><b>${consultas.length}</b> consulta(s)</span>` +
    `<span>Conta criada em <b>${contaAtual?.criadoEm ? dataBr(contaAtual.criadoEm) : "-"}</b></span>` +
    `<span>E-mail <b>${escapeHtml(contaAtual?.email || "-")}</b></span>`;
  atualizarTopo(nome, contaAtual?.email);
}
function atualizarTopo(nome, email){
  const btn = $("#btn-perfil-top");
  fecharMenuConta();
  if (!nome){
    btn.classList.add("guest");
    $("#top-nome").textContent = "Entrar";
    $("#top-email").textContent = "";
    $("#top-avatar").textContent = "?";
    btn.setAttribute("aria-haspopup","false");
    return;
  }
  btn.classList.remove("guest");
  btn.setAttribute("aria-haspopup","menu");
  const primeiro = nome.trim().split(" ")[0] || "Motorista";
  $("#top-nome").textContent = primeiro;
  $("#top-email").textContent = email || "";
  $("#top-avatar").textContent = primeiro.charAt(0).toUpperCase();
  $("#menu-nome").textContent = nome.trim() || primeiro;
  $("#menu-email").textContent = email || "";
}
function fecharMenuConta(){
  $("#acct-menu").classList.remove("on");
  $("#btn-perfil-top").setAttribute("aria-expanded","false");
}
async function resetarTudo(){
  await dbClear("consultas"); await dbClear("veiculos"); await dbClear("perfil"); await dbClear("clima");
  consultas = []; veiculos = []; ultimoResultadoId = null; ultimaViagem = null;
  perfil = {nome:contaAtual?.nome || "", cidade:"", uf:"", kmMes:1000};
  await seedIfEmpty(); await carregar();
  iniciarTelasComDados();
  $("#confirmar-exclusao").value = "";
  exigirRegiao();
}
async function apagarTudo(){
  if (!confirm("Apagar veículos, histórico e a região desta conta? A conta continua existindo. Esta ação não pode ser desfeita.")) return;
  await resetarTudo(); location.hash = "#painel";
}
async function excluirConta(){
  const msg = $("#perfil-msg");
  const mostrar = m => { msg.hidden = false; msg.textContent = m; };
  if ($("#confirmar-exclusao").value.trim().toUpperCase() !== "EXCLUIR"){
    mostrar("Digite EXCLUIR no campo acima para confirmar a exclusão da conta.");
    $("#confirmar-exclusao").focus(); return;
  }
  const email = contaAtual?.email;
  const conta = email ? await contaGet(email) : null;
  if (!conta || !(await senhaConfere(conta, $("#confirmar-senha-exclusao").value))){
    mostrar("Senha incorreta. Digite a senha da sua conta para excluí-la."); return;
  }
  if (!confirm("Excluir a conta, o perfil, os veículos e o histórico? Não pode ser desfeito.")) return;
  await finalizarSessao();
  await apagarBanco(bancoDaConta(email));
  await contaDel(email);
  $("#confirmar-exclusao").value = ""; $("#confirmar-senha-exclusao").value = ""; msg.hidden = true;
  location.hash = "#painel"; mostrarTela();
}

/* ============ Ajustes ============ */
async function exportarBackup(){
  const dados = {exportadoEm:new Date().toISOString(), perfil, veiculos, consultas, precos:precosDB, postos:postosDB};
  download("backup-combustivel.json", JSON.stringify(dados,null,2), "application/json");
}

/* ============ Roteamento ============ */
const TITULOS = {painel:"Visão geral", calcular:"Nova consulta", resultado:"Resultado", veiculos:"Garagem", "veiculo-form":"Veículo", precos:"Preços ANP (local)", simulador:"Simulação", viagem:"Viagem", historico:"Histórico local", perfil:"Meu perfil", ajustes:"Configurações"};
function mostrarTela(){
  let id = (location.hash||"#painel").slice(1) || "painel";
  if (!document.getElementById(id)) id = "painel";
  // sem conta: só a página principal fica aberta; as demais pedem para entrar
  if (!contaAtual && id !== "painel"){ id = "painel"; mostrarLogin("entrar"); }
  document.querySelectorAll(".screen").forEach(s=>s.classList.toggle("on", s.id===id));
  document.querySelectorAll("[data-s]").forEach(a=>{
    const on = a.dataset.s===id || (id==="veiculo-form" && a.dataset.s==="veiculos");
    a.classList.toggle("on", on); a.classList.toggle("ativo", on);
    if (on) a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current");
  });
  $("#crumb").textContent = TITULOS[id] || "";
  erro("");
  window.scrollTo(0,0);
  if (id==="resultado"){
    const c = consultas.find(x=>String(x.id)===String(ultimoResultadoId)) || consultas[0] || null;
    renderizarResultado(c);
  }
  if (id==="historico") renderizarHistorico();
  if (id==="veiculos") renderizarVeiculos();
  if (id==="precos") renderizarPrecos();
  if (id==="simulador") atualizarSimulador();
  if (id==="painel") renderizarPainel();
  if (id==="perfil") renderizarPerfil();
  if (id==="viagem"){ atualizarBlocosViagem(); inicializarMapaViagem(); }
}

/* ============ Inicialização ============ */
async function carregar(){
  perfil = (await dbGet("perfil","eu")) || perfil;
  veiculos = (await dbAll("veiculos")).sort((a,b)=>a.id-b.id);
  consultas = (await dbAll("consultas")).sort((a,b)=>b.id-a.id);
  precosDB = await dbAll("precos");
  postosDB = await dbAll("postos");
  ultimoResultadoId = consultas[0]?.id ?? null;
}
async function init(){
  await abrirContas();
  ligarAutenticacao();
  // catálogo de modelos (selects agrupados por marca)
  montarCascade("calc", ()=>{ atualizarPreviewCalc(); atualizarResumoCalc(); });
  montarCascade("vf", atualizarPreviaModelo);
  montarCascade("viagem", ()=>{ atualizarPreviewViagem(); atualizarResumoViagem(); });
  // eventos calcular
  document.querySelectorAll('input[name="calc-tipo"]').forEach(r=>r.addEventListener("change", atualizarBlocosCalc));
  $("#calc-veiculo").addEventListener("change", ()=>{ atualizarBlocosCalc(); });
  $("#calc-cidade").addEventListener("change", ()=>{ const [c,u]=$("#calc-cidade").value.split("|"); definirRegiao(c,u); });
  $("#calc-pg").addEventListener("input", atualizarResumoCalc);
  $("#calc-pe").addEventListener("input", atualizarResumoCalc);
  $("#calc-temp").addEventListener("input", e=>{
    $("#calc-temp-saida").textContent = `${e.target.value} °C`;
    temperaturaFonteCalc = "manual";
    $("#calc-temp-status").textContent = "Temperatura manual: ajuste quando quiser ou toque em buscar automática.";
  });
  document.querySelectorAll('input[name="calc-fonte"]').forEach(r=>r.addEventListener("change", atualizarBlocosCalc));
  $("#btn-atualizar-temp").addEventListener("click", ()=>atualizarTemperaturaAutomatica(true));
  $("#btn-geo").addEventListener("click", usarMinhaLocalizacao);
  $("#form-calc").addEventListener("submit", submeterCalculo);
  // viagem
  $("#form-viagem").addEventListener("submit", submeterViagem);
  $("#viagem-veiculo").addEventListener("change", atualizarBlocosViagem);
  document.querySelectorAll('input[name="viagem-fonte"]').forEach(r=>r.addEventListener("change", atualizarBlocosViagem));
  $("#viagem-origem").addEventListener("change", ()=>{ preencherPrecosViagem(); atualizarResumoViagem(); });
  $("#viagem-origem").addEventListener("input", atualizarResumoViagem);
  $("#viagem-destino").addEventListener("input", atualizarResumoViagem);
  $("#viagem-pg").addEventListener("input", atualizarResumoViagem);
  $("#viagem-pe").addEventListener("input", atualizarResumoViagem);
  $("#viagem-margem").addEventListener("input", e=>{ $("#viagem-margem-saida").textContent = `${e.target.value}%`; atualizarResumoViagem(); });
  $("#viagem-usar-gps").addEventListener("click", ()=>usarMinhaLocalizacaoViagem("origem"));
  $("#viagem-usar-gps-destino").addEventListener("click", ()=>usarMinhaLocalizacaoViagem("destino"));
  ligarAutocompleteViagem("origem");
  ligarAutocompleteViagem("destino");
  $("#viagem-trocar").addEventListener("click", ()=>{
    const vo = $("#viagem-origem").value, vd = $("#viagem-destino").value;
    const lo = locaisSelecionados.origem, ld = locaisSelecionados.destino;
    $("#viagem-origem").value = vd; $("#viagem-destino").value = vo;
    locaisSelecionados.origem = ld ? {...ld, texto: vd} : null;
    locaisSelecionados.destino = lo ? {...lo, texto: vo} : null;
    preencherPrecosViagem(); atualizarResumoViagem(); atualizarMarcadoresMapa();
  });
  for (const campo of ["origem","destino"]){
    $("#viagem-alvo-" + campo).addEventListener("click", ()=>{
      viagemAlvoAtivo = campo;
      $("#viagem-alvo-origem").classList.toggle("on", campo==="origem");
      $("#viagem-alvo-destino").classList.toggle("on", campo==="destino");
      const status = $("#viagem-status");
      status.textContent = "Clique no mapa para definir " + (campo==="origem" ? "a origem" : "o destino") + " no ponto exato.";
    });
  }
  // veículos
  $("#btn-novo-veiculo").addEventListener("click", ()=>abrirFormVeiculo(null));
  document.querySelectorAll('input[name="vf-tipo"],input[name="vf-origem"]').forEach(r=>r.addEventListener("change", atualizarFormVeiculo));
  $("#form-veiculo").addEventListener("submit", salvarVeiculo);
  // preços
  $("#precos-buscar").addEventListener("click", renderizarPrecos);
  $("#precos-cidade").addEventListener("change", ()=>{ const [c,u]=$("#precos-cidade").value.split("|"); definirRegiao(c,u); });
  // simulador
  $("#sim-veiculo").addEventListener("change", aplicarVeiculoNoSimulador);
  ["sim-kmg","sim-kme","sim-pg","sim-pe"].forEach(id=>$("#"+id).addEventListener("input", atualizarSimulador));
  ["sim-km","sim-temp"].forEach(id=>{ $("#"+id).addEventListener("input", atualizarSimulador); $("#"+id).addEventListener("change", normalizarSimulador); $("#"+id).addEventListener("blur", normalizarSimulador); });
  $("#btn-sim-temp-auto").addEventListener("click", ()=>usarTemperaturaNoSimulador(true));
  // histórico
  $("#btn-filtrar").addEventListener("click", renderizarHistorico);
  $("#hist-busca").addEventListener("input", renderizarHistorico);
  $("#hist-filtro").addEventListener("change", renderizarHistorico);
  $("#btn-exportar-csv").addEventListener("click", exportarCSV);
  $("#btn-exportar-csv2").addEventListener("click", exportarCSV);
  $("#btn-limpar-hist").addEventListener("click", async ()=>{
    if (!confirm("Apagar todo o histórico de consultas? Essa ação não pode ser desfeita.")) return;
    await dbClear("consultas"); consultas=[]; ultimoResultadoId=null; renderizarHistorico(); renderizarPainel();
  });
  $("#btn-backup").addEventListener("click", exportarBackup);
  $("#btn-apagar-tudo").addEventListener("click", apagarTudo);
  $("#btn-perfil-top").addEventListener("click", (e)=>{
    e.stopPropagation();
    if (!contaAtual){ location.hash="#perfil"; return; }
    const menu = $("#acct-menu"), aberto = menu.classList.toggle("on");
    $("#btn-perfil-top").setAttribute("aria-expanded", String(aberto));
  });
  $("#menu-perfil").addEventListener("click", ()=>{ fecharMenuConta(); location.hash="#perfil"; });
  $("#menu-sair").addEventListener("click", ()=>{ fecharMenuConta(); finalizarSessao(); });
  document.addEventListener("click", (e)=>{ if (!$("#acct").contains(e.target)) fecharMenuConta(); });
  document.addEventListener("keydown", (e)=>{ if (e.key === "Escape") fecharMenuConta(); });
  $("#btn-encerrar").addEventListener("click", finalizarSessao);
  ligarAutenticacao();
  $("#btn-excluir-conta").addEventListener("click", excluirConta);
  $("#form-perfil").addEventListener("submit", async ev=>{
    ev.preventDefault(); erro("");
    const [cidade,uf] = ($("#pf-cidade").value||"|").split("|");
    perfil = {...perfil, id:"eu", nome:$("#pf-nome").value.trim()||"Motorista", cidade, uf, kmMes:parseNum($("#pf-km").value)||1000};
    await dbPut("perfil", perfil);
    sincronizarRegiao(); renderizarPerfil();
    void atualizarTemperaturaAutomatica(false); void usarTemperaturaNoSimulador(false);
    location.hash="#painel";
  });
  // delegação: abrir/excluir consultas e ações de veículos
  document.addEventListener("click", async ev=>{
    const salvarV = ev.target.closest("#btn-salvar-viagem");
    if (salvarV && ultimaViagem){
      const registro = {criadoEm:new Date().toISOString(), tipo:"viagem", veiculoNome:ultimaViagem.veiculo,
        cidade:ultimaViagem.origem.replace(/\/[A-Za-z]{2}$/,""), uf:ultimaViagem.ufOrigem||"", recomendado:ultimaViagem.recomendado,
        relacao:null, limite:null, temperatura:null, base:{escopo:"municipio", data:"13 a 19/12/2026", nPostos:0},
        resultado:{tipo:"viagem", viagem:ultimaViagem}};
      ultimoResultadoId = await dbAdd("consultas", registro);
      consultas = (await dbAll("consultas")).sort((a,b)=>b.id-a.id);
      salvarV.textContent = "Salva no histórico"; salvarV.disabled = true;
      renderizarHistorico(); renderizarPainel();
      return;
    }
    const abrir = ev.target.closest("[data-abrir]");
    if (abrir){ const c=consultas.find(x=>String(x.id)===String(abrir.dataset.abrir)); if(c){ ultimoResultadoId=c.id; renderizarResultado(c);} return; }
    const exc = ev.target.closest("[data-excluir-consulta]");
    if (exc){ if(!confirm("Excluir esta consulta?")) return; await dbDel("consultas", Number(exc.dataset.excluirConsulta)); consultas=(await dbAll("consultas")).sort((a,b)=>b.id-a.id); renderizarHistorico(); renderizarPainel(); return; }
    const usar = ev.target.closest("[data-usar]");
    if (usar){ location.hash="#calcular"; const t=veiculos.find(v=>String(v.id)===String(usar.dataset.usar)); document.querySelector(`input[name="calc-tipo"][value="${t?.tipo||"carro"}"]`).checked=true; atualizarBlocosCalc(); $("#calc-veiculo").value=String(usar.dataset.usar); atualizarBlocosCalc(); return; }
    const ed = ev.target.closest("[data-editar]");
    if (ed){ abrirFormVeiculo(ed.dataset.editar); return; }
    const exv = ev.target.closest("[data-excluir]");
    if (exv){ if(!confirm("Excluir este veículo?")) return; const eraPrincipal = veiculos.find(v=>String(v.id)===String(exv.dataset.excluir))?.principal; await dbDel("veiculos", Number(exv.dataset.excluir)); veiculos=(await dbAll("veiculos")).sort((a,b)=>a.id-b.id); if(eraPrincipal && veiculos[0]){veiculos[0].principal=true; await dbPut("veiculos",veiculos[0]);} renderizarVeiculos(); preencherOpcoesVeiculos(); return; }
    const prod = ev.target.closest("[data-produto]");
    if (prod){ produtoPrecos=prod.dataset.produto; renderizarPrecos(); return; }
  });

  addEventListener("hashchange", mostrarTela);
  // ao abrir o site, sempre começa na página principal
  if (location.hash !== "#painel") location.hash = "#painel";
  mostrarTela();
}
document.addEventListener("DOMContentLoaded", init);
