<!-- Barra de progresso animada no topo -->
<script setup lang="ts">
import { computed } from 'vue'
import { useNav } from '@slidev/client'

const { currentPage, total } = useNav()
const progresso = computed(() => `${(currentPage.value / total.value) * 100}%`)
</script>

<template>
  <div class="progresso" aria-hidden="true">
    <div class="barra" :style="{ width: progresso }" />
  </div>
</template>

<style scoped>
.progresso { position: absolute; top: 0; left: 0; right: 0; height: 3px; z-index: 10; }
.barra {
  position: relative;
  height: 100%;
  overflow: hidden;
  background: var(--cor-destaque);
  transition: width .5s cubic-bezier(0.22, 1, 0.36, 1);
}
.barra::after {
  content: '';
  position: absolute;
  inset: 0;
  width: 30%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, .7), transparent);
  animation: brilho 2.4s ease-in-out infinite;
}
@keyframes brilho { from { transform: translateX(-100%); } to { transform: translateX(400%); } }
</style>
