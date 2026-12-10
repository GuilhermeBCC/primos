---
id: OP-171
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: arquivada
origem: T-063
papel_alvo: revisor-critico
criado_em: 2026-08-18
medido_em:
  - research/tarefas/T-063/bundle/arquivos/legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/17_kummer_asymptotic_valuation.py@3ffa442a03b9
atualizado_em: 2026-12-10
---

# OP-171 — a coluna Difference do CSV de 17 desvia da lei exata ate 2,2e-16 absoluto e 5,6e-11 relativo, e o "exatamente zero" da Rota 21 linha 66 e falso em 27 das 33 linhas do proprio CSV

## Oportunidade

A linha 66 da Rota 21 afirma verbatim que a discrepancia foi "**exatamente zero** (ou dentro do
limite de maquina $10^{-16}$) para todos os casos"; comparada em racionais exatos contra
`epsilon`, a coluna `Difference` de `kummer_asymptotic_valuation.csv` e diferente de zero em
**27 das 33 linhas**, e portanto a metade forte da frase — o "exatamente zero" — e falsa por
medicao, restando defensavel apenas o parenteses do limite de maquina.

## Por que vale

Medido em `T-063` (secao 7.1 de `RES-T-063`), lendo o CSV congelado integralmente e comparando
contra `epsilon` em racionais exatos: 33 linhas, 27 com desvio diferente de zero, maior desvio
absoluto `2,221e-16`, maior relativo `5,607e-11` em `p=5, m=8`.

A causa foi testada e decide por fenomeno, nao por bug de contagem: e cancelamento catastrofico
na linha 43 de `17` (`avg_val ~ m/2` menos `asymp_val ~ m/2` para obter `epsilon ~ p^-m`). A
predicao que distingue as duas hipoteses e que o desvio **relativo** cresça como `p^m`, e ela se
confirma. Confirmacao independente: o `T` contado por `T-063`, passado pelo **mesmo pipeline
float das linhas 37 a 43 de `17`**, reproduz a mesma anatomia — maior desvio relativo `1,115e-11`
em `p=5, m=7`, `4,619e-12` em `p=3, m=10`, `6,066e-13` em `p=2, m=13` — com uma contagem cuja
correcao esta atestada por cinco portoes de ground truth.

Isto e **adjacente a `OP-160` e nao e ela**: `OP-160` mede que a comparacao **nao existe** no
artefato; esta mede o que a comparacao **daria** se existisse. O que se perde ao nao registrar:
quem for consertar o texto da Rota 21 por `OP-160` vai reescrever a linha 66 sem saber que a
metade forte dela e falsa por medicao, e trocara uma frase sem lastro por outra sem lastro.

## Custo estimado

Muito baixo para a parte de medicao: ela **ja esta feita** e congelada em `RES-T-063` secao 7.1
com os numeros acima, e este documento so a transporta para fora da pasta da tarefa.

O conserto em si e de texto — reescrever a linha 66 da Rota 21 para a unica leitura que a
medicao sustenta (erro absoluto ate `~2,2e-16`, com erro **relativo** crescendo como `p^m`, e
nao "exatamente zero") — mas **toca `obsidian/`, entao nao e ato de agente: e do dono**, pela
mesma razao que `OP-160` e `OP-162` ja declaram nos seus proprios custos. O que resta a este
papel e o julgamento de merito: se o `Status` R4 da linha 7 da Rota 21 sobrevive a esta medicao
somada a de `OP-160`.

## Critério de morte

A tarefa derivada falha se, relendo `kummer_asymptotic_valuation.csv` contra `epsilon` em
racionais exatos, o numero de linhas com desvio diferente de zero **nao** for 27 de 33, ou se o
maior desvio absoluto divergir de `2,221e-16` alem do ultimo bit — nesse caso o defeito aqui
afirmado nao existe como medido e o achado e o proprio erro de medicao de `T-063`. Falha tambem
se o desvio relativo **nao** crescer como `p^m` ao longo do CSV, porque entao a causa nao e o
cancelamento da linha 43 e a explicacao registrada esta errada.

