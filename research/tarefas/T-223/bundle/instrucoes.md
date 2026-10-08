---
id: bundle:a720d2eb-f8af-4278-bf86-8687320e29b4:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:a720d2eb-f8af-4278-bf86-8687320e29b4
---

# Instrucoes

Proposta pelo executor de T-222, confirmada por agente-2. Motivo declarado: RES-T-222 mediu NAO FECHA em todo d = 0..5 (posto([A|y]) = posto(A) + 1 em todos), inclusive na extensao d = 4, 5 que alcanca o termo p^4: a falta nao e de grau, e de gerador. E o passo 3-4 do "Teste minimo futuro" de preparacao_c6_w3_bloqueada.md (expandir por caracteres, separar termos conhecidos), agora com a contagem e o fator 60 conferidos. CRITERIO DE MORTE: o sistema com o invariante novo continua NAO FECHA em todo d <= 5 com os 120 primos p = 1 mod 4 em [5,1601] de RES-T-222 (fonte: tabelas/saida-executar.txt, linha 1, gerada por codigo/executar.js); ou um FECHA que tambem vale em todo q composto avaliavel (identidade formal vazia) NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### 1. NATUREZA, ESCOPO E SAIDAS (montagem por `agente-1`, 2026-10-08, etapa 0)

Ajuste exato novo sobre contagens ja medidas. A hipotese de fundo e de Guilherme Farias Lima
(`preparacao_c6_w3_bloqueada.md`, "Hipotese futura": o residuo nao polinomial de `K_6(P_p)` via
4-cliques numa estrutura condicionada envolve somas de genero 2 ou termos `3F2`/modulares).
Esta tarefa testa UM gerador novo, pre-registrado abaixo, e nada mais.

Entradas: `c4(Gamma_p)`, `c3(Gamma_p)`, `u_p`, `T5(p)` dos 120 primos `p = 1 mod 4`, `5 <= p <= 1601`,
lidos de `research/tarefas/T-222/outbox/tabelas/c4_gamma.csv` (T-222 `concluida`, artefato
imutavel, congelado), e as contagens dos 170 `q` compostos de `gate_contagens.csv`. O executor
RECONTA `c4`, `c3`, `u`, `T5` por implementacao propria (algoritmo distinto dos de T-222) em
todos os 120 primos e em pelo menos 20 `q` compostos, e o ajuste so roda se a recontagem bater
em 100% dos pontos recontados. O invariante novo e computado so por esta tarefa.

Edicao autorizada: somente `research/tarefas/T-223/outbox/`. Obrigatorias: `resultado.md` e
`como-regenerar.md`. Opcionais: `codigo/*.js`, `codigo/*.cpp` (JS com `module.exports` +
`require.main === module`), `tabelas/*.csv`, `tabelas/*.txt`, `propostas.md`.

**Propriedade.** `STV-N-001` e `STV-STATUS-GLOBAL-POS-512` estao em fase `preparada`
(`research/migracao/propriedade.md`): congeladas pela ORIGEM legada em `fontes-legadas/`; as
copias em `research/linhagens/stv/` ficam em Exclusoes (dual-write), como em T-222.

### 2. O INVARIANTE NOVO (pre-registro; nao se troca depois de ver resultado)

Definicoes herdadas sem mudanca (N-001 legado itens 10-12; RES-T-222 secao 3): `chi` = Legendre
mod `p`; `a_x = -sum_{t in F_p} chi(t(t-1)(t-x))`; `T5(p) = sum_{x=2}^{p-1} chi(x) a_x^2 + (p-3)`;
`u_p = A^2 - B^2`, `p = A^2 + B^2`, `A` impar, `B` par.

**Invariante unico pre-registrado: o terceiro momento torcido dos tracos de Legendre,**

    M3(p) = sum_{x=2}^{p-1} chi(x) chi(x-1) a_x^3      (inteiro; termos x = 0, 1 sao nulos)

computado por definicao: tabela `a_x` para todo `x` em `O(p^2)` em inteiros exatos (BigInt na
soma), depois a soma. No gate, a mesma formula em `Z/qZ` com o simbolo de Jacobi (`chi = 0` se
`gcd > 1`), `t` em `0..q-1`, `x` em `2..q-1`.

