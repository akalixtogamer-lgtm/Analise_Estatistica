<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { gsap } from 'gsap'
import { reduzirMovimento } from '../composables/useTema'

const props = withDefaults(defineProps<{
  valor: number
  casas?: number
  rotulo: string
  detalhe?: string
  atraso?: number
}>(), { casas: 0, atraso: 0 })

const cartao = ref<HTMLElement>()
const texto = ref('0')
const formatar = (v: number) => v.toLocaleString('pt-BR', { minimumFractionDigits: props.casas, maximumFractionDigits: props.casas })

onMounted(() => {
  if (reduzirMovimento()) {
    texto.value = formatar(props.valor)
    return
  }
  gsap.from(cartao.value!, { y: 24, opacity: 0, duration: 0.7, delay: props.atraso, ease: 'power3.out' })
  const alvo = { v: 0 }
  gsap.to(alvo, {
    v: props.valor, duration: 1.4, delay: props.atraso, ease: 'power2.out',
    onUpdate: () => { texto.value = formatar(alvo.v) },
    onComplete: () => { texto.value = formatar(props.valor) },
  })
})
</script>

<template>
  <div ref="cartao" class="cartao-numero">
    <div class="numero">{{ texto }}</div>
    <div class="rotulo">{{ rotulo }}</div>
    <div v-if="detalhe" class="detalhe">{{ detalhe }}</div>
  </div>
</template>

<style scoped>
.cartao-numero { padding: 1rem 1.25rem; border-radius: 14px; border: 1px solid var(--cor-borda); background: var(--cor-cartao); text-align: center; }
.numero { font-size: 2.6rem; font-weight: 700; line-height: 1.1; color: var(--cor-destaque); font-variant-numeric: tabular-nums; }
.rotulo { font-weight: 600; margin-top: .25rem; }
.detalhe { font-size: .8rem; opacity: .7; margin-top: .25rem; }
</style>
