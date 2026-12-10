# `fontes-legadas/` — as origens do manifesto, fora do legado

Cópias **byte a byte** das 547 origens distintas que `research/migracao/propriedade.md`
declara na coluna `Origem legada`. Criadas em 2026-08-25 na liberação das dependências de
`legacy/`, registrada em
[`OP-414`](../research/oportunidades/OP-414-o-alvo-declarado-passa-a-ser-excluir-legacy-e-a-distancia-me.md).

## Por que existe

Até 2026-08-25 a coluna `Origem legada` apontava para dentro de `legacy/`, e
`research/ferramentas/propriedade.js` exige que o arquivo apontado **exista e bata com o
`hash_legado`** — em toda fase, inclusive depois de `migrada`. O efeito medido: as 630 linhas do
manifesto exigiam a árvore legada viva para sempre, e nenhuma transição de fase soltava uma
linha sequer. Enquanto isso valesse, `legacy/` não podia ser excluída sem quebrar o portão.

A saída não foi afrouxar a regra. Foi **mover os bytes que ela confere** para uma pasta que
sobrevive à exclusão. A verificação continua idêntica: mesmo `sha256`, mesmo `hash_legado`,
mesmo erro se alguém alterar um byte.

## O que isto não é

- **Não é migração.** Nenhuma entidade mudou de fase por causa desta pasta, nenhum campo
  epistemológico foi atribuído, nenhum claim foi promovido ou retratado.
- **Não é a camada nova.** O conteúdo canônico de pesquisa vive em `research/`. Isto aqui é
  o arquivo de origem, preservado para que a proveniência continue conferível.
- **Não é edição.** As cópias são byte a byte. Qualquer diferença faria o portão reprovar.

## Como conferir

```bash
node -e "
const {parseOwnershipFile,validateOwnership}=require('./research/ferramentas/propriedade');
const m=parseOwnershipFile('research/migracao/propriedade.md');
validateOwnership(m, process.cwd(), {warnings: []});
console.log('manifesto valido |', m.records.length, 'registros');
"
```

O comando recalcula o `sha256` de cada origem e compara com o `hash_legado` do manifesto.
Passar significa que os 547 arquivos daqui são idênticos aos que estavam em `legacy/`.

## Proveniência de cada arquivo

O caminho espelha o original sem o prefixo: `legacy/brain/REGISTRY.md` virou
`fontes-legadas/brain/REGISTRY.md`. O caminho legado original de cada entidade continua
registrado no cabeçalho do documento preparado correspondente, em `research/linhagens/`.

---

# O que NÃO está aqui

Esta seção existe porque uma revisão adversarial de 2026-08-26 procurou o que a exclusão de
`legacy/` perderia e achou dois itens que nenhuma cópia cobre. Registrá-los é a diferença
entre uma perda decidida e uma perda descoberta depois.

## 1. `CUDACyclone` — submódulo sem `.gitmodules`

`legacy/engenharia/bitcoin_puzzle/comparativos/CUDACyclone` é um **gitlink** (modo `160000`),
e **não existe `.gitmodules` neste repositório**. A URL do upstream vive apenas dentro de
`.git/`, que vai junto com a pasta. Sem este registro, a referência se perde.

| campo | valor |
|---|---|
| upstream | `https://github.com/jmr2704/CUDACyclone.git` |
| commit fixado | `ac5a0e9751b47d4a872d486823e58aa8b09a2478` |
| data do commit | 2026-06-27 — *Suprime stderr do del e do make clean no PS* |
| estado | `HEAD == upstream/main`; nada local por publicar |

Para recuperar:

```bash
git clone https://github.com/jmr2704/CUDACyclone.git
cd CUDACyclone && git checkout ac5a0e9751b47d4a872d486823e58aa8b09a2478
```

**Limite honesto:** isto depende do upstream continuar no ar. Se o conteúdo importar de
verdade, um espelho local é o único jeito de não depender de terceiro.

## 2. As duas sequências de Mertens — perda aceita, e por quê

`legacy/labs/mertens_oscilacao_segunda_ordem/pesquisa/dados/sequencia-100000-*.json` (5,6 MB)
e `sequencia-1000000-*.json` (46 MB) **não estão no git** e não têm cópia aqui. São citadas
por `pesquisa/diario.md` linhas 21 e 33 como os arquivos de duas medições.

A perda é **decisão do próprio projeto, anterior a esta rodada**, e está escrita no
`.gitignore` do lab:

> *Sequências brutas regeneráveis via `npm run research:export` (52 MB). Princípio do projeto:
> dado gerado regenerável não é conhecimento. As métricas de confirmação, nulas e oráculo NÃO
> são ignoradas — são a trilha de auditoria dos vereditos.*

