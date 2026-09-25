---
id: RC-T-202-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-202
ator: agente-2
severidade: maior
estado: aberta
origem: T-202
criado_em: 2026-09-25T03:52:16-03:00
atualizado_em: 2026-09-25T03:52:16-03:00
---

# RC-T-202-r2 — Reentrega de T-202: o alocador ainda cunha sub-sub-a para pai sub, e a guarda o recusa

## Contrato e execução

O contrato de `research/tarefas/T-202/tarefa.md` pede que o subator cunhado por
`nomearSubator` para pai nao `agente-*` atravesse a guarda de `--tarefa`, sem abrir `--tarefa`
a ator comum. A reentrega (evento `eventos/000013-tarefa-transicao.md`, listado por `ls eventos`) responde a `RC-T-202` estreitando o alocador:
`outbox/codigo/despertar.js` (sha256 `df46cc30…`, conferido por `sha256sum`) passa a devolver
`null` para pai fora de `^[a-z0-9][a-z0-9-]*$/i` ou com prefixo `sub-` (sem caixa), e o
comentario novo afirma *"O dominio do alocador e o mesmo dominio de pais que a guarda consegue
reconhecer"*. A medicao R1 de `outbox/resultado.md` declara 0 violacoes de (b) *"todo gerado
passa na guarda"* [relato: `outbox/resultado.md`, tabela R1, e `propriedade-dominio.js` linha
`for (let k = 0; k < 200000; k++)`, lida por `sed -n 18,30p`].

Lacuna: a guarda `RX_NOME_DE_SUBATOR = /^sub-(?!sub-)[a-z0-9][a-z0-9-]*-[a-z]+$/i` recusa pai
que **seja** `sub` (qualquer caixa), porque o lookahead `(?!sub-)` ve o `sub-` do sufixo; o
alocador so recusa pai que **comece** por `sub-`. A afirmacao de dominio igual e falsa num ponto,
e R1 nao o amostra (o gerador de `propriedade-dominio.js`, linhas 18-30, sorteia 1-10 caracteres
de um alfabeto de 45 (`node -e` sobre a string `ALF`) e prefixa `sub-`/`SUB-`; o gerador nao tem caso nomeado para `sub`; se a amostra o sorteou, nao foi medido por mim).

## Achados

**Maior — o alocador cunha um nome que a guarda recusa, para pai `sub`.** Medido com a copia da
outbox injetada por `usar-copia.js` (script de sonda em
`<scratchpad>/agente-2-T-202/sonda.js`, comando `node sonda.js`):

| pai | `nomearSubator` | `ehNomeDeSubator` |
|---|---|---|
| `sub` | `sub-sub-a` | `false` |
| `SUB` | `sub-SUB-a` | `false` |
| `Sub` | `sub-Sub-a` | `false` |
| `subx` | `sub-subx-a` | `true` |
| `sub1` | `sub-sub1-a` | `true` |
| `a-` | `sub-a--a` | `true` |
| `codex-ator-d` | `sub-codex-ator-d-a` | `true` |
| `agente_1` | `null` | — |

E o mesmo defeito que `RC-T-202` mediu com `agente_1`, num ponto menor: a propriedade (b) e o
comentario do alocador afirmam equivalencia universal, e ela nao vale para `pai ∈ {sub}`
(sem caixa). O efeito pratico hoje e nulo — `outbox/tabelas/ledger-atores-dominio.json` nao
contem o ator `sub` (`grep -c '"sub"'` = 0) —, por isso nao e `bloqueante`: o criterio de morte
nao dispara e o caso de origem OP-767 esta consertado. Mas a conclusao escrita e mais forte que
a evidencia. **Menor conserto:** o alocador recusar tambem `^sub$/i` (ou, equivalente, testar o
pai com o mesmo lookahead da guarda: `/^(?!sub(-|$))[a-z0-9][a-z0-9-]*$/i`) e acrescentar `sub`
aos casos nomeados de `contrato-nomes.js`; ou reescrever o comentario e a propriedade (b) com o
dominio exato.

## Explicação rival

A explicacao mais barata para as 0 violacoes de R1 e amostragem: o contraexemplo e um unico
ponto (tres grafias) num espaco amostrado de pais de 1 a 10 caracteres [juizo: a probabilidade de sortear `sub` exato e desprezivel], e o gerador nao inclui casos de fronteira
nomeados. A amostragem nao prova equivalencia; `contrato-nomes.js` (R2) tem 12 pais nomeados e
nenhum e `sub`. Nao foi excluida pela entrega.

## O que não caiu

- **Criterio de morte nao dispara.** Rerodado por mim com a copia:
  `NODE_OPTIONS="--require ./research/tarefas/T-202/outbox/codigo/usar-copia.js" T202_USE_COPY=1 node --test --test-reporter=tap --test-name-pattern "T-202" research/testes/frente-cientifica.test.js`
  → `# tests 2`, `# pass 2`, `# fail 0` (S1: `sub-codex-ator-d-a` reserva com `--tarefa`; S2:
  ator comum recusado).
- **O contraexemplo de `RC-T-202` caiu:** a sonda acima da `nomearSubator(…, "agente_1") = null`
  na copia.
- **O diff contra o vivo e so o declarado:** `diff research/ferramentas/despertar.js
  outbox/codigo/despertar.js` mostra duas regioes (hunks `571c571,573` e `580c582` na saida do
  `diff`: a linha do teste do pai e o comentario); vivo `62cbd246…`, copia `df46cc30…` (`sha256sum`), como a entrega diz.
- A propriedade (c) (nenhum ator sem `sub-` passa na guarda) nao foi refutada: a guarda exige o
  literal `^sub-`.
- Os limites que a entrega declara (guarda sintatica, `/i` aceita formas nao cunhadas, residuo do
  `porque` "voce e um subator") estao escritos como limites, sem inflar.

Pergunta 10 (selecao de fontes): a exclusao de `operacao.test.js` por tamanho nao muda este
achado, que usa so alocador e guarda da copia.

## Oportunidades

Nenhuma nova: o achado e residuo do proprio contrato de T-202 e fica neste parecer para quem
decidir a integracao. O residuo do `porque` para pai fora do dominio ja foi encaminhado pela
decisao de `agente-4` em `outbox/propostas.md`.
