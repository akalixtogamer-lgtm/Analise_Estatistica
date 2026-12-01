<script setup lang="ts">
// Sorteio interativo: mostra a frequência de "Alta" chegando perto de P(Alta) = 318/518.
import { computed, ref } from 'vue'
import { niveisAmostraGrande as n } from '../data/estudo'

type Nivel = 'Alta' | 'Moderada' | 'Baixa'
const pAlta = n.alta / n.total
const sorteios = ref(0)
const altas = ref(0)
const ultimos = ref<Nivel[]>([])

function sortearUm(): Nivel {
  const k = Math.floor(Math.random() * n.total)
  if (k < n.alta) return 'Alta'
  if (k < n.alta + n.moderada) return 'Moderada'
  return 'Baixa'
}

function sortear(qtd: number) {
  const novos: Nivel[] = []
  for (let i = 0; i < qtd; i++) {
    const r = sortearUm()
    if (r === 'Alta') altas.value++
    novos.push(r)
  }
  sorteios.value += qtd
  ultimos.value = [...novos.slice(-12).reverse(), ...ultimos.value].slice(0, 12)
}

function zerar() {
  sorteios.value = 0
  altas.value = 0
  ultimos.value = []
}

const freq = computed(() => (sorteios.value ? altas.value / sorteios.value : 0))
const fmt = (v: number) => v.toLocaleString('pt-BR', { minimumFractionDigits: 3, maximumFractionDigits: 3 })
</script>

<template>
  <div class="kx-sorteador">
    <div class="botoes">
      <BotaoMagnetico @click="sortear(1)">Sortear 1</BotaoMagnetico>
      <BotaoMagnetico @click="sortear(10)">Sortear 10</BotaoMagnetico>
      <BotaoMagnetico @click="sortear(100)">Sortear 100</BotaoMagnetico>
      <BotaoMagnetico class="zerar" @click="zerar">Zerar</BotaoMagnetico>
    </div>

    <div class="placar">
      <div><span class="rotulo">sorteios</span><span class="valor">{{ sorteios }}</span></div>
      <div><span class="rotulo">deu "Alta"</span><span class="valor">{{ altas }}</span></div>
      <div><span class="rotulo">frequência</span><span class="valor destaque">{{ fmt(freq) }}</span></div>
    </div>

    <div class="trilho" role="img" :aria-label="`Frequência observada ${fmt(freq)}; probabilidade teórica ${fmt(pAlta)}`">
      <div class="preenchido" :style="{ width: `${freq * 100}%` }" />
      <div class="alvo" :style="{ left: `${pAlta * 100}%` }"><span>P(Alta) = 0,614</span></div>
    </div>

    <div class="fichas" aria-live="polite">
      <span v-for="(r, i) in ultimos" :key="`${sorteios}-${i}`" class="ficha" :class="r">{{ r }}</span>
    </div>
  </div>
</template>

<style scoped>
.kx-sorteador { display: grid; gap: .9rem; }
.botoes { display: flex; gap: .5rem; flex-wrap: wrap; }
button {
  font-family: var(--kx-font-display);
  font-weight: 600;
  padding: .45rem .9rem;
  border-radius: 999px;
  border: 1px solid var(--cor-azul);
  background: color-mix(in srgb, var(--cor-azul) 12%, var(--cor-superficie));
  color: var(--kx-text);
  cursor: pointer;
  transition: box-shadow .2s, transform .2s;
}
button:hover { box-shadow: 0 0 14px color-mix(in srgb, var(--kx-ciano) 45%, transparent); }
button:focus-visible { outline: 2px solid var(--kx-ciano); outline-offset: 2px; }
.zerar { border-color: var(--kx-borda); background: transparent; color: var(--kx-text-muted); }
.placar { display: grid; grid-template-columns: repeat(3, 1fr); gap: .6rem; }
.placar > div { border: 1px solid var(--kx-borda); border-radius: 12px; padding: 8px 16px; background: var(--cor-superficie); display: grid; }
.rotulo { font-size: .7rem; letter-spacing: .1em; text-transform: uppercase; color: var(--kx-text-muted); font-family: 'JetBrains Mono', monospace; }
.valor { font-family: var(--kx-font-display); font-size: 1.6rem; font-weight: 700; font-variant-numeric: tabular-nums; color: var(--kx-text); }
.destaque { color: var(--cor-alta); }
.trilho { position: relative; height: 14px; border-radius: 999px; background: var(--kx-bg-elev); border: 1px solid var(--kx-borda); margin-top: 1.4rem; }
.preenchido { height: 100%; border-radius: 999px; background: var(--cor-alta); transition: width .35s ease; }
.alvo { position: absolute; top: -6px; bottom: -6px; width: 2px; background: var(--kx-text); }
.alvo span { position: absolute; bottom: 120%; left: 50%; transform: translateX(-50%); white-space: nowrap; font-size: .72rem; font-family: 'JetBrains Mono', monospace; color: var(--kx-text); }
.fichas { display: flex; gap: .35rem; flex-wrap: wrap; min-height: 1.8rem; }
.ficha { font-size: .72rem; padding: .15rem .5rem; border-radius: 999px; border: 1px solid var(--kx-borda); animation: entrar .35s ease; }
.ficha.Alta { color: var(--cor-alta); border-color: var(--cor-alta); }
.ficha.Moderada { color: var(--cor-moderada); border-color: var(--cor-moderada); }
.ficha.Baixa { color: var(--cor-baixa); border-color: var(--cor-baixa); }
@keyframes entrar { from { opacity: 0; transform: scale(.6); } to { opacity: 1; transform: scale(1); } }
</style>
