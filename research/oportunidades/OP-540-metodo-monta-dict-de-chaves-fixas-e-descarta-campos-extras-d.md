---
id: OP-540
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-138
papel_alvo: agente-cientifico
criado_em: 2026-08-31
atualizado_em: 2026-09-01
---

# OP-540 — metodo() monta dict de chaves fixas e descarta campos extras do caso.json em silencio, e foi o que quase matou o escape de T-138

## Oportunidade

`metodo()` em `research/ferramentas/harness/motor.py` monta um dict de chaves fixas
(`id, rotulo, pre, efeitos, evidencia, apaga`) extraindo campos por posição de cada método
declarado em `caso.json`, e qualquer campo fora dessa lista é descartado em silêncio — foi o
que quase impediu o escape `numeros_nao_conferiveis` de funcionar na primeira versão da Camada
1 (`T-138`): o campo só passou a funcionar porque `main()` também o extrai à parte, direto do
JSON bruto.

## Por que vale

O modo de falha é o pior possível: silencioso e do lado de quem declarou certo. Quem escreve o
campo no `caso.json` vê o campo lá; o driver o ignora sem avisar. O próximo campo novo que
alguém acrescentar a um método não tem esse cuidado a menos que quem escrever lembre de repetir
o padrão manualmente em dois lugares (`metodo()` e a extração avulsa em `main()`).

## Custo estimado

Baixo: uma checagem na porta, antes de `metodo()` extrair qualquer coisa, comparando as chaves
declaradas contra a lista de campos que o driver de fato lê — e recusar (não avisar) quando
houver campo fora dela, no mesmo espírito de `conferir_citacoes`.

## Critério de morte

Não se aplica — é `registro`, não `pesquisa`.

## Busca de duplicata

Origem: proposta 3 do executor em `research/tarefas/T-138/outbox/propostas.md`, encaminhada por
`agente-2` em 2026-08-31. Vizinha de `OP-536`/`OP-537`/`OP-539` (mesma família de achados de
`T-135`/`T-138` sobre o harness), nenhuma cobria especificamente o descarte silencioso de campo.

## Decisão

**Encerrada em 2026-09-01.** Conserto real: `research/ferramentas/harness/motor.py` ganhou
`CAMPOS_METODO_CONHECIDOS` (a lista exata dos campos que o driver hoje lê de um método, dos
dois lugares que liam — `metodo()` e a extração de `numeros_nao_conferiveis` em `main`) e
`conferir_campos_metodo()`, chamada na porta antes de `metodo()` extrair qualquer coisa. Campo
desconhecido levanta `CampoDesconhecido` e aborta com código de saída `2` e prefixo
`[CAMPO_DESCONHECIDO]` em `stderr` — RECUSA, não aviso, no mesmo espírito de
`conferir_citacoes`.

Testado manualmente com três casos (campo desconhecido → recusa código 2 citando o campo;
sem campo extra → roda normal; `numeros_nao_conferiveis` → não é confundido com desconhecido) e
formalizado em `research/testes/operacao.test.js`
(`"OP-540: metodo() nao descarta campo desconhecido do caso.json em silencio"`). `node --test
research/testes/operacao.test.js` — 159 testes, 159 passando (era 156 antes desta rodada; +2 de
`OP-534`/`OP-538`/`OP-542`, +1 desta). `motor.py` não é um dos `ENGINE_SOURCES` congelados
(esses são `solution_graph.py`/`independent_audit.py`/`atom_flow.py` em
`versoes/v001-.../src/`) — é código deste repositório, editável sem suspender veredito
nenhum.
