<!-- Gauge Meter (Kalixto Creative Lab): arco que enche até o valor enquanto o número conta -->
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { onSlideEnter } from '@slidev/client'
import { reduzirMovimento } from '../composables/useTema'

const props = withDefaults(defineProps<{ valor: number; rotulo: string; detalhe?: string }>(), {})
const ARCO = 377 // tamanho do arco de 270° no círculo de raio 80
const cheio = ref(false)
const mostrado = ref(0)
let quadro = 0
const offset = computed(() => (cheio.value ? ARCO * (1 - props.valor / 100) : ARCO))

function encher() {
  cancelAnimationFrame(quadro)
  cheio.value = false
  mostrado.value = 0
  if (reduzirMovimento()) { cheio.value = true; mostrado.value = props.valor; return }
  requestAnimationFrame(() => requestAnimationFrame(() => {
    cheio.value = true
    const inicio = performance.now()
    const passo = (agora: number) => {
      const t = Math.min(1, (agora - inicio) / 1600)
      mostrado.value = Math.round((1 - (1 - t) ** 3) * props.valor)
      if (t < 1) quadro = requestAnimationFrame(passo)
    }
    quadro = requestAnimationFrame(passo)
  }))
}
onMounted(encher)
onSlideEnter(encher)
onBeforeUnmount(() => cancelAnimationFrame(quadro))
</script>

<template>
  <div class="medidor" role="img" :aria-label="`${valor}% ${rotulo}`">
    <svg viewBox="0 0 180 180">
      <circle class="trilho" cx="90" cy="90" r="80" />
      <circle class="valor" cx="90" cy="90" r="80" :style="{ strokeDashoffset: offset }" />
    </svg>
    <div class="leitura">
      <span class="numero">{{ mostrado }}%</span>
      <span class="rotulo">{{ rotulo }}</span>
      <span v-if="detalhe" class="detalhe">{{ detalhe }}</span>
    </div>
  </div>
</template>

<style scoped>
.medidor { position: relative; display: grid; place-items: center; width: 210px; margin: 0 auto; }
.medidor svg { width: 100%; rotate: 135deg; }
circle { fill: none; stroke-width: 12px; stroke-linecap: round; stroke-dasharray: 377 1000; }
.trilho { stroke: var(--cor-borda); }
.valor { stroke: var(--cor-destaque); transition: stroke-dashoffset 1600ms cubic-bezier(0.22, 1, 0.36, 1); }
.leitura { position: absolute; display: grid; place-items: center; gap: 2px; text-align: center; }
.numero { font-size: 2.6rem; font-weight: 800; line-height: 1; color: var(--cor-destaque); font-variant-numeric: tabular-nums; }
.rotulo { max-width: 9em; font-size: .75rem; font-weight: 600; line-height: 1.25; }
.detalhe { font-size: .68rem; opacity: .7; }
</style>
