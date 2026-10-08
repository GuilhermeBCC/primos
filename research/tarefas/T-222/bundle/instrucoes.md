---
id: bundle:f72e6a16-05eb-41b6-a843-8f7842c962f1:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:f72e6a16-05eb-41b6-a843-8f7842c962f1
---

# Instrucoes

Origem: ordem direta do dono em 2026-10-08 ('Pode iniciar a pesquisa relacionada aos primos'), sob DEC-012. Tarefa do dono: entra na frente de tudo (planejador.md secao 4). Admitida como frente do piloto de DEC-008 em research/governanca/piloto-frente-admitida.md. CONTEXTO. E o passo 1-2 do 'Teste minimo futuro' de fontes-legadas/labs/sato_tate_vertical_cliques/teorias/preparacao_c6_w3_bloqueada.md: fixar uma estrutura comum por transitividade, contar c4 na estrutura condicionada por metodo direto, e so depois comparar. A camada abaixo ja fechou assim: c5(P_p) = p(p-1) c3(Gamma)/40 com c3(Gamma) = S_512/3072 (fontes-legadas/labs/sato_tate_vertical_cliques/STATUS_GLOBAL_POS_512.md; research/linhagens/stv/STV-N-001.md). O fator 60 do objetivo e a mesma conta de incidencia (p(p-1)/4 arestas, 15 arestas por 6-clique, transitividade de arestas de P_p) e e hipotese a conferir, nao dado. T-095 (research/tarefas/T-095/outbox) tem contagens diretas c_k e o gate de tautologia; reuse como controle independente, nao como substituto da sua contagem. O QUE FAZER. (1) Contar c4(Gamma_p) por duas implementacoes independentes (ex.: JS e C++), que precisam concordar em todo p. (2) Conferir a identidade do fator 60 contra c6 direto em todos os p onde c6 direto for viavel, declarando quantos. (3) Definir u_p e T5(p) exatamente como STATUS_GLOBAL_POS_512.md os usa, e alpha(p) pela LMFDB 16.3.c.a com fonte; medir o posto da base antes do ajuste e declarar colinearidades (alpha pode ser combinacao de u). (4) Para d = 0,1,2,3, ajustar em aritmetica exata (racionais), declarar numero de parametros, numero de equacoes e excesso; um sistema fecha ou nao fecha, sem limiar de residuo. (5) Gate de tautologia: computar a mesma grandeza com o simbolo de Jacobi para q composto = 1 mod 4 e avaliar ali qualquer forma que fechar; se valer em q composto, e identidade formal vazia e se registra assim. (6) Entregar em outbox/resultado.md, com como-regenerar.md, dados em CSV e os comandos. NAO FACA. Nao usar nenhum valor, coeficiente ou invariante de exploratorio_c6/ ou de research/linhagens/stv/STV-dossie-c6.md como entrada. Nao comparar com 20.3.d.a, W3 nem 3F2 nesta tarefa. Nao declarar formula de c6 como resultado nem promover claim: e insumo para o lab. Nao escrever em fontes-legadas/, research/evidencias/ nem REGISTRY. Nao usar grep -i -F juntos. Nao alterar ferramenta nem norma (DEC-012). Criterio de aceitacao: tabela c4(Gamma_p) por p com as duas implementacoes; tabela da identidade do fator 60 com o numero de primos conferidos; tabela por d com parametros, equacoes, excesso, posto e veredito FECHA ou NAO FECHA; resultado do gate em q composto; e a entrega declara o que mediu, o que nao mediu e o limite do que afirma. NAO FECHA em todo d e desfecho valido, nao morte.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### 1. NATUREZA, ESCOPO E SAIDAS (montagem por `agente-4`, 2026-10-08, etapa 0)

Contagem nova e ajuste exato novo. Nenhum numero entra de fora como entrada do ajuste: `c4`,
`c3`, `u_p`, `T5(p)` e `alpha(p)` sao computados pelo programa desta tarefa a partir das
definicoes da secao 2. Numeros de fontes congeladas servem SO como ground truth (secao 4).

