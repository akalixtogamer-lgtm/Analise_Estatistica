---
theme: default
title: E-sports e saúde física
lang: pt-BR
colorSchema: auto
routerMode: hash
aspectRatio: 16/9
transition: slide-left
layout: cover
class: text-center
---

<SimbolosFlutuantes />

<div class="hero">

<div class="etiqueta">Probabilidade e Estatística</div>

<div class="hero-siglas"><Sigla bloco s="ADS" t="Análise e Desenvolvimento de Sistemas" /><Sigla bloco s="Senac RJ" t="Serviço Nacional de Aprendizagem Comercial do Rio de Janeiro" /></div>

# <TextoEmbaralhado texto="E-sports e saúde física" />

<div class="hero-sub">O que os atletas dizem fazer é o que eles realmente fazem?</div>

<div class="hero-linha" />

<div class="hero-autor">
Autor: <strong>Luiz Wallace G.M</strong>
</div>

</div>

<div class="abs-br m-6 text-xs opacity-50">tecla d alterna o tema claro/escuro</div>

<!--
Eu apresento o tema: vou comparar o que atletas de e-sports dizem fazer de atividade física com o que um aparelho mediu. (Use as setas para avançar.)
-->

---

<div class="etiqueta">O problema</div>

# <TextoRevelado texto="O que eu quero descobrir" />

<div class="text-lg opacity-80 mb-6">Atletas de e-sports passam muitas horas sentados treinando. Será que eles se movimentam o suficiente?</div>

<Entrada>
<div class="grade-3">
<CartaoHolofote cor="ciano"><strong>1. Descrição</strong><br>Como é a atividade física e o tempo sentado desses atletas?</CartaoHolofote>
<CartaoHolofote cor="roxo"><strong>2. Comparação</strong><br>O que eles dizem no questionário é igual ao que o aparelho mede?</CartaoHolofote>
<CartaoHolofote cor="magenta"><strong>3. Associação</strong><br>Quem tem mais motivação para se exercitar se movimenta mais?</CartaoHolofote>
</div>
</Entrada>

<!--
Eu fiz três perguntas: uma para descrever, uma para comparar e uma para ver se duas coisas andam juntas.
-->

---

<div class="etiqueta">Os dados</div>

# <TextoRevelado texto="Meus dados" />

<div class="opacity-80 mb-5">Base pública da Queensland University of Technology (Austrália), ligada ao artigo de Nicholson et al. (2024). Questionário online em 2022 e um aparelho de pulso (acelerômetro) usado por 7 dias.</div>

<div class="grade-4">
<NumeroAnimado :valor="796" rotulo="pessoas no estudo" cor="ciano" />
<NumeroAnimado :valor="518" rotulo="com nível de atividade" cor="ciano" :atraso="0.15" />
<NumeroAnimado :valor="470" rotulo="com tempo sentado" cor="ciano" :atraso="0.3" />
<NumeroAnimado :valor="18" rotulo="com acelerômetro" detalhe="dados que analisei" cor="magenta" halo :atraso="0.45" />
</div>

<div class="aviso mt-6">Só tenho os dados de cada pessoa para os <strong>18</strong> que usaram o acelerômetro. Os números das 796 pessoas vêm do artigo.</div>

<!--
Eu destaco que cada análise tem um número diferente de pessoas.
-->

---

<div class="etiqueta">Preparação</div>

# <TextoRevelado texto="Preparando os dados" />

<Entrada>
<div class="grade-2">
<CartaoHolofote cor="ciano"><strong>0</strong> valores faltando e <strong>0</strong> linhas repetidas</CartaoHolofote>
<CartaoHolofote cor="ciano"><strong>18</strong> participantes: o nº 5 foi excluído porque o arquivo do aparelho deu problema</CartaoHolofote>
<CartaoHolofote cor="roxo"><strong>÷ 7</strong> o questionário estava em minutos por semana; converti para minutos por dia</CartaoHolofote>
<CartaoHolofote cor="magenta"><strong>1.457</strong> min/dia sentado: mais do que o dia tem (1.440). Mantive e testei com e sem ele</CartaoHolofote>
</div>
</Entrada>

