# E-sports e saúde física

Apresentação do trabalho de Probabilidade e Estatística (ADS, Faculdade Senac RJ) sobre atividade física, tempo sentado e motivação de atletas de e-sports.

**Apresentação no ar:** https://akalixtogamer-lgtm.github.io/Analise_Estatistica/

## Sobre o trabalho

Comparamos a atividade física que os participantes declararam em um questionário (IPAQ) com a atividade medida por um acelerômetro de pulso. Usamos estatística descritiva, probabilidade, teste de Wilcoxon e correlação de Spearman.

## Fonte dos dados

Nicholson, M. et al. (2024). Physical Activity and Self-Determination towards Exercise among Esports Athletes. Sports Medicine - Open, 10, 40. https://doi.org/10.1186/s40798-024-00700-0

Queensland University of Technology (2024). Accelerometer and survey data for comparing physical activity and physical activity reporting in Esports. https://researchdata.edu.au/accelerometer-survey-comparing-reporting-esports/2974972

## Como rodar localmente

Precisa do Node.js e do pnpm.

```bash
pnpm install
pnpm dev
```

Para gerar a versão do GitHub Pages: `pnpm build:pages`. O deploy é feito automaticamente pelo GitHub Actions (`.github/workflows/deploy.yml`) a cada push na branch `main`.

## Tecnologias

Slidev, Vue 3, Chart.js e GSAP.

## Autor

Luiz Wallace Gomes Melo
