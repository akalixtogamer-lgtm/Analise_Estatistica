<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { onSlideEnter } from '@slidev/client'
import { Chart, registerables } from 'chart.js'
import type { ChartConfiguration } from 'chart.js'
import { montarTema, reduzirMovimento, useTema } from '../composables/useTema'
import type { Tema } from '../composables/useTema'

Chart.register(...registerables)
Chart.defaults.font.family = "'Inter', 'Segoe UI', system-ui, sans-serif"

const props = defineProps<{
  build: (tema: Tema) => ChartConfiguration
  altura?: string
  descricao?: string
}>()

const canvas = ref<HTMLCanvasElement>()
const { escuro } = useTema()
let grafico: Chart | undefined

function desenhar() {
  grafico?.destroy()
  if (!canvas.value) return
  const config = props.build(montarTema(escuro.value))
  config.options = {
    responsive: true,
    maintainAspectRatio: false,
    animation: reduzirMovimento() ? false : { duration: 1100, easing: 'easeOutQuart' },
    ...config.options,
  }
  grafico = new Chart(canvas.value, config)
}

onMounted(desenhar)
onSlideEnter(desenhar) // a animação do gráfico recomeça sempre que o slide aparece
watch(escuro, desenhar)
onBeforeUnmount(() => grafico?.destroy())
</script>

<template>
  <div :style="{ height: altura ?? '320px', position: 'relative', minWidth: 0 }">
    <canvas ref="canvas" role="img" :aria-label="descricao" />
  </div>
</template>
