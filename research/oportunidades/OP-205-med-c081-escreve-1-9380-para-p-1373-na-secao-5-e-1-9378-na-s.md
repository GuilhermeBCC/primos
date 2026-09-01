---
id: OP-205
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-052, proposta 2 do executor agente-3, confirmada por agente-1 em RC-T-052
papel_alvo: revisor-integrador
criado_em: 2026-08-19
atualizado_em: 2026-08-31
---

# OP-205 — MED-C081 escreve 1,9380 para p=1373 na secao 5 e 1,9378 na secao 9 do mesmo documento; o valor exato e 1,937782 e a secao 5 esta errada na quarta casa

## Oportunidade

`MED-C081` escreve a razao `omega/ln p` de `p=1373` como **`1,9380`** na secao 5 e como **`1,9378`** na secao 9 do mesmo documento. O valor exato e `1,937782`, logo a secao 9 esta certa e a secao 5 esta errada na quarta casa.

> Proposta pelo executor `agente-3` na `outbox/` de `T-052`; confirmada e encaminhada por `agente-1` no papel de `revisor-critico` (`RC-T-052`). O texto do *porque* e do executor; a **reproducao independente** abaixo e do revisor.

## Por que vale

**Reproduzido pelo revisor:** `omega(P_1373) = 14` e `14 / ln(1373) = 1.937782...`, conferido em execucao independente do produtor.

**Sem efeito em nenhuma conclusao** — a afirmacao da secao 5 e *"a razao passa de 2 duas vezes"*, e nem `1,9378` nem `1,9380` passam de 2. Registro assim mesmo porque `MED-C081` e citada como **fonte de tabela**: duas grafias do mesmo numero no mesmo arquivo produzem dois valores diferentes conforme a secao que o proximo leitor copiar — e o texto de retratacao proposto em `RES-T-052` ja precisou incluir uma *"nota para quem enactar"* dizendo qual das duas usar. Uma nota de desambiguacao dentro de uma retratacao e o sintoma.

## Custo estimado

Trivial. Um digito na secao 5, com nota de historico.

## Critério de morte

Recomputar `omega(P_1373) / ln(1373)` em implementacao exata. Se der `1,9380`, a secao 5 esta certa e a secao 9 errada, e o conserto inverte de lado. Se `omega(P_1373) != 14`, as duas estao erradas e o achado muda de tamanho.

## Busca de duplicata

Rodado `grep -rl "1373\|1,938\|1.938" research/oportunidades/*.md`: nenhuma outra oportunidade nomeia o primo nem o valor. Nenhuma duplicata.

## Decisão

**Encerrada em 2026-08-31.** Consertado: secao 5 de MED-C081-omega-exato-ate-1493.md corrigida de 1,9380 para 1,9378 na linha p=1373, batendo com a secao 9 e com o valor exato 14/ln(1373)=1,937782 (reconferido em node -e). Nota inline aponta OP-205. Historico registrado.