O que foi conferido em 2026-08-26 antes de aceitar:

- os relatórios `analise-100000-*.md` e `analise-1000000-*.md` **estão rastreados no git** —
  a conclusão sobrevive, só o insumo bruto sai;
- os 8 scripts de `codigo/` **estão 8 de 8 rastreados** — a receita sobrevive;
- `pesquisa-exportar-sequencia.js` não usa `Math.random`, semente nem `Date.now` — a geração é
  **determinística**, então o mesmo comando devolve os mesmos bytes;
- a única dependência dele, `lib/pesquisa.js`, mora **na raiz do projeto**, não no legado —
  sobrevive à exclusão.

**Limite honesto:** os scripts saem da árvore de trabalho junto com `legacy/`. Regenerar depois
exige recuperá-los do git primeiro (`git show <commit>:legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-exportar-sequencia.js`).
É custo de arqueologia, não perda.

## 3. O resto do legado

Dos 4.043 arquivos de `legacy/`, **3.695 estão rastreados no git** e são recuperáveis por
`git show`. Dos 349 não rastreados, 322 são artefato de build (`.pyc`, `.exe`, `.log`, `.aux`,
`.out`, `.cnf`) e os demais estão cobertos pelos dois itens acima.

Uma amostra determinística de 200 arquivos não preservados foi conferida na revisão: o blob de
`HEAD` bate **byte a byte** com o disco em **200 de 200**. A recuperação por git é exata.

---

# 4. O README dos 6 objetivos — item a item, onde cada um sobrevive

Esta seção foi acrescentada em 2026-08-26 a pedido do dono, que colou o conteúdo de
`legacy/brain/README.md` (os 6 objetivos, os benchmarks, as frentes A–H, a bibliografia e a
tabela de retratações) e pediu garantia de que nada dali se perde na exclusão de `legacy/`.

**Veredito: nada se perde.** Abaixo, o que foi conferido e com qual comando.

## 4.1 O documento em si

`legacy/brain/README.md` já tem cópia **byte a byte fora do legado**, rastreada no git:

| cópia | md5 |
|---|---|
| `legacy/brain/README.md` | `ea560fdcf271205a635ca6c5a17a366e` |
| `research/tarefas/T-044/bundle/arquivos/obsidian/brain/README.md` | `ea560fdcf271205a635ca6c5a17a366e` |

Comando: `md5sum legacy/brain/README.md research/tarefas/T-044/bundle/arquivos/obsidian/brain/README.md`
e `diff` entre os dois (saída vazia).

## 4.2 Os 25 arquivos de código citados como "Prova de Código"

**Achado que só aparece agora: os links do próprio README já estão quebrados hoje**, antes de
qualquer exclusão. O README aponta `codigo/spokebit/SpokeBitElevationFracV3.c`; o arquivo real
está em `codigo/objetivos/obj_1_geracao_primos/codigos/spokebit/`. Restaurar do git seguindo os
caminhos do README não acha nada. Por isso a tabela abaixo dá o **caminho real**.

Comando que produziu a coluna `rastreado`: `git ls-files --error-unmatch <caminho>` para cada
linha — **25 de 25 rastreados**.

