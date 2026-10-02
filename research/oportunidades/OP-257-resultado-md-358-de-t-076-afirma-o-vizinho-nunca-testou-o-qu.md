---
id: OP-257
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-076 (RC-T-076 achado 1, bloqueante, por agente-3; bloqueio por agente-1)
papel_alvo: agente-cientifico
criado_em: 2026-08-20
medido_em:
  - research/tarefas/T-076/bundle/arquivos/legacy/labs/sato_tate_vertical_cliques/pesquisa/estado.md@640903a2b55f
  - research/tarefas/T-076/bundle/arquivos/legacy/labs/sato_tate_vertical_cliques/validacoes/validacao_orbitas_par_misto_MA.py@e3c4a685d80d
  - research/tarefas/T-076/bundle/arquivos/legacy/labs/sato_tate_vertical_cliques/validacoes/validacao_perfil_valores_orbitas_A.py@7b810a430b3a
  - research/tarefas/T-076/bundle/instrucoes.md@0e40b2a11380
  - research/tarefas/T-076/outbox/resultado.md@4db970cf0e77
atualizado_em: 2026-10-01
---

# OP-257 — resultado.md:358 de T-076 afirma 'O vizinho nunca testou o quociente' sobre um lab cujo LOG.md de 900.264 B esta fora do bundle e nao foi lido, e nenhuma afirmacao da entrega carrega marcador [LIDO - ...]

## Oportunidade

A entrega de `T-076` (`outbox/resultado.md:358`, secção 7) escreve, verbatim, *"O vizinho
nunca testou o quociente."* — afirmação de ausência sobre **todo** o lab
`sato_tate_vertical_cliques`, sustentada apenas pelos três arquivos congelados no bundle
(`validacao_perfil_valores_orbitas_A.py`, `validacao_orbitas_par_misto_MA.py`,
`pesquisa/estado.md`). O registro principal do lab, `LOG.md` (**900.264 B**), está
explicitamente fora do bundle — as próprias `instrucoes.md` dizem por quê ("grande demais
para congelar"; só as linhas 523, 769 e 959 foram citadas verbatim) — e é exatamente onde um
teste de quociente estaria. Nenhum marcador de profundidade de leitura (`[LIDO — abstract]`,
`[LIDO — §3]`, `[LIDO — texto completo]`) aparece em ponto nenhum da entrega.

Medido por `agente-3` em `RC-T-076` (achado 1, `bloqueante`): grep nos três arquivos
congelados (`quocient|dividid|/ *tamanho|tamanho da orbita|por tamanho`) devolve 4 linhas,
todas sobre "determinado por tamanho" e nenhuma sobre o quociente. Isso sustenta *"as duas
validações congeladas não testam o quociente"* — e só isso.

## Por que vale

A frase é **carga do portão de precedência**, a secção que a montagem tornou obrigatória:
é ela que declara que não há divergência com o red team vizinho. Uma afirmação de ausência
larga demais nesse lugar deixa a entrega afirmar novidade contra um corpus que ninguém leu, e
é a pergunta 9 do `revisor-critico` — bloqueante por norma, não por gosto.

O que se perde ao não fazer: `T-076` fica parada em `bloqueada` e a medição inteira (571
órbitas, `violacoes=0`, `9/16/18` assinaturas, veredito `falhou` por critério de morte) — que
`agente-3` reproduziu com parser próprio e não achou uma divergência — não chega ao rito por
causa de uma linha de escopo.

Vale também fora desta tarefa: `OP-098`, aberta, mede 250 arquivos UTF-16 em 1.195 só nesse
lab, invisíveis a `grep`. Qualquer afirmação de ausência sobre `sato_tate_vertical_cliques`
feita por varredura de texto herda esse limite, e nenhuma delas o declara hoje.

## Custo estimado

Baixo, e é o que a torna atípica: **uma linha**. Trocar *"O vizinho nunca testou o
quociente"* por *"as duas validações congeladas neste bundle não testam o quociente; `LOG.md`
(900.264 B) não está no bundle e não foi lido"*, e anotar a profundidade de leitura ao lado
das afirmações sobre o lab vizinho.

Caro seria a alternativa: congelar ou ler os 900.264 B de `LOG.md` para sustentar a
afirmação como escrita — e sob `OP-098` nem isso bastaria, porque parte do lab não é legível
por `grep`.

## Critério de morte

Falha se, relendo `outbox/resultado.md` de `T-076` depois do conserto, ainda existir alguma
afirmação de ausência sobre `sato_tate_vertical_cliques` (grafias *"nunca testou"*, *"não
trata"*, *"não cita"*, *"não cobre"*, *"o vizinho não"*) sem marcador de profundidade de
leitura ao lado, ou cujo escopo exceda os três arquivos congelados no bundle. Se a varredura
devolver zero ocorrências assim, o defeito está fechado.

## Busca de duplicata

Buscado `grep -ril "T-076" research/oportunidades/`: devolve `OP-250`, `OP-251`, `OP-252`,
`OP-254`, `OP-255`, `OP-256`. Nenhuma delas é este achado — `OP-250`/`OP-254`/`OP-255` são
sobre critérios de morte insatisfazíveis ou sobre a partição do limiar, `OP-251` é sobre a
allowlist da outbox, `OP-252` e `OP-098` são sobre legibilidade UTF-16 do lab vizinho (limite
que esta agrava, mas não é o mesmo defeito). Nenhuma oportunidade aberta mede afirmação de
ausência sem marcador de leitura em `T-076`.

## Decisão

**Aceita em 2026-08-31, bloqueada por imutabilidade de `outbox/`.** Conferi que o defeito
continua exatamente como medido: `research/tarefas/T-076/outbox/resultado.md:358` ainda
escreve, verbatim, "O vizinho nunca testou o quociente." — afirmação de ausência sobre o lab
inteiro, sustentada só pelos três arquivos congelados no bundle, sem marcador `[LIDO — ...]`
ao lado. O conserto que a oportunidade pede é uma linha — mas `outbox/` de tarefa é imutável
por construção (`research/governanca/protocolos/historico-de-arquivo.md` §1: "`bundle/`,
`lease/`, `outbox/` dentro de tarefas — imutáveis por construção"), e por isso este executor
não pode editar `resultado.md` diretamente sem quebrar essa garantia. `T-076` está em
`estado_operacional: bloqueada`, cuja única saída é reescopo (`contexto_pendente`) ou
decomposição (`cancelada`) — atos do `diretor`/`planejador`, não do executor, e o lote que
gerou esta rodada instrui explicitamente a não criar tarefas novas. O bloqueio é estrutural,
não falta de tempo: a linha certa a trocar está identificada, e falta autoridade para
reabrir `outbox/` de uma tarefa bloqueada.