Edicao autorizada: somente `research/tarefas/T-222/outbox/`. Obrigatorias: `resultado.md` e
`como-regenerar.md` (a `tarefa.md` exige o segundo; por isso esta no `outbox` do front matter).
Opcionais: `codigo/*.js` e `codigo/*.cpp` (programas com `module.exports` + `require.main ===
module` no JS), `tabelas/*.csv` e `tabelas/*.txt` (dados e saida integral), `propostas.md`.

**Correcao de propriedade feita na montagem.** A `tarefa.md` cita
`research/linhagens/stv/STV-N-001.md`. Pelo manifesto de propriedade
(`research/migracao/propriedade.md`, linha da entidade `STV-N-001`, fase `preparada`), a fonte
autoritativa e a origem legada
`fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/lab/notas/N-001-validacao-numerica-c075-cadeia-s512-c3-k5.md`
(sha256 `014d558f...`, igual ao `Hash legado` do manifesto). Congelar as duas seria dual-write; a
copia `research/` fica em Exclusoes. As definicoes de `u` e `T5` estao na origem legada (tabela
"Comparacao termo a termo", itens 10-12).

### 2. DEFINICOES (fixadas antes de medir)

- `chi(x)`: simbolo de Legendre mod `p` (no gate, simbolo de Jacobi mod `q`, com `chi(x) = 0` se
  `gcd(x, q) > 1`).
- `P_p`: grafo de Paley em `F_p`, `p = 1 mod 4`; `x ~ y` sse `chi(x - y) = 1`.
- `Gamma_p`: subgrafo de `P_p` induzido por `S_p = {x : chi(x) = 1 e chi(x - 1) = 1}` (vizinhanca
  comum da aresta `{0,1}`). `c_k(G)`: numero de subgrafos completos de `k` vertices.
