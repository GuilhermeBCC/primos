---
id: LAB-INEVITABILIDADE-ESTRUTURAL-PRIMOS-RAMSEY
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: encerrada
desfecho: abandonada
origem_legada: legacy/labs/inevitabilidade_estrutural_primos_ramsey/
origem: migracao do conceito de lab, a partir de obsidian/labs
criado_em: 2026-08-12
atualizado_em: 2026-08-31
---

# LAB-INEVITABILIDADE-ESTRUTURAL-PRIMOS-RAMSEY — inevitabilidade_estrutural_primos_ramsey

## Objeto


Formulado pelo diretor (agente-1) em 2026-08-14, a partir de `obsidian/labs/inevitabilidade_estrutural_primos_ramsey/LOG_HISTORICO.md` (estados de 29/jul a 02/ago) e `README.md`, congelados no bundle de `T-034`:

O **déficit de cliques `delta_k(n) = N_k(TCG_n) / <N_k(nulo com graus preservados)>`** do grafo de disjunção aritmética `TCG_n` — sobra resíduo **aritmético** em `delta_k` depois de casar, por construção, viabilidade de produto, `nUniversais`, densidade e `cvGraus`? A leitura viva é **binária**: `tcgDentroDaFaixa_k(F) = true` e `tcgDentroDaFaixa_k(R) = false`, 6/6 células nos dois alvos de mistura já medidos.

Estado do denominador (`OP-037`): `<N_k(nulo)>` **não tem assintótica publicada conhecida** para grafos densos com graus `Theta(n)`-heterogêneos; há um candidato forte não verificado (Isaev-McKay, `arXiv:2508.18731`). O numerador já é literatura (Tóth 2002).

## O que este lab NÃO é


- Não é o ramo Paley: **encerrado** neste lab como validação numérica de literatura (Artigo 5.3);
- Não é o clique máximo `omega(P_p)` — objeto de `LAB-RAMSEY-PALEY-CLIQUE`;
- Não é o isomorfismo/hash de grafos pequenos — objeto de `LAB-RAMSEY-ISOMORFISMO-5V`;
- Não é o espectro do grafo de coprimalidade em `Z` ou `Z[i]` — objeto de `LAB-GENERALIZACAO-ESPECTRAL-ALGEBRICA`;
- Não é a exposição narrativa "primos e Ramsey como estruturas inevitáveis" (Green-Tao, Szemerédi, Schur): é motivação R0 do `README`, e não admite critério de morte.

## Herança

Lab legado em `legacy/labs/inevitabilidade_estrutural_primos_ramsey/`. O conteudo permanece la e nao foi migrado; o que migra aqui e a ENTIDADE, para que o fluxo saiba que esta pesquisa existe e esta aberta.

## Critério de encerramento

Formulado pelo diretor (agente-1) em 2026-08-14: encerra pelo B-009, cujos cinco desfechos ja
sao terminais por desenho -- ou a IPR-P-002 e escrita, ou a linha delta_k e arquivada, desfecho
abandonada. Resolvido em 2026-08-31 (OP-090+OP-168, absorvidas). O objeto Objeto deste lab.md,
formulado por T-034 lendo LOG_HISTORICO.md (arquivo de estados SUPERADOS que o proprio lab manda
nao ler no ciclo normal), tratava delta_k como pergunta viva -- divergencia com a fonte corrente
do proprio lab legado. Conferido diretamente em
fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/LOG_PESQUISA.md (linhas 21-25,
"Estado atual" em 546-565): a linha H5/delta_k foi ARQUIVADA POR MEDIDA em 2026-08-03 (N-008,
desfecho C pre-registrado) -- no alvo de mistura convergido, delta_k nao separa TCG_n de um
sistema de conjuntos com a mesma incidencia. Negativo limpo e ganho, sem promocao. IPR-P-002
nunca foi aberta. O portao do proprio B-009 esta satisfeito pelo lado 'arquivada': desfecho
abandonada. As unicas frentes que restam (H1, H2, H4) sao R0, nunca testadas, e NUNCA foram
objeto formulado deste lab -- LOG_PESQUISA.md e explicito que formaliza-las e "decisao de agenda"
ainda pendente, nao continuacao do objeto atual. Retomar exige diretor formular objeto novo a
partir de H1/H2/H4 (ou abrir lab novo), decisao que fica para quando alguem fizer essa
formulacao -- nao inventada aqui. O achado de OP-168 sobre arXiv:2508.18731 (nao cobre o
denominador de delta_k) fica sem objeto: o denominador so importava enquanto delta_k era
perseguida.

## Técnicas descartadas

<!-- Append-only. Cada linha: técnica, por que falhou, e onde está a evidência.
     Existe para impedir que um agente repita tentativa já marcada como falha —
     dado se recomputa, tentativa fracassada se repete. -->

- Ler `delta_k` como discriminante de heterogeneidade aritmética de graus: **medido e falso** — `K(P,2)`, exatamente regular (`cvGraus = 0`), tem `delta_k < 1` com 15,4-51,9 sigma. Exclusão dura sozinha produz déficit, e no par casado em densidade o **regular** tem o déficit maior. Evidência: `N-004`, célula do `D-001`.

- Enunciar o contraste `delta_TCG < 1 = delta_Paley` sem qualificador de ordem: é específico de `k=3` — cai ~95x em `k=4` (`N-001`) e **se inverte** em `k=5` (0,79x em `q=101`, `N-002`).

- Pré-registrar qualquer **valor** da escada `zTriagem_k`: ela foi medida inteira num alvo de mistura de `20.` incidências que o próprio lab mede como **não convergido** (drift monotônico em `k`, negativo em 6/6 células). Mudar o alvo por fator 5 desloca `z(F)` em +0,342/+0,386/+0,435, comparável ao valor inteiro alegado (0,826/0,960/1,115). Sobrevive só a leitura binária. Evidência: `N-006` §4.2, `PP-001`.

- Citar `grauMin(TCG_n)` em critério pré-registrado antes de reconciliar: `N-005` §3.1 dá 8/10/14/16 e `N-006` §5.1 dá 7/9/11/13 para `n=30/40/50/60` — duas notas **aceitas**, mesma quantidade, divergentes em 4/4, com todas as outras colunas do portão coincidindo (§43, família `LT-006`/`LT-014`).

## Dados a conferir

<!-- A conferir: o inventario do lab legado ainda nao foi verificado nesta camada. -->