**Por que este e nao outro (razao escrita antes de medir).** Na expansao por caracteres de
`24*2^14*c4(Gamma_p)` (14 arestas: 8 ancoradas em `0,1` e 6 internas; STATUS S1-239..S1-310), o
termo do grafo de 11 arestas em que um vertice livre `x` liga a `0` e `1` e os outros tres
vertices livres `y, z, w` ligam cada um exatamente a `{0, 1, x}` reduz, somando `y, z, w` (cada um
de grau 3: `sum_y chi(y(y-1)(y-x)) = -a_x`), a `-M3(p)` mais somas com menos variaveis livres
(correcoes de distincao `y = z` etc.). E o analogo, um degrau acima, do papel de `T5` na camada
`c3(Gamma)` (tres vertices livres: momento de ordem 2). O STATUS registra que os graus `0..6` da
expansao fecharam em `p` e `u_p` e que graus `>= 7` nao fecharam em baseline `(p,u)`: o termo de
11 arestas esta nessa faixa. Isto e argumento do executor, nao verificado; NAO implica que
`c4` caiba no modulo com `M3`, porque outras somas de duas variaveis aparecem na expansao.

**Por que nao e combinacao dos geradores ja testados (OP-867, RES-T-222).** Os geradores testados
sao funcoes de `(p, u_p, T5(p))` — polinomios ate `u^3, u*T5, T5^2` —, o fator `(2/p)` e o corte
por classe mod 8. `M3` e uma soma sobre `x` de um cubo de `a_x`, nao uma funcao de `(p, u, T5)`
por construcao. Se ele cai NUMERICAMENTE no span de `p^i*{1,u,u^2,T5}` e medido ANTES do ajuste de
`y` (secao 3, passo P0) e publicado qualquer que seja; se cair, o invariante esta gasto e isso
e o resultado. Nao ha troca de invariante em nenhum caso. O exemplo da tarefa
`sum chi(x)chi(y)chi(x-y) a_x a_y a_{x-y}` e o coeficiente de forma de peso 4 nao foram escolhidos:
o primeiro nao corresponde a nenhum grafo da expansao que o executor saiba nomear; o segundo
arrisca ser reparametrizacao de `T5` (momento torcido de ordem 2), sem conferencia possivel sem rede.

Conferencias internas obrigatorias de `a_x` e `M3`, impressas antes de qualquer ajuste:
(I1) Hasse `|a_x| <= 2 sqrt(p)` (comparado como `a_x^2 <= 4p`) para todo `x` em `2..p-1`;
(I2) `a_x = 2 mod 4` para todo `x` em `2..p-1` (curva de Legendre com 2-torcao completa,
`p = 1 mod 4`) [argumento do executor, a conferencia mede]; (I3) as parcelas
`s(x) = chi(x)chi(x-1)a_x^3` sao invariantes por `x -> 1/x` e `x -> 1-x` (argumento do executor:
`a_{1/x} = chi(x) a_x`, `a_{1-x} = chi(-1) a_x`), conferido para todo `x` nos 120 primos; falhou
(I1)-(I3): nenhum resultado com `M3` vale; (I4) `T5` recalculado pela mesma tabela `a_x` bate com a
coluna `T5` de `c4_gamma.csv` em 120/120.

### 3. HIPOTESE, PREDICAO, VEREDITO, CONTROLES (pre-registro; hipotese de fundo de Guilherme)

- **Hipotese testada:** `c4(Gamma_p)` pertence ao modulo `N_d` = span racional das colunas
  `p^i * g`, `i = 0..d`, `g in {1, u_p, u_p^2, T5(p), M3(p)}`, para algum `d <= 5`.
  Parametros `5(d+1)` (5, 10, 15, 20, 25, 30); equacoes 120; excesso `120 - 5(d+1)` (115..90).
- **P0 (antes de ajustar y):** posto de `A_d` sem `M3` (`B_d`, esperado `4(d+1)` por RES-T-222) e
  com `M3`; publicar `posto(A_d) - posto(B_d)` e o nucleo de `A_d`. Se `< d+1`, declarar a
  colinearidade (quais `p^i*M3` caem no span) antes de olhar `y`.
- **Predicao do executor, escrita agora:** (a) `M3` independente: `posto(A_d) = 5(d+1)` em todo
  `d`; (b) `c4` NAO FECHA em `N_d` para todo `d = 0..5` (o executor espera que mais de uma soma de
  duas variaveis seja necessaria). Predicao nao e criterio: qualquer desfecho e valido.
- **Veredito por d:** eliminacao exata em racionais (BigInt). FECHA sse `posto(A) = posto([A|y])`
  e excesso `>= 10`; NAO FECHA sse `posto([A|y]) > posto(A)`; consistente com excesso `< 10`:
  INDETERMINADO. Publicar `equacoes - posto`. Nenhum limiar de residuo.
