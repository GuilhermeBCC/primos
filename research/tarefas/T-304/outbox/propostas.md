---
id: PROP-T-304
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-11-27
atualizado_em: 2026-11-27
decidido_por: critico-t304
decididas: 4
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### oportunidade: a guarda (d) confere so a PRESENCA de rascunho_sha256, nunca o valor
- decidido_por: critico-t304
- tipo: defeito
- classe: nao-classificada
- porque: `conferirClaimsNativos` (`guardas-superficie.js`) testa `!meta[campo]` para os oito campos; `rascunho_sha256` pode ser qualquer texto nao vazio (o schema `evidencia.schema.md`, agora com a secao do nativo, declara "somente presenca"). O valor so e conferido pelo integrador no passo 7 de `claim-nativo.md`, por leitura. Conferir o formato (64 hex minusculos) e barato e nao toca o C-113 (`7471995022f6ade12cf66c0398fdee2d1d0260d6c0ebcc0cbba0d6e099ff7854`); conferir que bate com o `outbox/evidencia.md` da tarefa de origem exige a tarefa estar na copia e o fim de linha LF, e e decisao do planejador. Criterio de morte sugerido: morre se o formato reprovar o C-113.

### oportunidade: a guarda nao cruza ator_criacao com nada que o fluxo grave
- decidido_por: critico-t304
- tipo: pesquisa
- porque: depois de T-304 `ator_executor` e `ator_critico` sao cruzados com `ator` do parecer e do evento, mas `ator_criacao` continua texto livre: o evento de aceite (`accept_delivery`) e do integrador que aceita, e o rito (`claim-nativo.md` §4) deixa a criacao a um integrador "em ato posterior", que pode ser outro. Nao ha evento de criacao do dossie para cruzar; o historico `evidencia.log.md` entrada 1 grava `ator_criacao` no motivo, em prosa. Vale decidir se `ator_criacao` deve ser lido do historico (`historico.js`) em vez de declarado so no cabecalho. Nao e desta tarefa: o contrato pedia so a distincao do evento contra executor e critico.

### oportunidade: Wikilink de norma normativa para o protocolo de claim nativo derruba a montagem de qualquer bundle
- decidido_por: critico-t304
- tipo: defeito
- classe: nao-classificada
- porque: medido em T-304 na copia: o primeiro rascunho do schema citava `[[research/governanca/protocolos/claim-nativo.md]]`; `evidencia.schema.md` e fonte normativa de todo bundle, entao `claim-nativo.md` entrou como Wikilink normativo e o molde do §9 dele (`[[research/evidencias/brain/C-<N>/evidencia.md#^A-BRAIN-C-<N>]]`, com `C-<N>` de proposito) virou "Wikilink sem arquivo": `npm test` com 4 falhas (`montar-contexto.test.js:111`, `operacao.test.js:626`, `:668`, `:4287`), todas `CONTEXT_UNRESOLVED`. O diff entregue cita o protocolo SEM Wikilink por isso. O defeito latente: qualquer norma que ganhe Wikilink para `claim-nativo.md` repete a quebra; o molde deveria escapar o placeholder (ex.: bloco de codigo, que o resolvedor ignora) ou o resolvedor deveria ignorar `<...>`. Origem: `montar-contexto.js` (resolucao de Wikilinks normativos), nao tocado aqui.

### registro: OP-1005 descreve um defeito de renderIndex que o C-113 real nao dispara
- tipo: registro
- porque: medido (`tabelas/ensaio-t304-fase1.saida.txt` §4): com o C-113 real o `index.md` tem 0 ocorrencias de `null`, porque o claim `so_research` tem `frontier: null` e o laco por fronteira (`projetar.js` `renderIndex`) nunca o alcanca; a palavra `null` aparecia so em `index.html` (coluna Estado, 1 ocorrencia). A linha `- C-NNN: null (null)` so ocorre em grafo com `so_research` COM fronteira (grafo sintetico do ensaio). O conserto cobre os dois casos; a OP/Z-105 podem fechar como resolvidas por esta entrega, com a ressalva escrita.

## Decisão de critico-t304 em 2026-11-27

- **encaminhada** 1 (a guarda (d) confere so a PRESENCA de rascunho_sha256, nunca o valor): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
- **encaminhada** 3 (Wikilink de norma normativa para o protocolo de claim nativo derruba a montagem de qualquer bundle): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
- **recusada** 2 (a guarda nao cruza ator_criacao com nada que o fluxo grave): nao selecionada pelo revisor

### oportunidade: a guarda e a projecao leem campo de front matter como texto sem validar o tipo (RC-T-304 achados 2, 3 e 4, mesmo defeito de fundo)
- decidido_por: critico-t304
- tipo: defeito
- classe: nao-classificada
- porque: apos a reentrega de T-304 os oito campos exigem texto nao vazio e a espinha escapa celula, mas o `ator` do parecer e do evento ainda e comparado como `String` crua: `ator: Exec-A` (caixa) ou lista em evento FORJADO escapam do cruzamento (RC-T-304 achado 3, declarado como limite em `claim-nativo.md`). Normalizar (`trim().toLowerCase()` e exigir `typeof` string) exige decidir a norma de normalizacao de ator em todo o fluxo, nao so aqui. O evento real e gerado pelo sistema com `ator` escalar (`T-301/eventos/000009`: `ator: integrador-t301`). Criterio de morte sugerido: morre se a normalizacao acusar o C-113 ou algum evento real de aceite.

## Decisão de critico-t304 em 2026-11-27

- **recusada** 4 (a guarda e a projecao leem campo de front matter como texto sem validar o tipo (RC-T-304 achados 2, 3 e 4, mesmo defeito de fundo)): recusada por '--aceitar nenhuma'
