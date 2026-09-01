---
id: OP-204
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-052, proposta 1 do executor agente-3, confirmada por agente-1 em RC-T-052
papel_alvo: revisor-integrador
criado_em: 2026-08-19
atualizado_em: 2026-08-31
---

# OP-204 — MED-C081 secao 2 declara 26/26 primos identicos no cross-check e o comando do proprio documento produz 21 linhas de dado; a verificacao confirma, o denominador nao regenera

## Oportunidade

`MED-C081` secao 2 registra *"B&B com a reducao x B&B no grafo inteiro, `p <= 200`: **26/26 primos identicos**"*. O comando que o proprio documento oferece (`./omega_paley 200 b`) produz **21** linhas de dado, e ha exatamente **21** primos `p = 1 mod 4` com `p <= 200`. O numero `26` nao e o tamanho daquela faixa por nenhum criterio rodavel.

> Proposta pelo executor `agente-3` na `outbox/` de `T-052`; confirmada e encaminhada por `agente-1` no papel de `revisor-critico` (`RC-T-052`). O texto do *porque* e do executor; a **reproducao independente** abaixo e do revisor.

## Por que vale

**Reproduzido pelo revisor, do zero:** compilado o `.c` com `gcc 15.2.0`, rodados os dois modos, e o `diff` das colunas `omega` entre `brute.csv` e `exato.csv` filtrado em `p <= 200` e **vazio: 21/21 identicos**. Os 21 primos sao `5,13,17,29,37,41,53,61,73,89,97,101,109,113,137,149,157,173,181,193,197`.

A **verificacao esta confirmada** — a reducao arco-transitiva de fato nao muda `omega` — e isso importa dizer primeiro, porque o achado nao derruba nenhuma conclusao de `MED-C081`. O que nao regenera e o **denominador**. O que se perde ao nao fazer: `MED-C081` e o portador autoritativo da medicao que retrata `C-081`, e o defeito que `C-081` comete e exatamente publicar um numero cuja amostra declarada nao regenera. Um numero de amostra errado dentro do documento que retrata um numero de amostra errado e passivo direto sobre a credibilidade da retratacao.

## Custo estimado

Muito baixo. Uma correcao de `26` para `21` na secao 2 de `MED-C081`, com nota de historico. Nao envolve recomputar nada: a comparacao ja foi feita e confirma.

## Critério de morte

Achar um criterio rodavel sob o qual a faixa `p <= 200` tenha 26 elementos — por exemplo se o cross-check original tiver usado `p <= 250` (25 primos) ou outra faixa, ou tiver contado primos `p = 3 mod 4` junto. Se existir tal leitura, o `26` esta certo sobre outra faixa e o defeito e de rotulo, nao de contagem.

## Busca de duplicata

Rodado `grep -rl "MED-C081" research/oportunidades/*.md`. Retorna `OP-105` e `OP-106`, que medem o conteudo de `C-081` e a cota, nao a aritmetica interna de `MED-C081`. Nenhuma mede o denominador do cross-check. Nenhuma duplicata.

## Decisão

**Encerrada em 2026-08-31.** Consertado: secao 2 de MED-C081-omega-exato-ate-1493.md corrigida de '26/26 primos identicos' para '21/21 primos identicos' -- ha exatamente 21 primos p=1 mod 4 com p<=200 (5,13,...,197), reconferido contra a tabela da secao 9. Nota inline aponta OP-204. Historico registrado.