- `u_p = A^2 - B^2`, com `p = A^2 + B^2`, `A` impar, `B` par (N-001 legado, item 12: "o quadrado
  impar menos o par").
- `a_x = -sum_{t in F_p} chi(t(t-1)(t-x))`; `T5(p) = sum_{x=2}^{p-1} chi(x) a_x^2 + (p - 3)` (N-001
  legado, itens 10-11, incluindo o limite inferior `x >= 2`).
- `alpha(p)`: coeficiente da forma CM de peso 3, nivel 16, com CM por `Q(i)`. **A LMFDB nao e
  lida nesta tarefa (sem rede): o rotulo `16.3.c.a` fica `[NAO LIDO]` (AGENTS.md secao 2.11).**
  `alpha` vem de derivacao, por DUAS rotas que tem de concordar em todo `p` da faixa:
  - rota H (caractere de Hecke): para `p = 1 mod 4`, `pi = A + Bi` com `A` impar, `B` par
    (`pi = 1 mod 2` a menos de sinal, o que `pi^2` nao ve); `alpha(p) = pi^2 + conj(pi)^2 =
    2(A^2 - B^2)`; para `p = 3 mod 4`, `alpha(p) = 0`. Caractere `psi((pi)) = pi^2`, condutor `(2)`,
    nivel `|disc Q(i)| * N((2)) = 4 * 4 = 16`, peso `2 + 1 = 3`;
  - rota E (produto eta): coeficiente de `q^n` em `eta(4z)^6 = q prod_{m>=1} (1 - q^{4m})^6`,
    expandido em inteiros exatos.
  Conferencias internas obrigatorias, impressas: H = E em todo primo da faixa; `a(n) = 0` para
  `n = 3 mod 4`; multiplicatividade `a(mn) = a(m)a(n)` para `gcd(m,n) = 1`, `m,n <= 200`; relacao
  de Hecke `a(p^2) = a(p)^2 - chi_{-4}(p) p^2` para `p` impar `<= 40`; cota de Ramanujan
  `|a(p)| <= 2p`. A identificacao de `eta(4z)^6` com o rotulo `16.3.c.a` NAO e conferida; o que
  se afirma e so que `alpha` e a forma de peso 3, nivel 16, caractere `chi_{-4}`, CM por `Q(i)`
  definida acima. Se H e E discordarem, o ajuste roda sem `alpha` e isso e declarado.
- `M_d` (d = 0..3): colunas `p^i * g`, `i = 0..d`, `g in {1, u_p, u_p^2, T5(p), alpha(p)}`;
  parametros = `5(d + 1)`. Equacoes = numero de primos do conjunto de ajuste.

### 3. HIPOTESE, PREDICAO E CRITERIOS (pre-registro; a hipotese e de Guilherme)

- **Hipotese (preparacao_c6_w3_bloqueada.md, "Hipotese futura"):** se `K_6(P_p)` se reduz por
  incidencia a 4-cliques numa estrutura condicionada, o residuo nao polinomial envolve somas de
  genero 2 ou termos `3F2`/modulares. A pergunta desta tarefa e o primeiro filtro: `c4(Gamma_p)` ja
  fecha no modulo de `c5` (`{1, u, u^2, T5}` com o controle CM `alpha`)?
- **Predicoes do executor, escritas agora:** (a) `alpha(p) = 2u_p` em todo primo (colinearidade
  exata; posto de `M_d` = `4(d+1)`); (b) `d = 0..3`: NAO FECHA, por grau: `c4(Gamma_p) ~
  C(p/4, 4)/2^6 ~ p^4/393216` [hipotese; `4^4*24*64 = 393216` por `node -e "console.log(4**4*24*64)"`], e `p^4` nao esta em `M_3`; (c) identidade do fator 60 confere em
  todo `p` conferido (conta de incidencia + transitividade de arestas).
- **Veredito por d:** monta `A x = y` (`y = c4(Gamma_p)`), elimina em racionais exatos (BigInt).
  **FECHA** sse `posto(A) = posto([A|y])` **e** `excesso = equacoes - parametros >= 10`.
  **NAO FECHA** sse `posto([A|y]) > posto(A)`. Consistente com excesso `< 10`: `INDETERMINADO`.
  Publicar tambem `equacoes - posto`. Nenhum limiar de residuo.
- **Conjunto de ajuste:** todos os primos `p = 1 mod 4`, `5 <= p <= 1601` (a faixa e fixada agora;
  se o tempo nao der, o limite efetivo e declarado e o veredito usa so o que as duas
  implementacoes contaram). Sensibilidade (nao muda veredito): mesmo ajuste so com `p >= 101`.
- **Extensao declarada, FORA da tabela de aceitacao:** `d = 4, 5`, mesmas regras. Existe porque a
  predicao (b) diz que `d <= 3` nao alcanca o termo `p^4`; sem ela o NAO FECHA de `d <= 3` nao
  separa "grau insuficiente" de "base insuficiente".
- **Controle positivo do ajustador:** o mesmo ajuste sobre `y = c3(Gamma_p)` contado. Esperado:
  NAO FECHA em `d <= 2`, FECHA em `d = 3` com coeficientes de `S_512/3072`
  (`STATUS_GLOBAL_POS_512.md`). Se falhar, nenhum veredito sobre `c4` vale.
- **Controle nulo:** `y` embaralhado entre primos, 20 seeds, em cada `d` (incl. extensao).
  Qualquer seed que FECHE anula o FECHA daquele `d` (sem poder discriminante).
- **Criterio de morte:** o da `tarefa.md`, sem reescrita. Ramo (3): a identidade
  `c6 = p(p-1) c4/60` falhando em algum `p` conferido proibe o fator 60 na entrega.
- **Rigor pretendido:** R2 (contagem exata, algebra linear exata; sem prova formal).

### 4. GROUND TRUTH (papel secao 3), impresso pelo programa antes de qualquer ajuste

(G1) `|S_p| = (p - 5)/4` e `c3(P_p) = p(p-1)(p-5)/48` contado direto, nos primos onde `c3(P_p)`
for contado; (G2) `c3(Gamma_p)` contado = `S_512/3072` com `u`, `T5` desta tarefa, em TODO primo
da faixa (`STATUS_GLOBAL_POS_512.md`; N-001 legado); (G3) `c4(Gamma_p) = 0` para `p < 97` e
`c4(Gamma_97) = 70` (`STATUS_GLOBAL_POS_512.md`, S1-272 e S1-306); (G4) `c6(P_p)` contado direto
por esta tarefa confere com as colunas `c6_M0/c6_M1/c6_M2` de `T-095/outbox/dados-contagens.csv`
nos primos comuns. Falhou qualquer um: nenhum resultado do programa vale. O ancoramento (G2)
exercita `u`, `T5` e a construcao de `Gamma`; ele NAO exercita `c4` nem `alpha` (OP-447) — `c4`
e conferido por (G3), pelas duas implementacoes e pela identidade do fator 60.

### 5. DUAS IMPLEMENTACOES, c6 DIRETO, GATE

- `c4(Gamma_p)`: JS (bitsets de vizinhos superiores, interseccao recursiva) e C++ (matriz de
  adjacencia, laco sobre arestas e pares de vizinhos comuns superiores). Algoritmos distintos;
  concordancia exigida em todo `p` e todo `q` do gate. O C++ tambem recomputa `|S|`, `c3(Gamma)`,
  `u`, `T5` como conferencia cruzada.
- `c6(P_p)` direto: contagem global de 6-cliques de `P_p` sem usar transitividade (C++),
  obrigatoria para todo `p = 1 mod 4`, `p <= 409` (cobertura de T-095), estendida ate onde o tempo
  permitir; declarar quantos primos.
- **Gate (tarefa item 5):** `q` composto, `q = 1 mod 4`, `9 <= q <= 1001`, `Z/qZ` com simbolo de
  Jacobi. Computar `|S_q|`, `c3(Gamma_q)`, `c4(Gamma_q)` (duas implementacoes), `T5(q)` pela mesma
  formula com Jacobi, `alpha(q)` pela rota E (definida para todo `n`), e todas as representacoes
  `q = A^2 + B^2` (`A` impar, `B` par, `A, B >= 0`). Toda forma que FECHAR (aceitacao, extensao e
  o controle `c3`) e avaliada em cada `q`: "vale em q" se alguma representacao reproduz a contagem;
  `q` sem representacao e "nao avaliavel" e nao conta. Forma que vale em TODO `q` avaliavel (pelo
  menos 5) e **identidade formal vazia**. Se nada fechar, o gate publica as contagens e diz que
  nao ha forma a avaliar.

### 6. PORTAO DE PRECEDENCIA (papel secao 0.2)

Nao se aplica: a tarefa nao afirma novidade; mede pertencimento de uma contagem a um modulo
fixado pelo dono. Nenhuma busca de precedencia foi rodada e nenhuma afirmacao de ausencia de
precedente sai daqui. Precedente interno conhecido e congelado: o lab ja decompos `c4(Gamma_e)`
por orbitas de caracteres (S1-238..S1-310 em `STATUS_GLOBAL_POS_512.md`), sem formula fechada.

### 7. PROMOCAO, CLASSIFICACAO, TEMPO

NAO promover claim; nao declarar formula de `c6` como resultado; nao tocar REGISTRY,
`fontes-legadas/`, `research/evidencias/`. Declare `passou | falhou | inconclusivo | erro` e o
rigor. Tempo de parede e informativo (papel secao 5, OP-440). Execucoes longas em background com
log no scratchpad da sessao. Claim token: `pasta/lease/lease.md`, unica leitura operacional fora
do bundle.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
