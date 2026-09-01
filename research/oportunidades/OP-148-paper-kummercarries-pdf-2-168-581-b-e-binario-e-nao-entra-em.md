---
id: OP-148
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: encerrada
origem: T-054
criado_em: 2026-08-17
medido_em:
  - research/tarefas/T-054/outbox/propostas.md@ba6c1c4c9862
atualizado_em: 2026-08-31
---

# OP-148 — paper_kummercarries.pdf (2.168.581 B) e binario e nao entra em bundle, entao a unica superficie publicada para fora do projeto nunca foi conferida contra o .tex que a gera

## Oportunidade

`paper_kummercarries.pdf` (2.168.581 B) e binario, `montar-contexto.js` recusa nao-UTF-8, e portanto a unica superficie do projeto voltada para fora nunca foi conferida contra o `.tex` que a gera.

## Por que vale

O `.tex` afirma `2ln2` na linha 395, e `T-054` mediu que esse e o valor certo. Se o PDF compilado for de uma versao anterior, o que **saiu para fora** pode dizer `3/2` — e nenhuma tarefa deste fluxo consegue ver, porque o arquivo nao entra em bundle nem por tipo nem por tamanho. `T-054` declarou isso como limite 2 nao medido, e o parecer `RC-T-054` classificou-o como o **segundo** limite mais pesado da entrega, atras so da literatura externa.

O que se perde ao nao fazer: a superficie publicada permanece fora de qualquer verificacao possivel, indefinidamente, por uma propriedade da ferramenta de montagem e nao por uma decisao de ninguem.

## Custo estimado

Baixo se a saida for extracao de texto do PDF para um artefato UTF-8 conferivel — e ai o defeito de montagem some para todo PDF do repositorio, nao so para este. Alto se exigir mudar `montar-contexto.js` para lidar com binarios.

## Critério de morte

A tarefa derivada falha se o texto extraido do PDF nao contiver nenhuma das grafias do limite (`2\ln 2`, `3/2` ou `1.5`) — nesse caso a comparacao com a linha 395 do `.tex` nao tem objeto e o achado esta mal formulado.

## Busca de duplicata

Busquei `pdf` e `binario` na fila (306 arquivos). Alcanca so `OP-066` (*"encerrar LAB-RELACAO-PRIMO-QUADRADO-AVANCADO com desfecho resolvida ou superada"*, estado `aberta`) — mesmo lab, outro objeto. **Nenhuma duplicata.** Origem: proposta 7 de `research/tarefas/T-054/outbox/propostas.md`, aceita por `agente-3`.

## Decisão

**Recusada pelo planejador em 2026-08-31.** Defeito de ferramenta (montar-contexto.js recusa binários, então o PDF publicado nunca é conferido contra o .tex) com conserto nomeado (extrair texto do PDF para artefato UTF-8) e critério de morte específico — passa nas seis perguntas. Recuso só por fila de tarefas no teto (22/12); recomendo reabrir quando houver vaga.