<div class="mt-5 text-sm opacity-80"><strong>Tipos de variável:</strong> minutos e motivação são quantitativas contínuas; o nível de atividade (baixo, moderado, alto) é qualitativa ordinal.</div>

<!--
Eu tirei nome e data de nascimento para proteger os participantes.
-->

---

<div class="etiqueta">Pergunta 1 · Descrição</div>

# <TextoRevelado texto="61,4% disseram ser muito ativos" />

<div class="grade-2">
<div>
<GraficoNiveis />
<div class="text-center text-xs opacity-60">518 pessoas · números do artigo</div>
</div>
<div>
<Entrada>
<div class="formula">P(Alta) = 318 ÷ 518 = <span class="destaque-ciano">0,614</span></div>
<div class="formula mt-2">P(não Alta) = 1 − 0,614 = <span class="destaque-neutro">0,386</span></div>
<div class="formula mt-4"><Sigla s="IC" t="intervalo de confiança" /> 95% = p ± 1,96 × √(p(1 − p) ÷ n)</div>
<div class="mt-1">Intervalo de confiança: <strong>de 57% a 66%</strong></div>
<div class="aviso mt-4">A amostra não foi sorteada (participou quem quis), então não representa todos os atletas.</div>
</Entrada>
</div>
</div>

<!--
Aqui eu mostro probabilidade, evento complementar e intervalo de confiança.
-->

---

<div class="etiqueta">Probabilidade na prática</div>

# <TextoRevelado texto="Sorteie você mesmo" />

<div class="grade-2">
<div>

Cada clique sorteia pessoas entre as **518**. Quanto mais sorteios, mais a **frequência de "Alta"** se aproxima da probabilidade **0,614**.

<div class="aviso mt-4">É a ideia de probabilidade empírica: a frequência observada em muitas repetições.</div>

</div>
<Sorteador />
</div>

<!--
Eu clico em "Sortear 100" algumas vezes e mostro a frequência chegando perto de 0,614.
-->

---

<div class="etiqueta">Pergunta 1 · Descrição</div>

# <TextoRevelado texto="Cerca de 10 horas por dia sentados" />

<div class="grade-3">
<NumeroAnimado :valor="600" rotulo="min/dia sentado" detalhe="mediana declarada (n = 470, artigo)" cor="roxo" />
<NumeroAnimado :valor="41.9" :casas="1" rotulo="média declarada" detalhe="min/dia de atividade moderada a vigorosa (n = 18)" cor="magenta" :atraso="0.2" />
<NumeroAnimado :valor="33.2" :casas="1" rotulo="mediana declarada" detalhe="min/dia (n = 18)" cor="ciano" :atraso="0.4" />
</div>

<Entrada :atraso="0.8">
<div class="mt-6">

- A **média ficou maior que a mediana** porque algumas pessoas disseram valores muito altos (uma chegou a 162,9 min/dia)
- O **desvio-padrão** foi 40,5: as pessoas variam muito entre si
- Por isso usei a **mediana**, que não é puxada por valores extremos

</div>
</Entrada>

<!--
Eu explico: mediana é o valor do meio; desvio-padrão mostra o quanto os valores variam.
-->

---

<div class="etiqueta">Pergunta 2 · Comparação</div>

# <TextoRevelado texto="13 de 18 disseram mais do que o aparelho mediu" />

<div class="grade-2">
<GraficoDiferencas />
<div>
<Medidor :valor="72" rotulo="disseram mais do que o aparelho" detalhe="13 de 18 pessoas" />
<Entrada :atraso="0.6">
<div class="formula text-center mt-2">mediana: <strong>33,2</strong> declarados × <strong>6,9</strong> medidos (min/dia)</div>
<div class="text-sm opacity-75 mt-3"><span class="destaque-ciano">Azul</span>: disse mais. <span class="destaque-negativo">Coral</span>: disse menos (5 pessoas). Não dá para dizer que todo mundo exagera.</div>
</Entrada>
</div>
</div>

