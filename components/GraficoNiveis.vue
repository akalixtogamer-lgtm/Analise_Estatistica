<script setup lang="ts">
import type { ChartConfiguration } from 'chart.js'
import type { Tema } from '../composables/useTema'
import { niveisAmostraGrande as n } from '../data/estudo'

function build(t: Tema): ChartConfiguration {
  return {
    type: 'doughnut',
    data: {
      labels: ['Alta (318)', 'Moderada (144)', 'Baixa (56)'],
      datasets: [{ data: [n.alta, n.moderada, n.baixa], backgroundColor: [t.ciano, t.roxo, t.magenta], borderColor: t.escuro ? '#07050f' : '#fbf7ff', borderWidth: 4, hoverOffset: 12 }],
    },
    options: { plugins: { legend: { position: 'bottom', labels: { color: t.texto } } }, cutout: '62%' },
  }
}
</script>

<template>
  <BaseChart :build="build" altura="280px" descricao="Rosca com o nível de atividade física de 518 pessoas: 318 alta, 144 moderada e 56 baixa" />
</template>
