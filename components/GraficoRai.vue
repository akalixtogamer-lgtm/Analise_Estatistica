<script setup lang="ts">
import type { ChartConfiguration } from 'chart.js'
import type { Tema } from '../composables/useTema'

// Mediana do RAI por nível de atividade, segundo o artigo (amostra grande).
function build(t: Tema): ChartConfiguration {
  return {
    type: 'bar',
    data: {
      labels: ['Alta (n=255)', 'Moderada (n=109)', 'Baixa (n=30)'],
      datasets: [{ label: 'Mediana do RAI', data: [7.25, 3.5, 3.13], backgroundColor: [t.alta, t.moderada, t.baixa], borderRadius: 8 }],
    },
    options: {
      plugins: { legend: { display: false } },
      scales: {
        x: { ticks: { color: t.suave }, grid: { display: false } },
        y: { min: 0, max: 9, ticks: { color: t.suave }, grid: { color: t.grade }, title: { display: true, text: 'mediana do RAI', color: t.suave } },
      },
    },
  }
}
</script>

<template>
  <BaseChart :build="build" altura="235px" descricao="Barras com a mediana do índice de motivação por nível de atividade: 7,25 alta, 3,50 moderada e 3,13 baixa" />
</template>
