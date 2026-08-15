---
id: T-035-resultado
tipo_documento: operacao.entrega
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-1
tarefa_id: T-035
papel: montador-contexto
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# T-035 — resultado

## O que foi feito

Preparado para a fase `preparada`, com prefixo **GEA**, o único documento `migrar=sim` do lab
`generalizacao_espectral_algebrica`. Transcrição verbatim, ato 1 apenas (`--destino`), tudo
dentro da `outbox/`. O segundo ato — `preparar-linhagem.js aplicar` — **não** foi executado:
é do `revisor-integrador`.

| saída | estado |
|---|---|
| `outbox/lista-gea.jsonl` | derivada, 3 conferências batendo |
| `outbox/linhagens/gea/GEA-01-hipotese-espectral-aneis.md` | preparado, verbatim conferido |
| `outbox/linhagens/gea/GEA-01-hipotese-espectral-aneis.log.md` | emitido pela ferramenta — **fora da allowlist**, ver §4 |
| `outbox/propriedade-pendente.md` | pedido de integração, `propriedade.md` não tocado |
| `outbox/auditoria-fidelidade-gea.md` | auditoria, com destino canônico declarado |

## 1. O conflito da lista multi-população, e o que fiz a respeito

A entrada bruta `research/migracao/inventario-bruto/fatia-pequena-manual.jsonl` cobre **seis
populações** — 27 linhas, 20 marcadas `migrar=sim`, espalhadas por `obsidian/artigos/`,
`obsidian/engenharia/` e cinco labs. Apenas **uma** é deste lab. Desde `OP-048` a ferramenta
recusa lista multi-população, então apontar `--lista` para o arquivo bruto falharia.

Segui a resolução pré-registrada no bundle: derivei `outbox/lista-gea.jsonl` pelo comando
exato das instruções e apontei `--lista` para ela. **Não** passei
`--aceitar-multi-populacao` — isso teria preparado quatro labs alheios e dois diretórios de
artigos sob o prefixo `GEA`.

As três conferências pré-registradas foram medidas antes de prosseguir, e as três batem:

| conferência | esperado | medido |
|---|---|---|
| sha256 da origem bruta | `2ffaa58f…4d3e50` | igual (13.125 bytes, 27 linhas) |
| sha256 da lista derivada | `f54dc1dd…f2454` | igual (490 bytes, 1 linha) |
| contagem impressa | `1` | `1` |

A única linha da lista é de `obsidian/labs/generalizacao_espectral_algebrica/`, copiada
verbatim da origem: nenhum campo reescrito. Ela já declarava
`tipo_documento: investigacao.hipoteses`, e é esse valor que a ferramenta gravou — o executor
não escolheu tipo.

## 2. O que foi medido na transcrição

- **corpo verbatim, 1 de 1:** `dest.endsWith(orig) === true`, medido contra a **cópia
  congelada** em `bundle/arquivos/`, não contra o legado vivo;
- **digest da origem:** `a8c84f9410a00423ea4f63c713daf2014e1f8ca17e256a31a60fbb7b6fc99a15`,
  2.850 bytes — igual na origem legada e na cópia congelada, e é o que o preparado declara;
- **ID:** `GEA-01-hipotese-espectral-aneis`, idêntico ao pré-medido na montagem. Nenhuma
  renumeração: o legado não numera este documento em série própria;
- **nenhum campo epistemológico** no front matter — há `id`, `tipo_documento`,
  `estado_documental`, `autoria`, `criado_em`, `atualizado_em`, e nada de `rigor`, `validade`,
  `confianca`, `status` ou `nivel`;
- **nenhuma escrita em `obsidian/`**, em `research/linhagens/`, em
  `research/migracao/propriedade.md` ou em `research/migracao/auditorias/`. A ferramenta rodou
  com `--destino` e confirmou por saída própria: *"propriedade.md NAO foi tocado"*.

## 3. Lista de declarações transcritas: **vazia, e isso é verdade conferida**

A ferramenta reportou `0 com declaracao de estado transcrita`, e o preparado diz *"o original
declara: nada sobre status ou rigor"*.

