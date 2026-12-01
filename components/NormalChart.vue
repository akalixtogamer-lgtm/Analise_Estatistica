<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { Chart, LineController, LineElement, PointElement, LinearScale, CategoryScale, Filler, Tooltip } from 'chart.js'

Chart.register(LineController, LineElement, PointElement, LinearScale, CategoryScale, Filler, Tooltip)

const canvas = ref<HTMLCanvasElement>()
let chart: Chart | undefined

onMounted(() => {
  const mu = 0, sigma = 1
  const xs = Array.from({ length: 61 }, (_, i) => -3 + i * 0.1)
  const ys = xs.map(x => Math.exp(-((x - mu) ** 2) / (2 * sigma ** 2)) / (sigma * Math.sqrt(2 * Math.PI)))
  chart = new Chart(canvas.value!, {
    type: 'line',
    data: { labels: xs.map(x => x.toFixed(1)), datasets: [{ label: 'N(0,1)', data: ys, fill: true, pointRadius: 0, tension: 0.4 }] },
    options: { responsive: true, maintainAspectRatio: false }
  })
})
onBeforeUnmount(() => chart?.destroy())
</script>

<template>
  <div style="height: 320px"><canvas ref="canvas" /></div>
</template>