| citado no README | caminho real em `legacy/` |
|---|---|
| `SpokeBitElevationFracV3.c` | `brain/codigo/objetivos/obj_1_geracao_primos/codigos/spokebit/SpokeBitElevationFracV3.c` |
| `v11_fusion_cayley.c` | `brain/codigo/shared/algoritmos/em_validacao_3/v11_fusion_cayley.c` |
| `crt_primality_extensive.c` | `brain/codigo/objetivos/obj_2_verificacao_primalidade/codigos/crt_primality_extensive.c` |
| `crt_generator_v3.c` | `brain/codigo/objetivos/obj_2_verificacao_primalidade/codigos/crt_generator_v3.c` |
| `fatorador_crt_omp.c` | `brain/codigo/objetivos/obj_3_fatoracao_semiprimos/codigos/fatorador_hibrido/fatorador_crt_omp.c` |
| `v32_rsa_cuda.cu` | `brain/codigo/pesquisas/_labs/codigos/v32_rsa_cuda.cu` |
| `v45_kangaroo_ultimate_135.cu` | `brain/codigo/pesquisas/_labs/codigos/v45_kangaroo_ultimate_135.cu` |
| `v47_algebraic_elevation.cu` | `brain/codigo/pesquisas/_labs/codigos/v47_algebraic_elevation.cu` |
| `v43_puzzle135_spokebit_blocks.cu` | `brain/codigo/pesquisas/_labs/codigos/v43_puzzle135_spokebit_blocks.cu` |
| `large_sieve_primorial.cpp` | `brain/codigo/pesquisas/uniformidade_tensorial_vaughan/codigo/large_sieve_primorial.cpp` |
| `quarto_momento_prova.cpp` | `brain/codigo/pesquisas/uniformidade_tensorial_vaughan/codigo/quarto_momento_prova.cpp` |
| `np_cm_transition.cpp` | `brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp` |
| `funcao_L.cpp` | `brain/codigo/pesquisas/primos_curva_eliptica/codigo/funcao_L.cpp` |
| `schoof.js` | `brain/codigo/pesquisas/primos_curva_eliptica/schoof.js` |
| `analise_z2.py` | `brain/codigo/pesquisas/complexidade_np_bacias_crt/codigo/analise_z2.py` |
| `orquestrador_transicao_fase.py` | `brain/codigo/pesquisas/complexidade_np_bacias_crt/codigo/orquestrador_transicao_fase.py` |
| `cramer_crt.cpp` | `brain/codigo/pesquisas/ponte_mat_cs/codigo/cramer_crt.cpp` |
| `termometro_m2.cpp` | `brain/codigo/pesquisas/ponte_mat_cs/codigo/termometro_m2.cpp` |
| `red_team_rh.cpp` | `brain/codigo/pesquisas/ponte_mat_cs/codigo/red_team_rh.cpp` |
| `weil_w0_v4.cpp` | `brain/codigo/pesquisas/ponte_mat_cs/codigo/weil_w0_v4.cpp` |
| `duplicacao_final.cpp` | `brain/codigo/pesquisas/ponte_mat_cs/codigo/duplicacao_final.cpp` |
| `validacao_forte_rh.cpp` | `brain/codigo/pesquisas/ponte_mat_cs/codigo/validacao_forte_rh.cpp` |
| `sonda_rh_ultra.cpp` | `brain/codigo/pesquisas/ponte_mat_cs/codigo/sonda_rh_ultra.cpp` |
| `ressonador_gaps.cpp` | `brain/codigo/pesquisas/primos_gaps/codigo/ressonador_gaps.cpp` |
| `solver_bs_multi.py` | `brain/codigo/pesquisas/primos_gaps/codigo/solver_bs_multi.py` |

Recuperar qualquer um:

```bash
git show f3d90fe:legacy/brain/codigo/objetivos/obj_1_geracao_primos/codigos/spokebit/SpokeBitElevationFracV3.c
```

`f3d90fe` é o `HEAD` de 2026-08-26, o último commit conferido com `legacy/` ainda na árvore.

**Limite honesto:** depois da exclusão esses 25 arquivos deixam de ser arquivo de trabalho.
Continuam recuperáveis por `git show`, exatos. É arqueologia, não perda — mesmo padrão já
aceito em §2 para os scripts de Mertens.

## 4.3 Os números dos benchmarks

Cada tempo da tabela de recordes foi procurado em `research/` com `git grep -lI`. Todos
aparecem: `191.480` (2 arquivos), `198.009` (3), `252.833` (2), `267.124` (2), `430.736` (5),
`438.843` (2), `550.43` (10), `698.65` (11), `1.7 ns` (2). A afirmação numérica sobrevive na
camada nova; não depende do legado.

## 4.4 Bibliografia, artigos e documentos-espinha

| item do README | onde sobrevive |
|---|---|
| `shared/referencias/referencias.md` | `fontes-legadas/brain/shared/referencias/referencias.md` (cópia byte a byte) |
| `REGISTRY.md` (SSoT, claims e retratações) | `fontes-legadas/brain/REGISTRY.md` |
| `ROADMAP.md` | `fontes-legadas/brain/ROADMAP.md` |
| Bober · Lamzouri · Harper · Kowalski–Sawin · Julia–Spector | citados em `research/` (`git grep -lI`: 3, 10, 6, 6, 8/4 arquivos) |
| `artigos/INDEX.md` e os 10 diretórios de preprint | `artigos/` na raiz do repositório — cópia byte a byte feita em 2026-08-26 |

**Atualizado em 2026-08-26 — a lacuna dos artigos foi fechada.** Quando esta seção foi escrita,
`legacy/artigos/` era o único bloco citado pelo README sem cópia fora do legado: preprints são
consumidores do brain, não origens declaradas no manifesto, e por isso não entram em
`fontes-legadas/`. O dono decidiu copiá-los em vez de aceitar a perda. O acervo agora vive em
[`artigos/`](../artigos/README.md) na raiz — 53 arquivos de `legacy/artigos/` mais 19 de texto
autoral que moravam **fora** daquela pasta, entre eles `paper_primorial_dilation.md`, o preprint
do Objetivo 6 que este README cita nominalmente, e as quatro cópias de `preprint_cm_resonance`,
que o `INDEX.md` marca como *pronto para submissão*. Todos conferidos com `cmp`: 72 de 72
idênticos.

