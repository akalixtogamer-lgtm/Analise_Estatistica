---
theme: default
title: E-sports e saúde física
lang: pt-BR
colorSchema: auto
routerMode: hash
aspectRatio: 16/9
transition: fade
layout: cover
class: text-center
---

# E-sports e saúde física

O que as pessoas dizem fazer é o que elas realmente fazem?

<div class="mt-8 opacity-80">
Probabilidade e Estatística · ADS · Faculdade Senac RJ<br>
Autor: <strong>Luiz Wallace G.M</strong>
</div>

<!--
[0:00 – 0:20] Apresentação rápida. Dica: a tecla "d" alterna entre tema claro e escuro.
-->

---

# A pergunta e os dados

<Entrada>

<div class="grade-3">
<div class="caixa"><strong>1. Descrever</strong><br>Como se distribuem a atividade física e o tempo sentado?</div>
<div class="caixa"><strong>2. Comparar</strong><br>O questionário diz o mesmo que o aparelho?</div>
<div class="caixa"><strong>3. Associar</strong><br>Motivação tem relação com atividade física?</div>
</div>

<div class="mt-6">

- **18 atletas de e-sports** responderam a um questionário **e** usaram um acelerômetro (aparelho de pulso que mede o movimento) por 7 dias
- Base pública da Queensland University of Technology (Austrália) · artigo de Nicholson et al. (2024)

</div>

</Entrada>

<!--
[0:20 – 0:50] Explique o acelerômetro em uma frase. Diga que o artigo tem 796 pessoas, mas os dados individuais são só de 18.
-->

---

# Os números do grupo

<div class="grade-3 mt-4">
<NumeroAnimado :valor="18" rotulo="participantes" detalhe="sem valores ausentes ou duplicados" />
<NumeroAnimado :valor="41.9" :casas="1" rotulo="média declarada" detalhe="minutos por dia de atividade moderada a vigorosa" :atraso="0.2" />
<NumeroAnimado :valor="33.2" :casas="1" rotulo="mediana declarada" detalhe="minutos por dia" :atraso="0.4" />
</div>

<Entrada :atraso="0.8">

<div class="mt-6">

- A **média é maior que a mediana**: poucas pessoas declararam valores muito altos (uma declarou 162,9 min/dia)
- Isso é **assimetria à direita**. Nesse caso, a **mediana** representa melhor o grupo
- Um valor impossível (P01: 1.457 min/dia sentado) foi **mantido**, e depois testamos com e sem ele: a conclusão não mudou

</div>

</Entrada>

<!--
[0:50 – 1:20] Média 41,9 versus mediana 33,2. Valor extremo não é erro: P12 foi mantido.
-->

---

# Declarado × medido

<GraficoDiferencas />

<div class="aviso mt-2">
<strong>13 pessoas</strong> declararam mais do que o aparelho mediu e <strong>5 declararam menos</strong>. A diferença não é igual para todo mundo.
</div>

<!--
[1:20 – 1:50] Cada par de barras é uma pessoa. Azul = o que disse, laranja = o que o aparelho mediu.
-->

---

# Os dois métodos concordam? (Bland-Altman)

<div class="grade-2">
<GraficoBlandAltman />
<div>

- Em média, o questionário ficou **31,1 min/dia acima** do aparelho
- Os limites de concordância vão de **−61,4 a +123,6**
- Para **uma pessoa**, o erro pode ser enorme, para mais ou para menos

<div class="caixa mt-3">
limites = média ± 1,96 × desvio-padrão da diferença
</div>

</div>
</div>

<!--
[1:50 – 2:20] Eixo x: média das duas medidas. Eixo y: diferença entre elas. Linha tracejada: limites.
-->

---

# Probabilidade

<div class="grade-2">
<div>

<GraficoNiveis />
<div class="text-center text-sm opacity-70">518 pessoas · dado <strong>publicado</strong> no artigo</div>

</div>
<div>

$$P(\text{Alta}) = \frac{318}{518} \approx 0{,}614 \qquad P(\text{não Alta}) = 1 - 0{,}614$$

$$\text{IC } 95\% = p \pm 1{,}96\sqrt{\frac{p\,(1-p)}{n}} \Rightarrow 57\% \text{ a } 66\%$$

Evento **S** = "declarou mais do que o aparelho mediu":

$$P(S \mid \text{Alta}) = \frac{11}{13} \approx 85\%$$

$$P(S \mid \text{não Alta}) = \frac{2}{5} = 40\%$$