Conferido contra a cópia congelada: o original **não tem** linha de `Status:`, `Nível:`,
`Rigor:` nem `Validade:` — abre direto em `# Hipótese Espectral em Anéis de Inteiros
Algébricos`. A lista vazia é medição correta, **não** o defeito de transcrever-de-menos que
`OP-039` registrou. O bundle pré-mediu isto e pediu que eu conferisse e dissesse aqui; conferi
e digo.

## 4. Achado registrado — `OP-070`

`preparar-linhagem.js` gravou **dois** arquivos, e o segundo não está na allowlist:

    validate-outbox --path linhagens/gea/GEA-01-hipotese-espectral-aneis.md      -> resolvido
    validate-outbox --path linhagens/gea/GEA-01-hipotese-espectral-aneis.log.md  -> OUTBOX_DENIED

O `.log.md` é o histórico que `historico-de-arquivo.md` exige, emitido pela própria ferramenta;
suprimi-lo quebraria aquele protocolo. A ferramenta o grava por `fs` direto e nunca chama
`validateOutboxWrite`, então nada barrou a escrita — a negação só aparece para quem confere. A
allowlist congelada na montagem previu cinco caminhos e não previu o histórico. Registrado como
**`OP-070`** (`divergencia-nao-comparada`, `papel_alvo: montador-contexto`), não contornado.

Conferido que **não** é regressão de `OP-047`: o conserto daquela está de pé
(`preparar-linhagem.js:352-358` reescreve `alvo` no `aplicar`), e o `.log.md` desta outbox
apontar para o caminho da outbox é o estado pré-`aplicar` esperado.

## 5. O portão de precedência já decidiu: **esta transcrição não afirma novidade**

O bundle percorreu o portão por constante e termo técnico exato, e o resultado vincula:
**`C-072`, confirmado em 26/mai** — *"Produto de Euler espectral generaliza para Z[i]:
C_spec^{Z[i]} ~ 0.726241 via ramificacao/inercia/decomposicao"* — é exatamente o enunciado que
este documento levanta como hipótese. O documento termina em *"Próximos Passos: iremos gerar o
grafo de coprimalidade para os inteiros de Gauss…"*, isto é, ele é o **pré-registro** do que
`C-072` já mediu. `C-100` é literalmente a fórmula do §1; `C-101` e `C-105` são adjacentes na
mesma fronteira `F-08`; nenhum dos quatro consta de `RETRACTIONS.md`.

Consequência, respeitada nesta entrega: o documento entra como `investigacao.hipoteses` na fase
`preparada`, o legado segue autoritativo, **nada aqui vira claim ativo**, e o corpo saiu
verbatim — com o "Próximos Passos" no futuro que o original escreveu. Não atualizei o texto
para refletir que `C-072` já foi confirmado. Em divergência sobre o que já foi validado,
prevalece a leitura conservadora, que é a que não promove.

## 6. O limite do que esta entrega afirma

Ela afirma **fidelidade de transcrição**, e nada além:

- **não** afirma que o conteúdo científico do documento está correto, nem que a hipótese dele se
  sustenta. Isso já foi medido em outro lugar (`C-072`) e não por esta tarefa;
- **não** classifica epistemologicamente, não promove e não avança fase. `validada` exige a
  auditoria integrada; `migrada` exige classificação canônica por revisor e decisão do dono.
  Nenhuma das duas é ato deste papel;
- **não** cobre os outros 12 arquivos do lab, todos `migrar=nao`;
- **não** formula o objeto do lab `LAB-GENERALIZACAO-ESPECTRAL-ALGEBRICA`, que segue **não
  declarado**. É trabalho do `diretor`, e a transcrição verbatim não dependia dele;
- a auditoria de fidelidade está em `outbox/auditoria-fidelidade-gea.md`, **não** no destino
  canônico `research/migracao/auditorias/gea-preparada-2026-08-15.md`, que está declarado dentro
  dela. Movê-la é ato do integrador, no segundo ato.

## 7. Para o próximo papel

O `revisor-integrador` aplica com:

    node research/ferramentas/preparar-linhagem.js aplicar \
      --outbox research/tarefas/T-035/outbox --ator <ele>

e é ele quem reverifica a procedência contra o legado antes de mover qualquer coisa para a
superfície canônica. `OP-070` fica aberta para quem montar o próximo bundle de linhagem.

`npm run research:preflight` passa: 1647 documentos, 1647 IDs, 0 avisos.