**A biblioteca do `sato_tate` também foi copiada**, no mesmo dia e pela mesma decisão do dono —
ver §5. Com isso não sobra nenhum bloco de conhecimento do legado sem cópia fora dele.

## 4.5 O que a exclusão realmente perde (fecha §1–§3)

Recontagem de 2026-08-26 com `comm -23` entre `find legacy -type f` e
`git -c core.quotepath=false ls-files legacy`:

- **4.043** arquivos em disco, **3.695** rastreados, **349** não rastreados;
- dos 349, **305** são artefato de build (`.pyc`, `.exe`, `.aux`, `.log`, `.out`, `.bin`, `.cnf`);
- os **44** restantes são exatamente os itens já registrados em §1 e §2: o submódulo
  `CUDACyclone` (42 arquivos, incluindo o `.git/` interno) e as 2 sequências de Mertens.

Nada fora dessa lista. Uma varredura anterior sugeriu que os dois
`autocorrelação_longo_alcance.cpp` estariam soltos — **é falso alarme**: `git ls-files` os
imprime com escape octal (`autocorrela\303\247\303\243o`), o que quebra a comparação textual
ingênua. Ambos estão rastreados. Conferido com `git ls-files --error-unmatch`.

`CUDACyclone` foi reconferido: `git status` limpo dentro do submódulo e `SESSAO.md`
(139 linhas, a sessão de 2026-06-27 com os três bugfixes de Windows) **está rastreado no
próprio upstream** — não é arquivo local sem publicar.

## 4.6 O portão já não precisa de `legacy/`

```
node -e "...validateOwnership..."  →  manifesto valido | 630 registros | warnings: 0
```

Rodado em 2026-08-26 com `legacy/` ainda presente: o portão confere os 630 registros contra
`fontes-legadas/` e passa. A dependência que `OP-414` mediu como bloqueante está liberada.


---

# 5. A biblioteca de referências do `sato_tate_vertical_cliques`

Acrescentada em 2026-08-26, por decisão do dono, logo depois da cópia dos artigos.

`legacy/labs/sato_tate_vertical_cliques/referencias/` — **110 arquivos, 26 MB** — foi copiada
byte a byte para `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/`, ao lado dos 141
arquivos daquele lab que já vinham do manifesto. Conferência: `cmp` arquivo a arquivo, **110 de
110 idênticos**, nenhum caindo em `.gitignore`.

## Por que valeu, e por que a primeira leitura estava errada

A §4.4 tinha classificado esse bloco como "literatura de terceiros, recuperável por `git show`".
A contagem por extensão mostrou que isso descrevia mal o conteúdo:

| tipo | n | o que é |
|---|--:|---|
| `.png` | 42 | páginas escaneadas de artigos antigos (Carlitz 1956, Katre–Rajwade 1985 e 1987, Parnami–Agrawal–Rajwade 1982) |
| `.md` | 27 | **auditorias de precedência autorais**, não transcrições — ex.: `AUDITORIA_EVANS_PULHAM_SHEEHAN_1981.md`, `AUDITORIA_PRECEDENCIA_FINAL_K5_C3_T5_PLANO.md` |
| `.pdf` | 23 | os artigos de terceiros propriamente ditos, ~24 deles do arXiv |
| `.txt` | 16 | apoio |
| `.html` | 2 | apoio |

Os 27 `.md` são trabalho do projeto, não de terceiros: cada um registra o que já existia na
literatura antes de um claim ser reivindicado. Perder isso não é perder um PDF baixável — é
perder a checagem de precedência que sustenta o claim. Os 42 `.png` de escaneamento são de
artigos de 1956 a 1987, os menos triviais de reobter.

`sato_tate_vertical_cliques` é o lab carro-chefe da linha de Paley. Esta era a biblioteca de
trabalho dele.

## O que isto muda no contrato desta pasta

O topo deste README diz que `fontes-legadas/` guarda as **547 origens** que
`research/migracao/propriedade.md` declara. Continua verdade, e o portão continua conferindo só
essas. Mas a pasta agora guarda **duas** coisas:

1. as 547 origens do manifesto — conferidas por `sha256` contra `hash_legado`;
2. estes 110 arquivos de referência, que **não** estão no manifesto, não são conferidos pelo
   portão e não mudaram a fase de entidade nenhuma. Estão aqui por preservação, não por
   proveniência.

Quem for auditar o manifesto não deve esperar encontrar estes 110 nele. Quem for procurar a
biblioteca do lab deve procurar aqui.
