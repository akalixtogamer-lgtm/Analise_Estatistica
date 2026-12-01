<script setup lang="ts">
import type { ChartConfiguration } from 'chart.js'
import type { Tema } from '../composables/useTema'
import { participantes } from '../data/estudo'

function build(t: Tema): ChartConfiguration {
  return {
    type: 'scatter',
    data: {
      datasets: [{ label: 'Participantes', data: participantes.map(p => ({ x: p.rai, y: p.acelMet })), backgroundColor: t.verde, pointRadius: 6 }],
    },
    options: {
      plugins: { legend: { display: false } },
      scales: {
        x: { ticks: { color: t.texto }, grid: { color: t.grade }, title: { display: true, text: 'RAI (índice de motivação)', color: t.texto } },
        y: { ticks: { color: t.texto }, grid: { color: t.grade }, title: { display: true, text: 'MET-min por semana (acelerômetro)', color: t.texto } },
      },
    },
  }
}
</script>

<template>
  <BaseChart :build="build" altura="300px" descricao="Dispersão entre o índice de motivação RAI e os MET-minutos por semana medidos pelo acelerômetro, com tendência positiva" />
</template>