## Busca de duplicata

Buscado na fila com `grep -l -i -E "rota 21|kummer_asymptotic|script .?17|cancelamento|catastrof"`
sobre `research/oportunidades/*.md`. Alcancou `OP-021`, `OP-024`, `OP-031`, `OP-160`, `OP-162`,
`OP-166` e `OP-168`. As tres vizinhas reais foram lidas **integralmente**, nao por trecho:

- **`OP-160`** — a mais proxima, e **nao e esta**. Ela mede que a comparacao **nao existe** no
  artefato (`17_kummer_asymptotic_valuation.py` avalia uma identidade contra ela mesma); esta
  mede o que a comparacao **daria** se existisse. `OP-160` ate antecipa o vazio, dizendo que
  "`T-063` ja existe para produzir a validacao que falta" — este documento e parte do que
  `T-063` produziu. As duas sao do mesmo `papel_alvo` e devem ser resolvidas juntas; esta existe
  para que a linha 66 nao seja reescrita sem o numero que a corrige;
- **`OP-162`** — mesmo `classe_defeito` e mesmo genero de achado, mas **noutro artefato**: ela e
  sobre a linha 65 da **Rota 17** e sobre `kummer_general_carry.csv` (18 linhas nao nulas de 85).
  Alem de nao ser esta, **esta a corrige em parte**: `OP-162` afirma, ao separar quem qualifica
  de quem nao qualifica, que *"A Rota 21 tambem qualifica, na linha 66"*, e a trata como caso
  sadio. A medicao de `T-063` mostra que a linha 66 qualifica **so pela metade** — o parenteses
  do limite de maquina se sustenta, o "exatamente zero" da mesma linha nao —, o que move a Rota
  21 da lista das sadias para a lista das que afirmam exatidao sem lastro. Quem triar `OP-162`
  precisa ver esta;
- **`OP-166`** — trata de quais erros zero entre as Rotas 16 e 21 tem **conteudo empirico** e
  quais eram garantidos por circularidade. Pergunta diferente: a dela e sobre o estatuto do
  teste, a desta e sobre um numero publicado que nao bate. Nao e esta.

`OP-021`, `OP-024`, `OP-031` e `OP-168` casaram so pelo termo generico e foram descartadas na
leitura do titulo e do bloco `## Oportunidade`: nenhuma nomeia a Rota 21, o script `17` nem o
CSV `kummer_asymptotic_valuation.csv`.

## Decisão

**Recusada pelo planejador em 2026-08-31** (revertido no mesmo dia). Conserto de texto na
Rota 21 toca `fontes-legadas/` (ex-`obsidian/`) e o próprio documento remete à mesma razão
declarada em `OP-160`/`OP-162`: é ato do dono, não de agente.

**Reclassificada para `aceita` em 2026-08-31**: `PAPEIS.md` §7 confirma que escrita em
`fontes-legadas/` é reservada ao dono — governança real, não falta de vaga.

**Arquivada pelo planejador em 2026-12-10.** Alvo deixou de existir: a Rota 21 (21_Rota_Teorema_Escala_Asintotica_Valoracao_Kummer.md, linha 66 com 'exatamente zero') e o CSV kummer_asymptotic_valuation.csv sairam com legacy/ (commit 329f324e, 2026-08-26) e nao estao em fontes-legadas/. Reexecutar: git ls-files | grep -v -E '^research/(tarefas|oportunidades|revisoes|avaliacoes)/' | grep -c -i -E '21_Rota_Teorema_Escala|kummer_asymptotic_valuation\.csv' devolve 0 (controle: o mesmo comando com 24_Rota_Fatoracao_Central_Kummer_Preprint devolve 1); git log --diff-filter=D --format=%h -1 -- '*kummer_asymptotic_valuation.csv' devolve 329f324e. Prova completa: bash research/tarefas/T-329/outbox/codigo/verificar.sh (secao OP-171).
