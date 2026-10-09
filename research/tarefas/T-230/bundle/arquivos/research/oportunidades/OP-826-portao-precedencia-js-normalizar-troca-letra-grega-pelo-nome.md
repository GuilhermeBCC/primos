---
id: OP-826
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: T-216 (varredura ampla, tabelas/v0-menos-v2.md)
papel_alvo: zelador
criado_em: 2026-10-04
atualizado_em: 2026-10-04
---

# OP-826 — portao-precedencia.js: normalizar troca letra grega pelo nome sem separar do vizinho (dω vira domega, e2πi vira e 2 pii, VΓ vira vgamma) e a fronteira de token de T-214 perde esses hits; na varredura de T-216 (codigo/comparar.js) V0 menos V2 tem 124 hits SEM OCORRENCIA CRUA para omega 36, pi 30, gamma 26, sigma 21, theta 11, que o oraculo pre-registrado nao ve e T-216 nao podia tocar

## Oportunidade

Em `normalizar` de `research/ferramentas/portao-precedencia.js`, separar por espaco o nome que substitui uma letra grega (linha 23, mapa `GREGAS`) devolve hits em que o simbolo grego vem colado a letra vizinha (`c +dω`, `e2πi/3`, `VΓ`, `ΣR(n)`, `θis`), hoje perdidos pela fronteira de token de T-214; falso se, depois do conserto, algum dos hits listados em `research/tarefas/T-216/outbox/tabelas/v0-menos-v2.md` com rotulo `SEM OCORRENCIA CRUA` para `omega`, `pi`, `gamma`, `sigma` ou `theta` cuja linha crua tenha o simbolo grego como token continuar ausente.

## Por que vale

Mesmo mecanismo de OP-824 (LaTeX colado), em outra substituicao de `normalizar`. Medido com o vivo pos-T-216: `node -e` chamando `normalizar` exportado devolve `"c +dω" -> "c domega"`, `"e2πi/3" -> "e 2 pii 3"`, `"u∈ VΓ− V∆" -> "u vgamma v"`, `"ΣR(n)" -> "sigmar n"`, `"θis taken" -> "thetais taken"`. Na varredura ampla de T-216 (`codigo/comparar.js`, universo 632 arquivos de fontes-legadas/), os hits da versao pre-T-214 ausentes na consertada com rotulo `SEM OCORRENCIA CRUA` sao, por termo: omega 36, pi 30, gamma 26, sigma 21, theta 11 (tabela `v0-menos-v2.md`, secao Por termo e classe). Esses 124 sao TETO, nao contagem: parte pode ser grego colado a vizinho que nao forma token (ex.: `θis` e extracao de PDF sem espaco). O oraculo pre-registrado de T-216 compara termo cru com linha crua (`omega` contra `ω`) e e cego a esta classe por construcao; por isso o criterio (4) de T-216 passou sem cobri-la. T-216 nao podia tocar `GREGAS`: o contrato so o permitia com hit TOKEN INTEIRO medido pelo oraculo.

## Custo estimado

Pequeno no codigo (trocar `GREGAS[c]` por ` ${GREGAS[c]} ` na linha 23), mais um teste e a mesma varredura V1 x V2 de T-216, com um oraculo que reconheca o simbolo grego como grafia do termo. Caro, como em T-214 e T-216, e a mudanca da consulta efetiva publicada (`Δσ` passa de `Δsigma` a `Δ sigma`).

## Critério de morte

A tarefa derivada falha se (1) algum hit do vivo pos-T-216 sumir na varredura ampla de `fontes-legadas/` com a lista de termos de `research/tarefas/T-216/outbox/tabelas/termos-varredura.txt`; (2) as 20 consultas de T-092 deixarem de devolver os 10 hits com controles C-013 e 0.894 passando; (3) `c +dω` deixar de casar `omega` ou `e2πi/3` deixar de casar `pi` num teste novo; (4) algum teste de `research/testes/operacao.test.js` deixar de passar.

## Busca de duplicata

`grep -l -i grega research/oportunidades/OP-*.md`: dez arquivos, nenhum sobre `normalizar` ou o portao (titulos lidos: OP-013, OP-052, OP-117, OP-163, OP-172, OP-219, OP-220, OP-245, OP-259, OP-278, OP-653). OP-824 trata so o comando LaTeX com barra; OP-825 trata flexoes (`primos` para `primo`), outro eixo.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
