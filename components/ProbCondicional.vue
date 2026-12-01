<script setup lang="ts">
// Probabilidade condicional interativa: escolha o grupo e veja P(S | grupo) com os 18 participantes.
import { computed, ref } from 'vue'
import { participantes } from '../data/estudo'

type Filtro = 'todos' | 'alta' | 'naoAlta'
const filtro = ref<Filtro>('todos')

const pessoas = participantes.map(p => ({ id: p.id, alta: p.nivel === 'High', s: p.questMvpa > p.acelMvpa }))
const noGrupo = (p: { alta: boolean }) => filtro.value === 'todos' || (filtro.value === 'alta' ? p.alta : !p.alta)
const grupo = computed(() => pessoas.filter(noGrupo))
const comS = computed(() => grupo.value.filter(p => p.s).length)
const prob = computed(() => (comS.value / grupo.value.length).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }))
const notacao = computed(() => ({ todos: 'P(S)', alta: 'P(S | Alta)', naoAlta: 'P(S | não Alta)' })[filtro.value])
</script>

<template>
  <div class="kx-condicional">
    <div class="botoes" role="group" aria-label="Escolher o grupo">
      <BotaoMagnetico :class="{ ativo: filtro === 'todos' }" @click="filtro = 'todos'">Todos (18)</BotaoMagnetico>
      <BotaoMagnetico :class="{ ativo: filtro === 'alta' }" @click="filtro = 'alta'">Nível Alto (13)</BotaoMagnetico>
      <BotaoMagnetico :class="{ ativo: filtro === 'naoAlta' }" @click="filtro = 'naoAlta'">Não Alto (5)</BotaoMagnetico>
    </div>

    <div class="pontos">
      <div v-for="p in pessoas" :key="p.id" class="ponto" :class="{ s: p.s, fora: !noGrupo(p) }">
        <span>{{ p.id }}</span>
      </div>
    </div>

    <div class="legenda">
      <span><i class="bola s" /> disse mais do que o aparelho mediu (S)</span>
      <span><i class="bola" /> disse menos</span>
    </div>

    <div class="resultado" aria-live="polite">
      <span class="notacao">{{ notacao }}</span> = {{ comS }} ÷ {{ grupo.length }} = <strong>{{ prob }}</strong>
    </div>
  </div>
</template>

<style scoped>
.kx-condicional { display: grid; gap: .9rem; }
.botoes { display: flex; gap: .5rem; flex-wrap: wrap; }
button { font-family: var(--kx-font-display); font-weight: 600; padding: .4rem .85rem; border-radius: 999px; border: 1px solid var(--kx-borda); background: transparent; color: var(--kx-text-soft); cursor: pointer; transition: all .2s; }
button.ativo, button:hover { border-color: var(--kx-magenta); color: var(--kx-text); box-shadow: 0 0 16px color-mix(in srgb, var(--kx-magenta) 45%, transparent); }
button:focus-visible { outline: 2px solid var(--kx-ciano); outline-offset: 2px; }
.pontos { display: grid; grid-template-columns: repeat(9, 1fr); gap: .5rem; }
.ponto { aspect-ratio: 1; border-radius: 50%; display: grid; place-items: center; font-size: .62rem; font-family: 'JetBrains Mono', monospace; border: 1px solid var(--kx-magenta); color: var(--kx-magenta); transition: opacity .3s, transform .3s, box-shadow .3s; }
.ponto.s { border-color: var(--kx-ciano); color: var(--kx-bg); background: var(--kx-ciano); box-shadow: 0 0 12px color-mix(in srgb, var(--kx-ciano) 60%, transparent); }
.ponto.fora { opacity: .12; transform: scale(.8); box-shadow: none; }
.legenda { display: flex; gap: 1.2rem; font-size: .8rem; color: var(--kx-text-muted); }
.bola { display: inline-block; width: .7rem; height: .7rem; border-radius: 50%; border: 1px solid var(--kx-magenta); margin-right: .3rem; vertical-align: middle; }
.bola.s { background: var(--kx-ciano); border-color: var(--kx-ciano); }
.resultado { font-family: var(--kx-font-display); font-size: 1.5rem; color: var(--kx-text); }
.resultado strong { color: var(--kx-ciano); }
.notacao { color: var(--kx-magenta); }
</style>
