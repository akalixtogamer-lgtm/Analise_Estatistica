<!-- Fundo animado (Animated Gradient do Kalixto Creative Lab), atrás de todos os slides, nas cores do site -->
<template>
  <div class="fundo" aria-hidden="true">
    <div class="bolha b1" />
    <div class="bolha b2" />
    <div class="bolha b3" />
  </div>
</template>

<style scoped>
.fundo {
  position: absolute;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  background: var(--cor-fundo);
  pointer-events: none;
}
.bolha {
  position: absolute;
  width: 55%;
  aspect-ratio: 1;
  border-radius: 50%;
  filter: blur(100px);
  opacity: .14;
  animation: flutuar 22s ease-in-out infinite alternate;
}
.b1 { background: var(--cor-destaque); top: -25%; left: -15%; }
.b2 { background: var(--cor-ok); bottom: -30%; right: -10%; animation-delay: -7s; }
.b3 { background: var(--cor-alerta); top: 30%; left: 40%; width: 35%; opacity: .08; animation-delay: -14s; }
@keyframes flutuar {
  from { transform: translate(0, 0) scale(1); }
  to { transform: translate(8%, 6%) scale(1.15); }
}
</style>
