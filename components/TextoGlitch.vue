<!-- Glitch Text (Kalixto Creative Lab): de tempos em tempos o texto "falha" com fatias deslocadas -->
<script setup lang="ts">
defineProps<{ texto: string }>()
</script>

<template>
  <span class="glitch" :data-texto="texto">{{ texto }}</span>
</template>

<style scoped>
.glitch { position: relative; display: inline-block; }
.glitch::before, .glitch::after {
  content: attr(data-texto);
  position: absolute;
  inset: 0;
  clip-path: inset(100% 0 0 0);
}
.glitch::before { color: var(--cor-alerta); animation: fatiar-a 3.2s steps(1) infinite; }
.glitch::after { color: var(--cor-ok); animation: fatiar-b 3.2s steps(1) infinite; }
@keyframes fatiar-a {
  0% { clip-path: inset(10% 0 70% 0); translate: -4px 0; }
  4% { clip-path: inset(55% 0 20% 0); translate: 4px 0; }
  8% { clip-path: inset(30% 0 50% 0); translate: -2px 0; }
  12%, 100% { clip-path: inset(100% 0 0 0); translate: 0; }
}
@keyframes fatiar-b {
  0%, 2% { clip-path: inset(100% 0 0 0); }
  3% { clip-path: inset(65% 0 10% 0); translate: 4px 0; }
  7% { clip-path: inset(20% 0 60% 0); translate: -4px 0; }
  11%, 100% { clip-path: inset(100% 0 0 0); translate: 0; }
}
</style>
