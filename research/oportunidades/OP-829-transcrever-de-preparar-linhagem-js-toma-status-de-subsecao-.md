---
id: OP-829
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: Z-093 (promovido pelo zelador agente-2); achado em T-218 outbox/propostas.md proposta 2, leitura-56.tsv
papel_alvo: agente-cientifico
criado_em: 2026-10-05
atualizado_em: 2026-10-05
---

# OP-829 — transcrever de preparar-linhagem.js toma status de subsecao por status do documento (SHD-CONTRIBUICOES-ORIGINAIS-V1), corta no separador | (PSQ-PRIMOS-CURVA-ELIPTICA-RESUMO, PSQ-PONTE-MAT-CS-RESUMO) e leva cerca de codigo (CCL-ORGANIZACAO-DOMINIOS-2026-05-09); conserto decide escopo de declaracao do documento e condiciona a regeneracao de OP-819

## Oportunidade

Hipótese de defeito (leitura de T-218, não reconferida nesta rodada): `transcrever()` de
`research/ferramentas/preparar-linhagem.js` (função na linha 127, por `grep -n "function " research/ferramentas/preparar-linhagem.js`)
produz, sobre ao menos três origens, uma declaração que o original não faz no nível do documento:
`### Status` de contribuições listadas em SHD-CONTRIBUICOES-ORIGINAIS-V1 (origem
`fontes-legadas/brain/shared/teorias/contribuicoes_originais_v1.md`, linhas 40-42 e 79-81);
corte no separador `|` em PSQ-PRIMOS-CURVA-ELIPTICA-RESUMO e PSQ-PONTE-MAT-CS-RESUMO (linha 3);
cerca de código levada junto em CCL-ORGANIZACAO-DOMINIOS-2026-05-09.

Promovida da zeladoria (`Z-093`) pelo zelador `agente-2` porque o conserto não cabe num ato de
ator único: decide o **escopo** do que conta como declaração do documento (subseção vs. documento),
e a escolha condiciona a regeneração em discussão em `OP-819` (a recusa da proposta 1 de T-218
pelo crítico cita exatamente estes falsos positivos). O zelador também foi executor de T-218,
de onde o achado nasceu, e não julga a correção do próprio achado.

## Por que vale

Regenerar a linha `o original declara:` (OP-819) com o scanner vivo troca omissão por falso
positivo em ao menos 1 documento (SHD-CONTRIBUICOES-ORIGINAIS-V1), segundo a leitura de T-218.

## Custo estimado

Baixo em código (heurísticas no `transcrever`, com teste em `test/`); o caro é decidir o escopo
e reconferir os destinos afetados.

## Critério de morte

Morre se `transcrever()` rodado sobre as quatro origens citadas não produzir nenhuma das três
saídas descritas acima (o achado de T-218 não reproduz no scanner vivo).

## Busca de duplicata

`grep -rl "subsecao\|separador" research/oportunidades/*.md`: OP-092 (encerrada) trata outra
anatomia (declaração após travessão em H1 não alcançada — omissão, não falso positivo); OP-819
trata a regeneração, não o scanner. Nenhuma duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
