<script setup lang="ts">
import type { ChartConfiguration } from 'chart.js'
import type { Tema } from '../composables/useTema'
import { participantes } from '../data/estudo'

function build(t: Tema): ChartConfiguration {
  return {
    type: 'scatter',
    data: {
      datasets: [{ label: 'Participantes', data: participantes.map(p => ({ x: p.rai, y: p.acelMet })), backgroundColor: t.positiva, borderColor: t.superficie, borderWidth: 2, pointRadius: 6, pointHoverRadius: 9 }],
    },
    options: {
      plugins: { legend: { display: false } },
      scales: {
        x: { ticks: { color: t.suave }, grid: { color: t.grade }, title: { display: true, text: 'RAI (índice de autonomia relativa)', color: t.suave } },
        y: { ticks: { color: t.suave }, grid: { color: t.grade }, title: { display: true, text: 'MET-min por semana (aparelho)', color: t.suave } },
      },
    },
  }
}
</script>

<template>
  <BaseChart :build="build" altura="235px" descricao="Dispersão entre o índice de motivação RAI e os MET-minutos por semana medidos pelo acelerômetro, com tendência positiva" />
</template>