<!--
Eu mostro que cada barra é uma pessoa.
-->

---

<div class="etiqueta">Pergunta 2 · Teste de hipóteses</div>

# <TextoRevelado texto="Teste de Wilcoxon" />

<div class="grade-2">
<div>

<CartaoHolofote cor="roxo">

<strong><Sigla s="H₀" t="hipótese nula" />:</strong> questionário e aparelho **não** diferem<br>
<strong><Sigla s="H₁" t="hipótese alternativa" />:</strong> questionário e aparelho diferem<br>
<strong><Sigla s="α" t="nível de significância" /> = 0,05:</strong> se p ≤ 0,05, rejeito H₀

</CartaoHolofote>

<div class="text-sm opacity-80 mt-4">Usei Wilcoxon porque os dados são <strong>pareados</strong> (a mesma pessoa medida de dois jeitos) e <strong>não são normais</strong>.</div>

</div>
<div>

<table class="dados">
<thead><tr><th>Medida (n = 18)</th><th>p</th><th>Decisão</th></tr></thead>
<tbody>
<tr v-click><td><Sigla s="MET-min" t="equivalente metabólico × minutos" /> por semana</td><td>&lt; 0,001</td><td class="sim">rejeita H₀</td></tr>
<tr v-click><td>Atividade moderada a vigorosa</td><td>0,018</td><td class="sim">rejeita H₀</td></tr>
<tr v-click><td>Tempo sentado</td><td>0,196</td><td class="nao">não rejeita H₀</td></tr>
<tr v-click><td>Atividade leve</td><td>0,653</td><td class="nao">não rejeita H₀</td></tr>
</tbody>
</table>

<div v-click class="aviso mt-4">Não rejeitar H₀ não prova que são iguais: com só 18 pessoas o teste tem pouca força.</div>

</div>
</div>

<!--
A cada clique eu mostro uma linha da tabela. Eu explico que o p-valor é a chance de ver uma diferença desse tamanho se H0 fosse verdadeira.
-->

---

<div class="etiqueta">Pergunta 3 · Associação</div>

# <TextoRevelado texto="Mais motivação, mais atividade" />

<div class="grade-2">
<div>
<GraficoRai />
<div class="text-center text-xs opacity-60">mediana do <Sigla s="RAI" t="índice de autonomia relativa" /> por nível · números do artigo</div>
</div>
<div>
<GraficoSpearman />
<div class="text-center text-xs opacity-60">motivação × <Sigla s="MET-min" t="equivalente metabólico × minutos" /> por semana medidos pelo aparelho</div>
</div>
</div>

<div class="grade-2 mt-2">
<NumeroAnimado :valor="0.52" :casas="2" rotulo="correlação de Spearman (rs)" halo detalhe="p = 0,026 · positiva e moderada (n = 18)" cor="ciano" />
<div class="aviso">O <strong><Sigla s="RAI" t="índice de autonomia relativa" /></strong> mede a motivação: quanto maior, mais a pessoa se exercita porque gosta. <strong>Correlação não é causa.</strong></div>
</div>

<!--
Eu explico que rs vai de -1 a +1. Não sei se a motivação faz a pessoa se mexer mais ou o contrário.
-->

---

<div class="etiqueta">Probabilidade condicional</div>

# <TextoRevelado texto="Quem diz ser muito ativo exagera mais?" />

<div class="grade-2">
<div>

Evento **S** = disse mais atividade do que o aparelho mediu.

A barra **"|"** se lê **"dado que"**. Escolha um grupo e veja a probabilidade mudar.

<div class="aviso mt-4">O grupo "não Alto" tem só 5 pessoas, então pode ser acaso: é uma pista, não uma conclusão.</div>

</div>
<ProbCondicional />
</div>

<!--
Eu clico em cada botão: P(S) = 0,72; P(S | Alta) = 0,85; P(S | não Alta) = 0,40.
-->

---

<div class="etiqueta">Conferência</div>

# <TextoRevelado texto="Meus cálculos batem com o artigo" />

