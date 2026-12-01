<script setup lang="ts">
import type { ChartConfiguration } from 'chart.js'
import type { Tema } from '../composables/useTema'
import { participantes } from '../data/estudo'

const ordenados = [...participantes].sort((a, b) => (b.questMvpa - b.acelMvpa) - (a.questMvpa - a.acelMvpa))

function build(t: Tema): ChartConfiguration {
  return {
    type: 'bar',
    data: {
      labels: ordenados.map(p => p.id),
      datasets: [
        { label: 'Questionário (declarado)', data: ordenados.map(p => p.questMvpa), backgroundColor: t.azul },
        { label: 'Acelerômetro (medido)', data: ordenados.map(p => p.acelMvpa), backgroundColor: t.laranja },
      ],
    },
    options: {
      plugins: { legend: { labels: { color: t.texto } } },
      scales: {
        x: { ticks: { color: t.texto }, grid: { display: false } },
        y: {
          ticks: { color: t.texto },
          grid: { color: t.grade },
          title: { display: true, text: 'min/dia de atividade moderada a vigorosa', color: t.texto },
        },
      },
    },
  }
}
</script>

<template>
  <BaseChart :build="build" altura="330px" descricao="Barras comparando minutos por dia declarados no questionário e medidos pelo acelerômetro, para cada um dos 18 participantes" />
</template>
