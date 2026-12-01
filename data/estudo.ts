// Gerado a partir do CSV embutido no notebook (celula 7). Valores em min/dia de MVPA.
export interface Participante { id: string; nivel: 'High' | 'Moderate' | 'Low'; questMvpa: number; acelMvpa: number; rai: number; acelMet: number }
export const participantes: Participante[] = [
  { id: 'P01', nivel: 'High', questMvpa: 65.71, acelMvpa: 0.0, rai: 5.0, acelMet: 2816.95 },
  { id: 'P02', nivel: 'Low', questMvpa: 8.57, acelMvpa: 47.1, rai: 1.75, acelMet: 2187.05 },
  { id: 'P03', nivel: 'High', questMvpa: 12.86, acelMvpa: 8.6, rai: 1.5, acelMet: 1519.63 },
  { id: 'P04', nivel: 'High', questMvpa: 42.86, acelMvpa: 6.3, rai: -4.25, acelMet: 1584.82 },
  { id: 'P05', nivel: 'High', questMvpa: 10.0, acelMvpa: 29.4, rai: 6.75, acelMet: 1952.18 },
  { id: 'P06', nivel: 'High', questMvpa: 25.71, acelMvpa: 33.2, rai: 0.75, acelMet: 2328.67 },
  { id: 'P07', nivel: 'Moderate', questMvpa: 0.0, acelMvpa: 13.7, rai: 5.5, acelMet: 2433.99 },
  { id: 'P08', nivel: 'High', questMvpa: 75.0, acelMvpa: 0.0, rai: 2.25, acelMet: 1921.15 },
  { id: 'P09', nivel: 'High', questMvpa: 40.71, acelMvpa: 5.7, rai: -2.25, acelMet: 3181.94 },
  { id: 'P10', nivel: 'Low', questMvpa: 5.71, acelMvpa: 7.5, rai: 4.0, acelMet: 1209.96 },
  { id: 'P11', nivel: 'High', questMvpa: 77.14, acelMvpa: 11.1, rai: 8.0, acelMet: 2928.97 },
  { id: 'P12', nivel: 'High', questMvpa: 162.86, acelMvpa: 3.2, rai: 11.0, acelMet: 3905.47 },
  { id: 'P13', nivel: 'Low', questMvpa: 6.43, acelMvpa: 5.9, rai: 8.0, acelMet: 2277.49 },
  { id: 'P14', nivel: 'High', questMvpa: 51.43, acelMvpa: 13.9, rai: 5.5, acelMet: 1864.49 },
  { id: 'P15', nivel: 'High', questMvpa: 25.71, acelMvpa: 7.9, rai: 12.5, acelMet: 3397.34 },
  { id: 'P16', nivel: 'High', questMvpa: 67.14, acelMvpa: 0.0, rai: 8.0, acelMet: 4318.66 },
  { id: 'P17', nivel: 'Low', questMvpa: 8.57, acelMvpa: 0.0, rai: 5.5, acelMet: 573.41 },
  { id: 'P18', nivel: 'High', questMvpa: 68.57, acelMvpa: 1.8, rai: -0.5, acelMet: 487.75 },
]
export const blandAltman = { media: 31.09, limBaixo: -61.38, limAlto: 123.57 }
export const niveisAmostraGrande = { alta: 318, moderada: 144, baixa: 56, total: 518 }