- **Sensibilidade (nao muda veredito):** o mesmo ajuste so com `p >= 101` (109 primos).
- **Controle positivo 1 (ajustador):** `y = c3(Gamma_p)` na base `N_d`: esperado NAO FECHA em
  `d <= 2` e FECHA em `d = 3` com coeficientes de `S_512/3072` e coeficientes de `p^i*M3` nulos
  (se `M3` independente). Falhou: nenhum veredito sobre `c4` vale.
- **Controle positivo 2 (coluna M3 plantada):** `y_plant = p*M3 - 5u + T5` (no span de `N_1`):
  esperado FECHA em todo `d >= 1` com esses coeficientes. Falhou: o pipeline do invariante esta
  errado e nenhum veredito vale.
- **Controle nulo 1:** `c4` embaralhado entre primos, 20 seeds, em cada `d`. Qualquer seed que
  FECHE anula o FECHA daquele `d`.
- **Controle nulo 2:** coluna `M3` embaralhada entre primos (20 seeds), `y = c4` verdadeiro, em
  cada `d`. Qualquer seed que FECHE anula o FECHA daquele `d` (o invariante nao discriminaria).
- **Gate em q composto:** toda forma que FECHAR (c4, e os controles positivos 1 e 2) e avaliada nos
  170 `q = 1 mod 4` compostos de `[9, 1001]` (lista e contagens de `gate_contagens.csv` de T-222;
  `M3(q)` computado aqui; `c4(Gamma_q)` reconferido por implementacao propria em >= 20 `q`). "Vale
  em q" se alguma representacao `q = A^2 + B^2` (`A` impar, `B` par, `A, B >= 0`) reproduz o
  valor; `q` sem representacao e "nao avaliavel". Forma que vale em TODO `q` avaliavel (>= 5) e
  identidade formal vazia (ramo 2 do criterio de morte, se for a de `c4`).
- **Criterio de morte (o da `tarefa.md`, sem reescrita):** NAO FECHA em todo `d <= 5` nos 120
  primos; ou um FECHA de `c4` que tambem vale em todo `q` composto avaliavel. Se disparar, a
  transicao e `falhou --por-criterio-de-morte` e isso e resultado, nao erro.
- **Rigor pretendido:** R2.

### 4. GROUND TRUTH (impresso pelo programa antes de qualquer ajuste)

(G1) contagem de primos `p = 1 mod 4` em `[5,1601]` = 120 e lista igual a de `c4_gamma.csv`;
(G2) recontagem propria de `|S_p|`, `c3(Gamma_p)`, `c4(Gamma_p)`, `u_p`, `T5(p)` = colunas de
`c4_gamma.csv` em 120/120, e `c4(Gamma_q)`, `c3(Gamma_q)` = `gate_contagens.csv` em >= 20 `q`;
(G3) `3072*c3(Gamma_p) = S_512` com `u`, `T5` proprios em 120/120 (STATUS); (G4) `c4(Gamma_97) =
70` e `c4 = 0` para `p < 97` (STATUS S1-272/S1-306). O que cada ancora exercita (OP-447): G2-G4
exercitam `c3`, `c4`, `u`, `T5` e a construcao de `Gamma`; NENHUMA exercita `M3`. `M3` e
ancorado so pelas conferencias internas (I1)-(I3) e pelo controle positivo 2.

### 5. PORTAO DE PRECEDENCIA, PROIBICOES, TEMPO

Portao (papel 0.2) nao se aplica: a tarefa nao afirma novidade; mede pertencimento a um modulo.
Nenhuma afirmacao de ausencia de precedente sai daqui. A LMFDB e qualquer literatura nao sao lidas
(sem rede): rotulo de forma modular citado, se algum, sai `[NAO LIDO]`.
NAO usar nada de `exploratorio_c6/`, `STV-dossie-c6.md`, `DOSSIE_C6.md` (nao congelados, nao lidos
na montagem); nao comparar com `W3`, `3F2`, `20.3.d.a`; nao declarar formula de `c6`; nao
promover claim; nao escrever em `fontes-legadas/`, `research/evidencias/`, REGISTRY. Nao usar
`grep -i -F` juntos. Execucoes longas em background com log no scratchpad da sessao. Tempo de
parede informativo. Claim token: `pasta/lease/lease.md`, unica leitura operacional fora do bundle.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
