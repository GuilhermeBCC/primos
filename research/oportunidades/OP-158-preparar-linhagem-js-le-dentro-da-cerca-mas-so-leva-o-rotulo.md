---
id: OP-158
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-051
papel_alvo: agente-cientifico
criado_em: 2026-08-18
medido_em:
  - research/tarefas/T-051/bundle/arquivos/obsidian/labs/sato_tate_vertical_cliques/teorias/auditoria_promocao_s512_c3_k5_v1.md@4dbdcf90c8de
  - research/tarefas/T-051/outbox/linhagens/stv/STV-auditoria-promocao-s512-c3-k5-v1.md@3fde5566de78
atualizado_em: 2026-08-28
---

# OP-158 — preparar-linhagem.js le dentro da cerca mas so leva o rotulo de status: em promocao_s512_c3_k5 linha 58 nivel_rigor R3 e descartada enquanto linha 59 status_global PASSOU e capturada da mesma cerca, e o bloco do preparado exibe R1 como unico rotulo de rigor

## Oportunidade

O extrator de declaracoes de `preparar-linhagem.js` alcanca o interior de cercas ```` ```txt ````,
mas dentro delas reconhece rotulo de **status** e nao reconhece rotulo de **rigor**; corrigida a
assimetria, o bloco `o original declara` do preparado passa a exibir os dois rotulos que a mesma
cerca carrega.

## Por que vale

Medido em `research/tarefas/T-051/outbox/linhagens/stv/STV-auditoria-promocao-s512-c3-k5-v1.md`,
contra a origem congelada
`bundle/arquivos/obsidian/labs/sato_tate_vertical_cliques/teorias/auditoria_promocao_s512_c3_k5_v1.md`:

| linha da origem | conteudo | no bloco do preparado |
|---|---|---|
| 55 | `Status do resultado:` | rotulo, valor vazio na linha |
| 57 | ```` ```txt ```` | abre a cerca |
| **58** | `nivel_rigor: R3 de contabilidade global, herdando blocos locais R3` | **ausente** |
| 59 | `status_global: PASSOU` | presente |
| 60 | ```` ``` ```` | fecha a cerca |

O bloco resultante e
`*"Status: auditoria de rigor."* · *"Nivel de rigor: R1 documental com decisao de classificacao."* · *"status_global: PASSOU"* · *"Status: status: PASSOU"*`:
**R1 aparece como unico rotulo de rigor do documento, e R3 nao aparece**, embora a linha que o
declara esteja dentro da janela de 80 linhas e dentro de uma cerca da qual o extrator
comprovadamente leu a linha seguinte. Nao e forma que o vocabulario nao alcance — e linha
alcancada e descartada, e o descarte cai no rotulo mais alto.

Nao ha perda de corpus: o corpo do preparado e verbatim (22/22 conferidos em T-051), e o texto de
`nivel_rigor: R3` esta la. A perda e de leitura: quem ler o bloco de declaracoes da fase
`preparada` — que existe justamente para nao ter de reler o corpo — lera R1 e nao R3.

Varredura das 22 origens do lote `sato-s2-auditoria` (script sobre `nivel_rigor|nivel de rigor|rigor`
nas 80 primeiras linhas, comparado contra o bloco de cada preparado): **este e o unico caso do lote**.
Isolado, nao sistemico — e por isso barato de fechar.

## Custo estimado

Baixo. Uma regra de reconhecimento no leitor de cerca, mais um caso de teste com a cerca 57–60 de
`auditoria_promocao_s512_c3_k5_v1`. O que a encareceria seria mexer no vocabulario de rotulos como
um todo, e nao e isso que esta pedido aqui.

## Critério de morte

Rodado o extrator corrigido sobre `auditoria_promocao_s512_c3_k5_v1.md`, o bloco
`o original declara` do preparado **nao** conter `nivel_rigor: R3 de contabilidade global` ⟹ o
conserto nao alcancou o caso medido e a tarefa derivada falha. Contra-condicao, no mesmo ato: a
contagem do lote nao pode cair abaixo das 63 declaracoes medidas em T-051 nem reintroduzir
declaracao de valor vazio.

## Busca de duplicata

Buscado em `research/oportunidades/` por `preparar-linhagem`, `vocabulario`, `rotulo`, `rigor`,
`declara` e `cerca`. Encontrados e distintos: `OP-080` (a negativa falsa `o original declara: nada
sobre status ou rigor`, consertada em 2026-08-15 e verificada alcancando este lote em T-051) e
`OP-141` (`preparar-linhagem.js` nao congelado no bundle). Nenhuma trata do interior da cerca nem
da assimetria status/rigor. `OP-079` trata da declaracao de valor vazio do mesmo documento, que em
T-051 ja nao ocorre — e caso vizinho, nao o mesmo.

## Decisão

**Aceita e executada em 2026-08-28.** `preparar-linhagem.js` passou a reconhecer a chave
`nivel_rigor:` pelo mesmo caminho declarativo que já reconhecia `status_global:`. A regressão
`OP-158` cobre os dois rótulos dentro da mesma cerca, e a execução sobre a origem congelada de
`T-051` devolveu as quatro declarações esperadas, incluindo o R3, sem deixar o rótulo vazio.
