<!--
  Sigla com o significado logo embaixo, entre parênteses.
  - padrão: o significado fica embaixo, alinhado pela esquerda, sem afastar o texto ao redor
  - lado="direita": alinha pela direita (para siglas no fim da linha)
  - bloco: sigla e significado centralizados, um em cima do outro (para siglas soltas, como na capa)
-->
<script setup lang="ts">
withDefaults(defineProps<{ s: string; t: string; lado?: 'esquerda' | 'direita'; bloco?: boolean }>(), { lado: 'esquerda', bloco: false })
</script>

<template>
  <span class="sigla" :class="[`lado-${lado}`, { bloco }]"><abbr :title="t">{{ s }}</abbr><span class="significado">({{ t }})</span></span>
</template>

<style scoped>
.sigla {
  position: relative;
  display: inline-block;
  margin-bottom: 0.95em; /* abre espaço embaixo para o significado */
}
abbr { text-decoration: none; }
.significado {
  position: absolute;
  top: 100%;
  left: 0;
  font-family: Inter, ui-sans-serif, system-ui, sans-serif;
  font-size: max(.6em, 9px);
  font-weight: 500;
  font-style: normal;
  letter-spacing: 0;
  text-transform: none;
  line-height: 1.2;
  color: var(--cor-suave);
  white-space: nowrap;
}
.lado-direita .significado { left: auto; right: 0; }

.bloco { display: inline-flex; flex-direction: column; align-items: center; margin-bottom: 0; vertical-align: top; }
.bloco .significado { position: static; margin-top: 2px; }
</style>
