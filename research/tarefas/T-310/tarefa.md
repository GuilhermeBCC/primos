---
id: T-310
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-310
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: Morre se, lido o corpo, nenhum enunciado dos dois papers tocar afirmacao do Objetivo 3 ou de claim ligado a ele (o Objetivo 3 e sobre semiprimos fracos via Fermat/Cayley, nao sobre cota assintotica geral).
criado_em: 2026-11-28T02:37:06.175Z
atualizado_em: 2026-11-28T02:56:48.038Z
---

# T-310 — Google Research (Cogentic, Gemini 4) publicou fatoracao incondicional Las Vegas em L_N[1/3,105] e deterministica em…

## Objetivo

Uma tarefa le os dois papers de fatoracao do Cogentic (https://github.com/google-research/google-research/tree/master/cogentic_research_papers, pastas integer_factorization e deterministic_factoring_l34) e diz se algo muda na leitura do Objetivo 3 (fatoracao hibrida de semiprimos). [LIDO - README de integer_factorization, por curl em 2026-11-27]: algoritmo Las Vegas de erro zero, tempo esperado [… cortado pelo planejador: 397 de 821 caracteres; texto integral em research/oportunidades/OP-1020-google-research-cogentic-gemini-4-publicou-fatoracao-incondi.md, secao Oportunidade]

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-1020-google-research-cogentic-gemini-4-publicou-fatoracao-incondi.md (OP-1020). Por que vale: O Objetivo 3 trata da fatoracao; um resultado incondicional em L[1/3] (antes, rigoroso so L[1/2] por fonte secundaria, Lenstra-Pomerance 1992, nao lido) e o marco teorico mais proximo. Fonte secundaria (daily.dev, resumo de comunidade): a constante 105 e muito maior que a do crivo de corpo de numeros heuristico, sem impacto criptografico. Nao revisado por pares; Lean nao publicado. Custo estimado pela oportunidade: Uma tarefa de leitura: copiar verbatim README e paper.pdf das duas pastas para fontes-tNNN/ (licenca: daily.dev diz CC-BY-4.0 para o paper de fatoracao e Apache-2.0 para os demais; conferir no README), ler corpo nas secoes do teorema principal e comparar com o texto do Objetivo 3. Outras 8 pastas (Nash, log-rank, reconstrucao de arestas, log discreto em caracteristica fixa etc.) ficam fora, salvo se a leitura achar ligacao a um objetivo. NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: Morre se, lido o corpo, nenhum enunciado dos dois papers tocar afirmacao do Objetivo 3 ou de claim ligado a ele (o Objetivo 3 e sobre semiprimos fracos via Fermat/Cayley, nao sobre cota assintotica geral). Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.


## EXIGENCIAS DO PLANEJADOR

Acrescentadas por `planejador-OP1020-s1` em 2026-11-27, por ordem do dono no chat ("pode seguir com OP-1020"). `planejar.js` repassa so a primeira linha de cada secao da OP; o que segue vale como contrato.

1. **Fonte em commit fixo.** Resolva o sha de `master` de `google-research/google-research` no dia da execucao e o registre. Copie verbatim, desse commit, as pastas `cogentic_research_papers/integer_factorization/` e `cogentic_research_papers/deterministic_factoring_l34/` (README.md e paper.pdf de cada) para `fontes-t310/google-research-cogentic/`, com sidecar `.meta.md` por arquivo (schema `research/schemas/cabecalho.schema.md`) e `sha256` de cada copia. Confira a licenca no README de cada pasta e a registre no sidecar (a OP relata, por fonte secundaria, CC-BY-4.0 para o paper de fatoracao e Apache-2.0 para os demais; isso e relato, nao fato do repositorio, ate conferir). PDF que nao abrir e vao de literatura (AGENTS.md secao 2.11): registre pelo protocolo de oportunidades e deixe pendente a conclusao que dependia dele.
2. **Ler o CORPO dos dois papers** (AGENTS.md secao 2.11), no minimo: o enunciado do teorema principal, as premissas (o que cada algoritmo assume e o que nao assume) e a secao de comparacao com trabalhos anteriores (Lenstra-Pomerance 1992, se citado). Cada afirmacao sobre os papers leva marcador `[LIDO - secao/teorema]` junto dela. Afirmacao de ausencia ("nao cita X") so com o corpo lido e com motor, denominador e controle positivo (AGENTS.md secao 2.10); `-i` com `-F` e proibido.
3. **Comparar por afirmacao** com o texto do Objetivo 3 em `research/objetivos/OBJETIVOS.md` (bloco do dono, lido sem editar) e com o claim ou dossie ligado a ele, se houver: procure por `fatorador_crt`, `Fermat`, `semiprimo` em `research/` e em `fontes-legadas/` com `node research/ferramentas/busca-literal.js buscar` e declare o resultado (motor, denominador, controle). Diga, por afirmacao do Objetivo 3, se o resultado dos papers a **supera, complementa ou deixa intocada**, sem exagero: o Objetivo 3 e sobre semiprimos fracos via Fermat/Cayley, nao sobre cota assintotica geral; um L[1/3] incondicional nao toca esse enunciado por si so. O contexto assintotico do Objetivo 3 ("sub-exponencial nao basta para 2048 bits") e o ponto onde a leitura pode ou nao tocar.
4. **Numeros de comparacao** (por exemplo, custo estimado para N de 2048 bits sob L_N[1/3,105] contra a constante heuristica do crivo de corpo de numeros que a OP cita so por fonte secundaria): so por script versionado em `outbox/codigo/`, com a constante e a fonte de cada uma declaradas, e a quantidade exata (operacoes, bits, expoente) e o comando que a produz (AGENTS.md secao 2.4). Constante sem fonte lida no corpo fica marcada nao-verificada. Nao omitir os termos o(1) de L_N[a,c] ao extrapolar numero concreto.
5. **Nota datada para `research/objetivos/OBJETIVOS.md`** so como proposta em `outbox/propostas.md`, nunca no bloco do dono; a aplicacao e do `revisor-integrador`, depois de parecer de merito (`FONTES-E-ESCRITA.md` secao 9). Se a leitura concluir "intocado", a proposta pode ser nenhuma e a tarefa morre pelo criterio de morte, que e resultado valido.
6. **Nao compilar Lean**: nao esta publicado (relato da OP). Nao ler as outras 8 pastas, salvo ligacao a um objetivo achada na leitura, e entao so registrar oportunidade.
7. **Autoria e vocabulario**: texto e Lean dos papers sao atribuidos pelo README ao Cogentic (Gemini 4); nao revisados por pares. Escreva "o paper afirma", nao "esta provado". Nao promover claim.
8. **Criterio de morte**: o da OP-1020, copiado acima no campo `criterio_de_morte`.