<table class="dados mt-4">
<thead><tr><th>Resultado</th><th>Artigo</th><th>Meu cálculo</th></tr></thead>
<tbody>
<tr v-click><td>Participantes com acelerômetro</td><td>18</td><td class="sim">18</td></tr>
<tr v-click><td>Mediana da atividade (questionário × aparelho)</td><td>33,2 × 6,9</td><td class="sim">33,2 × 6,9</td></tr>
<tr v-click><td>p do Wilcoxon (atividade moderada a vigorosa)</td><td>0,02</td><td class="sim">0,018</td></tr>
<tr v-click><td>p do Wilcoxon (tempo sentado)</td><td>0,19</td><td class="sim">0,196</td></tr>
<tr v-click><td>Correlação motivação × atividade (<Sigla s="rs" t="coeficiente de Spearman" />)</td><td>0,52</td><td class="sim">0,52</td></tr>
</tbody>
</table>

<div class="mt-5 opacity-80">Refiz as contas no Google Colab com os dados públicos e cheguei aos mesmos resultados.</div>

<!--
Eu mostro que conferi o artigo com o meu próprio código.
-->

---

<div class="etiqueta">Limitações</div>

# <TextoGlitch texto="Até onde os dados deixam ir" />

<Entrada efeito="escala">
<div class="grade-2">
<CartaoHolofote cor="magenta"><strong>Amostra por conveniência</strong><br>Participou quem quis, pela internet. Não representa todos os atletas.</CartaoHolofote>
<CartaoHolofote cor="roxo"><strong>Questionário</strong><br>Depende da memória, e as pessoas tendem a exagerar.</CartaoHolofote>
<CartaoHolofote cor="ciano"><strong>Só 18 pessoas</strong><br>Pouca força estatística: "não significativo" não prova igualdade.</CartaoHolofote>
<CartaoHolofote cor="verde"><strong>Uma única medição</strong><br>Não acompanha as pessoas no tempo, então não prova causa.</CartaoHolofote>
</div>
</Entrada>

<!--
Eu leio as limitações.
-->

---
layout: center
class: text-center
---

<div class="etiqueta">Conclusões</div>

# <TextoEmbaralhado texto="O que os dados mostraram" />

<Entrada efeito="escala">
<div class="grade-3 mt-6 text-left">
<CartaoHolofote cor="ciano"><strong>Descrição</strong><br>61,4% disseram ser muito ativos, e ficam cerca de 10 horas por dia sentados (mediana).</CartaoHolofote>
<CartaoHolofote cor="roxo"><strong>Comparação</strong><br>O questionário mostrou mais atividade do que o aparelho (<Sigla s="MET" t="equivalente metabólico" />: p &lt; 0,001), mas 5 de 18 disseram menos.</CartaoHolofote>
<CartaoHolofote cor="magenta"><strong>Associação</strong><br>Mais motivação anda junto com mais atividade (<Sigla lado="direita" s="rs" t="coeficiente de Spearman" /> = 0,52), mas isso não prova causa.</CartaoHolofote>
</div>
</Entrada>

<!--
Eu respondo as três perguntas.
-->

---

<div class="etiqueta">Referências</div>

# <TextoRevelado texto="Referências" />

<div class="mt-6 grade-2 text-sm">
<CartaoHolofote cor="ciano">

Nicholson, M. et al. (2024). *Physical Activity and Self-Determination towards Exercise among Esports Athletes*. Sports Medicine - Open, 10, 40. https://doi.org/10.1186/s40798-024-00700-0

</CartaoHolofote>
<CartaoHolofote cor="magenta">

Queensland University of Technology (2024). *Accelerometer and survey data for comparing physical activity and physical activity reporting in Esports*. https://researchdata.edu.au/accelerometer-survey-comparing-reporting-esports/2974972

</CartaoHolofote>
</div>

<div class="mt-12 text-center text-2xl font-bold"><MaquinaEscrever texto="Obrigado!" /></div>

<!--
Eu agradeço a atenção.
-->