<div class="aviso">O grupo "não Alta" tem só 5 pessoas: é uma <strong>pista</strong>, não uma conclusão.</div>

</div>
</div>

<!--
[2:20 – 3:00] Probabilidade empírica, intervalo de confiança e probabilidade condicional. O IC só considera o erro do acaso; a amostra foi recrutada online.
-->

---

# Teste de hipóteses (Wilcoxon)

<div class="grade-2">
<div>

$H_0$: os dois métodos **não** diferem<br>
$H_1$: os dois métodos diferem<br>
Nível de significância: $\alpha = 0{,}05$

<div class="caixa mt-3">
<strong>Por que Wilcoxon?</strong> São poucos dados (n = 18) e com valores extremos, então usamos um teste que não exige distribuição normal.
</div>

</div>
<div>

<table class="dados">
<thead><tr><th>Medida</th><th>p</th><th>Após Bonferroni</th></tr></thead>
<tbody>
<tr><td>MVPA</td><td>0,018</td><td class="nao">0,146 · não significativo</td></tr>
<tr><td>MET-min</td><td>&lt; 0,001</td><td class="sim">0,001 · significativo</td></tr>
<tr><td>Tempo sentado</td><td>0,196</td><td>—</td></tr>
<tr><td>Atividade leve</td><td>0,653</td><td>—</td></tr>
</tbody>
</table>

<div class="text-sm opacity-75 mt-2">Bonferroni: com 8 testes, multiplicamos cada p por 8 para reduzir falsos positivos.</div>

</div>
</div>

<!--
[3:00 – 3:40] Só o MET continua significativo depois da correção. Não rejeitar H0 não prova que os métodos são iguais: com 18 pessoas o teste tem pouca força.
-->

---

# Motivação × atividade (Spearman)

<div class="grade-2">
<GraficoSpearman />
<div>

<NumeroAnimado :valor="0.52" :casas="2" rotulo="correlação de Spearman (rs)" detalhe="p = 0,026 · associação positiva e moderada" />

<div class="mt-4">

- Quem tem mais **motivação autônoma** tende a se movimentar mais
- <strong>Correlação não é causa</strong>: pode ser que a motivação leve à atividade, o contrário, ou que um terceiro fator influencie as duas

</div>
</div>
</div>

<!--
[3:40 – 4:10] rs vai de -1 a +1. Não fizemos regressão: com 18 pessoas e valores extremos os pressupostos provavelmente não se sustentam.
-->

---

# Conclusões

<Entrada>

<div class="caixa">
<strong>1. Descrição</strong> — a atividade declarada é assimétrica (média 41,9 &gt; mediana 33,2); 61,4% se declararam muito ativos <em>(dado publicado)</em>.
</div>

<div class="caixa mt-3">
<strong>2. Comparação</strong> — o declarado foi maior que o medido (MET: p &lt; 0,001), mas <strong>5 de 18</strong> declararam menos. Para o tempo sentado não houve diferença significativa.
</div>

<div class="caixa mt-3">
<strong>3. Associação</strong> — motivação e atividade estão associadas (r<sub>s</sub> = 0,52, p = 0,026), <strong>sem indicar causa</strong>.
</div>

<div class="aviso mt-4">
<strong>Evidência × explicação:</strong> a evidência é que declararam mais do que o aparelho mediu. O <em>porquê</em> (memória, vontade de parecer ativo) são hipóteses que precisariam de outros estudos.
</div>

</Entrada>

<!--
[4:10 – 4:40] Três conclusões, uma por pergunta.
-->

---

# Limitações e referências

<div class="grade-2">
<div>

1. **Amostra de conveniência**: não vale para todos os atletas
2. **Autorrelato**: depende da memória
3. **n = 18**: pouca força estatística
4. **Muitos testes**: menos resultados resistem à correção
5. **Medida única**: não permite falar em causa
6. **Artigo**: não refizemos as análises das 796 pessoas

</div>
<div class="text-sm">

**Referências**

Nicholson, M. et al. (2024). *Physical Activity and Self-Determination towards Exercise among Esports Athletes*. Sports Medicine - Open, 10, 40. https://doi.org/10.1186/s40798-024-00700-0

Queensland University of Technology (2024). *Accelerometer and survey data for comparing physical activity and physical activity reporting in Esports*. https://researchdata.edu.au/accelerometer-survey-comparing-reporting-esports/2974972

</div>
</div>

<!--
[4:40 – 5:00] Fechamento. Agradeça e abra para perguntas.
-->
