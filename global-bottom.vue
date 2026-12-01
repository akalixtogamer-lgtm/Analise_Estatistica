<!--
  Fundo de todas as telas: gradientes em camadas + textura matemática discreta.
  A capa (slide 1) recebe uma versão mais expressiva; as telas de conteúdo ficam mais calmas.
-->
<script setup lang="ts">
import { computed } from 'vue'
import { useNav } from '@slidev/client'

const { currentPage } = useNav()
const capa = computed(() => currentPage.value === 1)
</script>

<template>
  <div class="fundo" :class="{ capa }" aria-hidden="true">
    <div class="luz l1" />
    <div class="luz l2" />
    <div class="luz l3" />
    <div class="textura" />
    <svg class="curva" viewBox="0 0 1000 200" preserveAspectRatio="none">
      <!-- curva normal (sino), traço discreto no rodapé -->
      <path d="M0 196 C 250 196, 330 190, 400 120 S 470 8, 500 8 S 560 50, 600 120 S 750 196, 1000 196" />
      <line x1="500" y1="8" x2="500" y2="196" />
    </svg>
  </div>
</template>

<style scoped>
.fundo {
  position: absolute;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
  background: linear-gradient(180deg, var(--cor-fundo) 0%, var(--cor-fundo-alt) 100%);
}

/* áreas de luz (gradientes radiais) */
.luz { position: absolute; border-radius: 50%; filter: blur(60px); transition: opacity .8s ease; }
.l1 { width: 60%; aspect-ratio: 1; top: -35%; right: -15%; background: radial-gradient(circle, color-mix(in srgb, var(--cor-azul) 22%, transparent), transparent 65%); opacity: .55; }
.l2 { width: 50%; aspect-ratio: 1; bottom: -35%; left: -12%; background: radial-gradient(circle, color-mix(in srgb, var(--cor-turquesa) 18%, transparent), transparent 65%); opacity: .45; }
.l3 { width: 40%; aspect-ratio: 1; top: 20%; left: 30%; background: radial-gradient(circle, color-mix(in srgb, var(--cor-roxo) 14%, transparent), transparent 65%); opacity: 0; }

/* textura de papel milimetrado: só pontos, quase imperceptível */
.textura {
  position: absolute;
  inset: 0;
  background-image: radial-gradient(var(--cor-textura) 1px, transparent 1.2px);
  background-size: 24px 24px;
  mask-image: linear-gradient(180deg, transparent, black 30%, black 70%, transparent);
  opacity: .8;
}

.curva { position: absolute; left: 0; right: 0; bottom: 0; width: 100%; height: 22%; opacity: .35; }
.curva path { fill: none; stroke: var(--cor-borda); stroke-width: 1.5; vector-effect: non-scaling-stroke; }
.curva line { stroke: var(--cor-borda); stroke-width: 1; stroke-dasharray: 4 6; vector-effect: non-scaling-stroke; }

/* ---------- capa: mais profundidade ---------- */
.capa .l1 { opacity: 1; }
.capa .l2 { opacity: .9; }
.capa .l3 { opacity: .9; }
.capa .curva { opacity: .7; }
.capa .curva path { stroke: color-mix(in srgb, var(--cor-azul) 40%, var(--cor-borda)); }

:global(.dark) .l1 { opacity: .8; }
:global(.dark) .capa .l3 { opacity: 1; }
</style>
