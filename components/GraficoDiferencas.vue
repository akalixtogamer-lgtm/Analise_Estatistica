<script setup lang="ts">
import type { ChartConfiguration } from 'chart.js'
import type { Tema } from '../composables/useTema'
import { participantes } from '../data/estudo'

// Diferença = declarado − medido. Positivo: disse mais do que o aparelho mediu.
const ordenados = [...participantes]
  .map(p => ({ id: p.id, dif: Math.round((p.questMvpa - p.acelMvpa) * 10) / 10 }))
  .sort((a, b) => b.dif - a.dif)

function build(t: Tema): ChartConfiguration {
  return {
    type: 'bar',
    data: {
      labels: ordenados.map(p => p.id),
      datasets: [{
        label: 'Declarado − medido (min/dia)',
        data: ordenados.map(p => p.dif),
        backgroundColor: ordenados.map(p => (p.dif >= 0 ? t.positiva : t.negativa)),
        borderRadius: 4,
      }],
    },
    options: {
      indexAxis: 'y',
      plugins: { legend: { display: false } },
      scales: {
        x: { ticks: { color: t.suave }, grid: { color: t.grade }, title: { display: true, text: 'declarado − medido (min/dia)', color: t.suave } },
        y: { ticks: { color: t.suave, font: { size: 10 } }, grid: { display: false } },
      },
    },
  }
}
</script>

<template>
  <BaseChart :build="build" altura="360px" descricao="Barras horizontais com a diferença entre o que cada participante declarou e o que o acelerômetro mediu: 13 positivas e 5 negativas" />
</template>
