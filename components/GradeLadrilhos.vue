<!-- Tile Grid Reveal (Kalixto Creative Lab): os quadradinhos do fundo acendem em onda a partir do centro -->
<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { onSlideEnter } from '@slidev/client'

const COLUNAS = 16
const LINHAS = 9
const celulas = Array.from({ length: COLUNAS * LINHAS }, (_, k) => {
  const x = k % COLUNAS - (COLUNAS - 1) / 2
  const y = Math.floor(k / COLUNAS) - (LINHAS - 1) / 2
  return Math.round(Math.hypot(x, y) * 70) // atraso em ms: mais longe do centro, mais tarde
})
const ativo = ref(false)
function tocar() {
  ativo.value = false
  requestAnimationFrame(() => requestAnimationFrame(() => { ativo.value = true }))
}
onMounted(tocar)
onSlideEnter(tocar)
</script>

<template>
  <div class="ladrilhos" :class="{ ativo }" aria-hidden="true">
    <span v-for="(d, k) in celulas" :key="k" :style="{ '--d': `${d}ms` }" />
  </div>
</template>

<style scoped>
.ladrilhos {
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: repeat(16, 1fr);
  grid-template-rows: repeat(9, 1fr);
  gap: 3px;
  padding: 3px;
  pointer-events: none;
  mask-image: radial-gradient(ellipse at center, black 30%, transparent 80%);
}
span { border-radius: 6px; background: var(--cor-destaque); opacity: 0; }
.ativo span { animation: acender 1.6s ease-out var(--d) both; }
@keyframes acender {
  0% { opacity: 0; transform: scale(.4); }
  30% { opacity: .22; transform: scale(1); }
  100% { opacity: .05; transform: scale(1); }
}
@media (prefers-reduced-motion: reduce) { span { opacity: .05; } }
</style>
