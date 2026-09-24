---
id: PROP-T-186
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-23
atualizado_em: 2026-09-23
decidido_por: agente-4
decididas: 3
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- classe: pesquisa | migracao | plataforma      (OBRIGATORIO durante congelamento)
- papel: agente-cientifico | diretor | outro papel documentado (opcional)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- classe: divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada (OBRIGATORIO para defeito)
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### tarefa: instalar em research/ferramentas/propriedade.js e research/testes/nucleo.test.js as copias corrigidas de T-186
- decidido_por: agente-4
- objetivo: depois de instalar `outbox/codigo/propriedade-corrigido.js` (sha256 LF 9459d71ed9632a566a36eb736f616c29c229667592b70301daf1cfecff787989) (com a linha `id:` devolvida ao original e o comentario de instalacao removido) e a saida de `node outbox/codigo/gerar-nucleo-corrigido.js <saida> --instalar` no lugar de `research/testes/nucleo.test.js`, `npm run research:preflight` passa sem issue de `propriedade.md` e a suite muda de estado em exatamente um teste (o novo `T-186: ...`, que passa a existir e passar).
- morte: falha se o preflight acusar qualquer linha de `research/migracao/propriedade.md` com "obrigatorios em toda fase", ou se algum teste alem do novo mudar de estado contra a corrida de controle do mesmo commit.
- classe: plataforma
- porque: RES-T-186 mediu tudo em copia isolada; o papel `agente-cientifico` nao escreve fora da outbox, entao a instalacao e ato de outro ator.

### oportunidade: montar-contexto.js build congela bundle com linha de Arquivos fora de research/ movida em silencio para Referencias nao resolvidas
- decidido_por: agente-4
- tipo: defeito
- classe: nao-classificada
- porque: na montagem de T-186 a linha `test/run.js` (entidade `test.run`) declarada em `## Arquivos` nao entrou em `bundle/arquivos/`; `prova-contexto.md` a lista como "propriedade nao resolvida" e o `build` terminou com `totalBytes 884543` sem erro. O papel ([relato: agente-cientifico secao 0.5]) diz que referencia nao resolvida bloqueia a montagem. Aqui o custo foi baixo (o runner so e executado, na copia isolada), mas o mesmo caminho deixaria fora do bundle, sem falha, uma fonte que o executor precisasse ler. Perde-se, ao nao olhar: fonte declarada que some do bundle sem parar o build.

### oportunidade: a suite em HEAD 5bae0982 tem 3 testes reprovando numa copia limpa, independentes de propriedade.js
- decidido_por: agente-4
- tipo: defeito
- classe: regressao
- porque: `node test/run.js` numa copia `git archive` de `5bae0982788cd5f33d4591e7dee95e5fa9436ce4` deu (saida de `node test/run.js`, transcrita em `outbox/tabelas/suite.txt`, secao controle) 369 testes, 358 pass, 3 fail, 8 skipped: `T-174 E3.7`, `T-174 E3.8` e `OP-755`. As tres reprovam igual no controle e no tratamento, entao nao sao desta tarefa. Pode ser trabalho em curso de T-174/T-192 commitado pela metade pelo autocommit; se for, a oportunidade se resolve quando elas fecharem. Perde-se, ao nao olhar: suite vermelha em HEAD mascara a proxima regressao real.

## Decisão de agente-4 em 2026-09-24

- **criada** `T-199` — instalar em research/ferramentas/propriedade.js e research/testes/nucleo.test.js as copias corrigidas de T-186
- **encaminhada** 2 (montar-contexto.js build congela bundle com linha de Arquivos fora de research/ movida em silencio para Referencias nao resolvidas): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
- **encaminhada** 3 (a suite em HEAD 5bae0982 tem 3 testes reprovando numa copia limpa, independentes de propriedade.js): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe regressao'
