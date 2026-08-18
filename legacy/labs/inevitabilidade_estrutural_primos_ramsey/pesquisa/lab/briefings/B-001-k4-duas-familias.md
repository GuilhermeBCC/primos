# B-001. k=4 nas duas familias: TCG e Paley

Emitido em: 2026-07-26
Executor: Sonnet
Entregavel: nota N-001 em `pesquisa/lab/notas/`

## Consulta ao portao do brain (obrigatoria — AGENTS.md §1, protocolo.md)

Consultados nesta ordem: `obsidian/brain/.research/STATE.md` (snapshot
2026-05-17), `obsidian/brain/.research/RETRACTIONS.md` (R-01..R-13),
`obsidian/brain/REGISTRY.md` (grep por `clique`, `Paley`, `coprimal`, `Ramsey`,
`grau-preserv`, `Maslov`, `Sneppen`, `beta-model`, `configuration model`,
`deficit`).

Achado: a **F-09** (`Algebra Aritmetica de Cliques em Grafos de Paley`,
C-078/C-080/C-083) trabalha **formulas fechadas c_k(p)** para o polinomio de
clique de um Paley graph fixo — pergunta estruturalmente diferente da deste
lab. Aqui o objeto e o **deficit** `δ_k(n ou q) = N_k / ⟨N_k(null
grau-preservado)⟩`, uma razao empirica contra um null especifico, nao uma
formula fechada em `p`. Nenhuma das 13 retratacoes toca coprimalidade,
grau-preservado (Maslov-Sneppen/double-edge swap) ou beta-model. **Tema nao
aparece** no REGISTRY sob esses termos — ausencia registrada, nao prova
originalidade (§17). Nenhum claim CONFIRMADO a evitar re-pesquisar, nenhum
RETRATADO a evitar reutilizar. Prossiga.

## Pergunta aberta

Em k=3, sob o MESMO protocolo (swap grau-preservado, 20 seeds):
`δ_∞(3)`(TCG) ≈ 0,929 (Exp07) e `δ_∞(3)`(Paley) → 1,0000 (Exp09), contraste de
436×. Isso se estende a k=4?

- `N_4(TCG_n) / ⟨N_4(null grau-preservado)⟩` converge para algo < 1, como k=3?
- `N_4(Paley_q) / ⟨N_4(null grau-preservado)⟩` converge para 1, como k=3?
- O contraste TCG-vs-Paley de k=3 (436×) cresce, encolhe ou se mantem em k=4?

Sem hipotese de valor fixada — e o item 1 do ranking em `../../LOG_PESQUISA.md`
("Proximos experimentos"), continuacao natural de H5d/H5g.

## Faixas de dados autorizadas

- **TCG_n**: `n ∈ {30,35,40,45,50,55,60}` — mesmo `NS_EMPIRICAL` de
  `codigo/exp07_beta_model_core.js`. Reaproveitar (por leitura/adaptacao, nao
  copia cega) o peeling de universais e o swap grau-preservado de `exp07`,
  trocando a contagem de K3 por K4.
- **Paley P_q**: `q ∈ {29,53,101,149,197,293,389}` — mesmo `QS` de
  `codigo/exp09_paley_discriminante.js`. Mesmo swap, mesma troca K3→K4.
- Extensao a escalas maiores ("regime analitico" como `NS_ANALYTIC` do exp07)
  fica a criterio do executor **desde que declare o custo**: `E[K4]` sob o
  beta-model NAO e `tr(P^3)/6` como em K3 — e uma soma sobre quadruplas,
  `O(n^4)` por definicao. Se ficar inviavel, relatar ate onde foi e por que
  parou, em vez de improvisar aproximacao nao pre-registrada.
- **PROIBIDO** perseguir forma fechada de `δ_∞(4)` via configuration model
  (Newman esparso / Chung–Lu denso) — 2 becos sem saida ja documentados para
  k=3 no `LOG_PESQUISA.md` ("O que NAO fazer", item 2). Nao repetir a tentativa
  para k=4 nesta exploracao.
- Tudo que for tocado fica CONTAMINADO para confirmacao futura (regra padrao
  do protocolo).

## Orcamento da exploracao

- Scripts descartaveis SOMENTE em `pesquisa/lab/scratch/` (ex.:
  `B001-k4-tcg-paley.js`). NAO escrever em `codigo/` — promocao a script
  permanente e papel do executor de confirmacao, nao do explorador.
  NAO promover nada em `hipoteses.md`/`avancos.md`.
- >= 20 seeds por escala (padrao ja usado no lab: `SEEDS` de exp07/exp09);
  reportar `media ± desvio`.
- Sem teto rigido de tempo, mas contagem de K4 por bitset em n=60 deve rodar em
  minutos. Se uma escala ficar cara demais, reduza o conjunto testado e
  declare exatamente quais escalas foram tocadas.

## Formato da nota esperada

- Tabela `δ_4(TCG_n)` e `δ_4(Paley_q)` por escala, lado a lado com os `δ_3`
  correspondentes (ja conhecidos de exp07/exp09), para comparacao direta.
- Contraste TCG vs Paley em k=4 (fator de razao) comparado ao 436× de k=3.
- Leitura explicita de estrutura vs ruido: desvio-padrao das 20 seeds vs a
  diferenca observada entre as duas familias.
- Faixas efetivamente tocadas (se precisou reduzir `NS_EMPIRICAL`/`QS` por
  custo computacional, declarar quais e por que).
- Recomendacao explicita ao final: descartar / explorar mais / propor — e, se
  propor, qual pergunta a proposta `IPR-P-NNN` pre-registraria (ex.: "δ_∞(4)
  discrimina heterogeneidade aritmetica de graus, replicando H5g em k=4").

## Cautelas obrigatorias (`../../LOG_PESQUISA.md`, secao "O que NAO fazer")

1. Nao tratar excesso/deficit vs `G(n,p)` simples como evidencia — condicionar
   SEMPRE ao null grau-preservado (item 1 do LOG; custo real: H5b foi refutada
   com reversao de sinal por pular esse passo).
2. Nao perseguir forma fechada de `δ_∞(4)` via configuration model — ja
   fracassou 2× para k=3, nas duas direcoes (item 2 do LOG).
3. Nao tratar vertices universais (grau n−1) probabilisticamente. Se optar por
   decompor o TCG como no exp07, **nao assuma que a formula de k=3
   (`C(u,3) + C(u,2)·n_c + u·m_c + T_core`) vale para k=4 sem rederivar** — os
   termos cruzados universais×core mudam de forma em K4 (item 4 do LOG,
   adaptado).
4. Gate de tautologia (§44) **nao se aplica** aqui: `δ_∞(k)` e quantidade
   puramente combinatoria (razao empirica contra um null), nao formula fechada
   alegando conteudo aritmetico especifico de `p` (item 7 do LOG).
