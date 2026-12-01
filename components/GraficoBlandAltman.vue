<script setup lang="ts">
import type { ChartConfiguration } from 'chart.js'
import type { Tema } from '../composables/useTema'
import { blandAltman, participantes } from '../data/estudo'

const pontos = participantes.map(p => ({ x: (p.questMvpa + p.acelMvpa) / 2, y: p.questMvpa - p.acelMvpa }))
const xMax = Math.ceil(Math.max(...pontos.map(p => p.x)) / 10) * 10

function linha(y: number) {
  return [{ x: 0, y }, { x: xMax, y }]
}

function build(t: Tema): ChartConfiguration {
  return {
    type: 'scatter',
    data: {
      datasets: [
        { label: 'Participantes', data: pontos, backgroundColor: t.azul, pointRadius: 5 },
        { label: `Diferença média (${blandAltman.media.toFixed(1)})`, data: linha(blandAltman.media), showLine: true, pointRadius: 0, borderColor: t.verde, borderWidth: 2 },
        { label: `Limite superior (${blandAltman.limAlto.toFixed(1)})`, data: linha(blandAltman.limAlto), showLine: true, pointRadius: 0, borderColor: t.laranja, borderWidth: 2, borderDash: [6, 6] },
        { label: `Limite inferior (${blandAltman.limBaixo.toFixed(1)})`, data: linha(blandAltman.limBaixo), showLine: true, pointRadius: 0, borderColor: t.laranja, borderWidth: 2, borderDash: [6, 6] },
      ],
    },
    options: {
      plugins: { legend: { labels: { color: t.texto } } },
      scales: {
        x: { type: 'linear', min: 0, max: xMax, ticks: { color: t.texto }, grid: { color: t.grade }, title: { display: true, text: 'média das duas medidas (min/dia)', color: t.texto } },
        y: { ticks: { color: t.texto }, grid: { color: t.grade }, title: { display: true, text: 'questionário − acelerômetro (min/dia)', color: t.texto } },
      },
    },
  }
}
</script>

<template>
  <BaseChart :build="build" altura="330px" descricao="Gráfico de Bland-Altman: diferença entre questionário e acelerômetro contra a média das duas medidas, com linha da diferença média e limites de concordância" />
</template>
