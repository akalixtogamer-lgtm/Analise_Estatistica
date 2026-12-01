<!-- Light Beams (Kalixto Creative Lab): feixes de luz varrendo o palco da capa -->
<template>
  <div class="kx-feixes" aria-hidden="true">
    <div v-for="(x, i) in posicoes" :key="i" class="feixe" :style="{ '--x': x, '--i': i }" />
  </div>
</template>

<script setup lang="ts">
const posicoes = ['18%', '38%', '62%', '82%']
</script>

<style scoped>
.kx-feixes { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
.feixe {
  position: absolute;
  top: -10%;
  left: var(--x);
  width: 30%;
  height: 130%;
  margin-left: -15%;
  background: linear-gradient(180deg, color-mix(in srgb, var(--cor-destaque) 32%, transparent), color-mix(in srgb, var(--cor-destaque) 6%, transparent) 65%, transparent);
  clip-path: polygon(46% 0, 54% 0, 100% 100%, 0 100%);
  filter: blur(8px);
  transform-origin: top center;
  animation: varrer 7s ease-in-out calc(var(--i) * -1.8s) infinite alternate;
  opacity: .7;
}
@keyframes varrer {
  from { rotate: -22deg; }
  to { rotate: 22deg; }
}
</style>
