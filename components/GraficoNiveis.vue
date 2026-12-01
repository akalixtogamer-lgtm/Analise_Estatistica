<script setup lang="ts">
import type { ChartConfiguration } from 'chart.js'
import type { Tema } from '../composables/useTema'
import { niveisAmostraGrande as n } from '../data/estudo'

function build(t: Tema): ChartConfiguration {
  return {
    type: 'doughnut',
    data: {
      labels: ['Alta', 'Moderada', 'Baixa'],
      datasets: [{ data: [n.alta, n.moderada, n.baixa], backgroundColor: [t.azul, t.laranja, t.cinza], borderColor: t.escuro ? '#18181b' : '#ffffff', borderWidth: 3 }],
    },
    options: { plugins: { legend: { position: 'bottom', labels: { color: t.texto } } }, cutout: '58%' },
  }
}
</script>

<template>
  <BaseChart :build="build" altura="260px" descricao="Rosca com o nível de atividade física de 518 pessoas: 318 alta, 144 moderada e 56 baixa" />
</template>
