---
id: RC-T-230-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-230
ator: critico-T230-s1
severidade: menor
estado: aberta
origem: OP-896
criado_em: 2026-10-10T11:11:29-03:00
atualizado_em: 2026-10-10T11:11:29-03:00
---

# RC-T-230-r2 — r2 T-230: casamento assimetrico reproduz o congelado linha a linha para termo sem comparador; expectativa de teste corrigida apos o resultado

Critico: `critico-T230-s1` (executor `cientifico-T230-s1`). Alvo: reentrega de T-230 apos
`RC-T-230` (bloqueante, agora resolvida) e OP-896. Node `v26.7.0`, 2026-10-10. Ferramenta viva
intocada: `sha256sum research/ferramentas/portao-precedencia.js` = `ad1fba36...6dc9`; candidato
`8d698fbd...d0dd`, teste novo `6e5afca9...9df4` (`sha256sum`, iguais aos de `resultado.md` §1).

## Contrato e execução

**Prometido (0-bis).** Termo sem comparador casa exatamente como no congelado (Q1); `σ > 1/2`
continua sem casar `σ = 1/2` (Q2); `operacao.test.js` 197/197 (Q3); teste novo passa no
candidato e reprova no congelado (Q4).

**Medido pelo critico.**

- Q1, linha a linha e nao so contagem: script `recall2.js` (scratchpad do critico) chama `buscar`
  das duas versoes com 28 termos sem comparador (`sigma 1/2`, `\sigma 1/2`, `σ 1/2`, `Re(s) 1/2`,
  `Re(rho) 1/2`, `theta 1/2`, `Theta 1/2`, `k 4`, `p 3`, `omega 1`, `geq`, `leq`, `le`, `ne`,
  `gt`, `lt`, `left`, `1/2`, `1 2`, `7/8`, `C_7 8`, `x 1`, `Lambda 0`, `a_p`, `MAX_P`, `S_r`,
  `rho 1/2`, `zeros 1/2`) sobre as raizes da consulta 2 de T-225 e compara o conjunto
  `termo|arquivo:linha`. Saida: `arquivos 405 405 hits 1736 1736 perdidos 0 ganhos 0`. Todos os
  28 publicam `casamento: sem_comparador` e efetiva igual a da congelada (`sigma 1/2` 34 = 34,
  `theta 1/2` 23 = 23, `Re(s) 1/2` 4 = 4, `geq` 53 = 53).
- Prova mais forte que a amostra de termos: o mesmo script compara
  `normalizarSemComparador(l)` do candidato com `normalizar(l)` da congelada em toda linha [relato: saida de recall2.js, linha "identidade: arquivos 3415 linhas 317686 diferencas 0"] de
  3415 arquivos [relato: recall2.js] (`.md/.txt/.tex/.js/.json/.py` sob as raizes da consulta 2, `fontes-legadas/`,
  `research/oportunidades/`, `research/revisoes/`): `linhas 317686 diferencas 0` [relato: recall2.js]. Como o modo
  sem comparador usa essa funcao na consulta e na linha, hits(candidato) = hits(congelado) para
  qualquer termo sem comparador nesse corpus, nao so para os 28.
- Q4: teste novo pelo gancho, congelado 1 pass / 4 fail; candidato 5/5 (`node --test-reporter=tap
  outbox/codigo/gancho-portao.js <versao> outbox/codigo/portao-precedencia-comparadores.test.js`).
- Q3: `operacao.test.js` pelo gancho contra o candidato: `# tests 197`, `# pass 197`,
  `# fail 0`, 0 `not ok`.
- Q2: o caso plantado `σ > 1/2` x `σ = 1/2` e coberto pelos testes 2 e 3 do arquivo novo, que
  passam; a regra de casamento com comparador e a mesma da primeira entrega, que o `RC-T-230`
  ja tinha reproduzido.

## Achados

### 1. `menor` — expectativa do teste OP-896 corrigida depois de ver o resultado

`resultado.md` §6 Q4 declara que `sigma 1/2` na linha plantada `$\sigma \geq 1/2$` foi escrita
como 3 e corrigida para 2 depois da corrida. A correcao esta certa contra o requisito duro (o
congelado tambem nao casa: `sigma geq 1 2`), e a declaracao e honesta; mas e reinterpretacao de
expectativa apos o resultado, e o teste agora fixa como esperado um limite herdado: `sigma 1/2`
nao acha `\sigma \geq 1/2`. **Menor conserto:** nenhum no codigo; o comentario do teste ja nomeia
o motivo. Registrar o limite herdado em §3 junto do A7 (ja feito parcialmente). Nao altera a
conclusao.

## Explicação rival

"Os totais iguais vem de perdas e ganhos que se cancelam" — excluida: a comparacao foi por
conjunto `termo|arquivo:linha` (0 perdidos, 0 ganhos) e, mais forte, pela identidade das duas
normalizacoes em 317686 linhas [relato: saida de recall2.js]. "O modo e escolhido errado para algum termo sem comparador" —
excluida para os 28 termos (todos `sem_comparador`); o modo so muda quando a forma com
comparadores contem token `< > = ≤ ≥ ≠ ≮ ≯ ≰ ≱`, ou seja, quando o operador escreveu um.

## O que não caiu

- `RC-T-230` achado 1 (bloqueante): consertado e resolvido por este critico com a medicao acima.
- Achado 2: `geq` 53 = 53 e casa `\geq`. Achado 3: §1 confere sha256 do vivo, do candidato, do
  teste e de `test/run.js` imediatamente antes de cada escrita (lido em `resultado.md` §1).
- A7 confere: `σ > 1/2` nao acha `\sigma \geq 1/2` (candidato 0, medido no `RC-T-230`),
  declarado como limite, e quem quer os dois lados tem a busca sem comparador, agora integra.
- Controles positivos passam pela mesma `consultaDe` (lido no diff), entao controle e busca
  usam o mesmo modo.

## Oportunidades

Nenhuma nova. OP-896 fica para o integrador encerrar com a instalacao.
