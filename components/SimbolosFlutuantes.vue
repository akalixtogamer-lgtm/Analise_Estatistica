<!--
  Símbolos de probabilidade, estatística, matemática, dados e programação
  subindo devagar pelo fundo da capa. Só CSS: sem bibliotecas, respeita prefers-reduced-motion.
-->
<script setup lang="ts">
const SIMBOLOS = [
  'P(A)', 'P(A ∩ B)', 'P(A | B)', 'P(A ∪ B)',
  'μ', 'σ', 'σ²', 'Σ', 'x̄', 'n', 'p', 'r', 'ρ',
  '∑', '∫', '√', 'π', '∞', 'Δ', 'λ', '∂',
  'x → y', 'R²', 'DATA', 'JSON', 'CSV', 'SQL', 'QUERY',
  '</>', '{ }', ';', 'const', 'function()', 'HTML', 'CSS', 'JS', 'Python',
]

// Gerador determinístico: a mesma "aleatoriedade" a cada carregamento (sem pular de lugar).
let semente = 7
const aleatorio = () => ((semente = (semente * 9301 + 49297) % 233280) / 233280)

// Três camadas de profundidade: fundo (pequeno, lento, apagado) → frente (maior, mais rápido)
const CAMADAS = [
  { tamanho: [12, 15], duracao: [34, 44], opacidade: [0.10, 0.16], desfoque: 1 },
  { tamanho: [15, 20], duracao: [26, 34], opacidade: [0.16, 0.24], desfoque: 0 },
  { tamanho: [20, 28], duracao: [20, 26], opacidade: [0.22, 0.32], desfoque: 0 },
]
const entre = ([a, b]: number[]) => a + (b - a) * aleatorio()

const itens = SIMBOLOS.map((texto, i) => {
  const c = CAMADAS[i % 3]
  // evita a coluna central, onde fica o título
  let x = aleatorio() * 100
  if (x > 28 && x < 72) x = x < 50 ? x - 24 : x + 24
  const duracao = entre(c.duracao)
  return {
    texto,
    estilo: {
      left: `${x.toFixed(1)}%`,
      fontSize: `${entre(c.tamanho).toFixed(0)}px`,
      '--opacidade': entre(c.opacidade).toFixed(2),
      '--y': `${(8 + aleatorio() * 80).toFixed(0)}%`,
      '--deriva': `${((aleatorio() - 0.5) * 40).toFixed(0)}px`,
      filter: c.desfoque ? 'blur(0.6px)' : undefined,
      animationDuration: `${duracao.toFixed(1)}s`,
      animationDelay: `${(-aleatorio() * duracao).toFixed(1)}s`,
    },
    cor: i % 5 === 0 ? 'azul' : i % 7 === 0 ? 'turquesa' : 'neutro',
  }
})
</script>

<template>
  <div class="simbolos" aria-hidden="true">
    <span v-for="(s, i) in itens" :key="i" class="simbolo" :class="s.cor" :style="s.estilo">{{ s.texto }}</span>
  </div>
</template>

<style scoped>
.simbolos {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  /* some embaixo/em cima e abre um "respiro" oval atrás do título, para não atrapalhar a leitura */
  mask-image:
    linear-gradient(180deg, transparent 0%, black 18%, black 78%, transparent 100%),
    radial-gradient(ellipse 42% 36% at 50% 46%, transparent 55%, black 100%);
  mask-composite: intersect;
  -webkit-mask-composite: source-in;
}
.simbolo {
  position: absolute;
  bottom: -40px;
  white-space: nowrap;
  font-family: 'JetBrains Mono', ui-monospace, monospace;
  font-weight: 500;
  color: var(--cor-suave);
  opacity: 0;
  will-change: transform, opacity;
  animation-name: subir;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}
.simbolo.azul { color: var(--cor-azul); }
.simbolo.turquesa { color: var(--cor-turquesa); }

@keyframes subir {
  0% { transform: translate3d(0, 0, 0); opacity: 0; }
  12% { opacity: var(--opacidade); }
  50% { transform: translate3d(var(--deriva), -320px, 0); }
  85% { opacity: var(--opacidade); }
  100% { transform: translate3d(0, -640px, 0); opacity: 0; }
}

/* Sem animação: os símbolos ficam parados, espalhados em alturas diferentes */
@media (prefers-reduced-motion: reduce) {
  .simbolo { animation: none !important; opacity: var(--opacidade); bottom: var(--y); }
}
</style>
