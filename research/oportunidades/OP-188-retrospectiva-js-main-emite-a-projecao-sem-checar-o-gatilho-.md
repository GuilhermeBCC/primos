---
id: OP-188
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-046, proposta 1 do executor, confirmada por agente-1 em RC-T-046
papel_alvo: revisor-critico
criado_em: 2026-08-19
medido_em:
  - research/tarefas/T-046/bundle/arquivos/research/governanca/protocolos/melhoria-continua.md@2d7584ef7c63
atualizado_em: 2026-08-26
---

# OP-188 — retrospectiva.js main() emite a projecao sem checar o gatilho de melhoria-continua.md secao 1, e nomeia a saida por data local: um arquivo por dia de calendario

## Oportunidade

`retrospectiva.js` emite a projecao sempre que e invocada, sem ler o gatilho de
`melhoria-continua.md` secao 1, e nomeia o arquivo de saida pela data local — de modo que
a forma do artefato e de calendario, exatamente o que o protocolo proibe.

## Por que vale

Medido em RES-T-046 secao 5 e reconferido em RC-T-046 sobre a fonte congelada do bundle de
T-046: `sed -n '570,582p' research/ferramentas/retrospectiva.js` mostra `main()` chamando
`medir()` e escrevendo a projecao em `research/projecoes/retrospectiva-<data>.md` sem
nenhuma leitura de gatilho antes de emitir; `sed -n '331,336p'` mostra que a data vem de
`dataLocal()`. Duas das quatro emissoes que declaram periodo sairam com 6 e 7 terminais
(2026-08-16 e 2026-08-18), abaixo do limiar de 10 — recontado a partir das parcelas das
proprias projecoes. Ao nao fazer: a ferramenta segue sendo a evidencia que refuta o proprio
protocolo, e duas execucoes no mesmo dia sobrescrevem a projecao anterior sem aviso.

## Custo estimado

Pequeno a medio. Ler o acumulo ja e computado por `medir()`; o que falta e a condicao
antes da escrita e uma decisao sobre o nome do arquivo, que hoje colide por dia.

## Critério de morte

Com o acumulo abaixo de todos os quatro itens do gatilho, invocar a ferramenta: se ela
ainda assim escrever uma projecao nova sem declarar que nenhum item foi cruzado, o conserto
falhou.

## Busca de duplicata

Buscado por `retrospectiv`, `gatilh` e `acumul` na fila de oportunidades. OP-054 e a
origem do tema (ninguem verifica o gatilho na escada do despertar) e permanece distinta:
ela trata de QUEM despacha, esta trata do que a ferramenta faz quando invocada.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## Decisão

**Encerrada em 2026-08-26 por migração de fila**, por regra do dono: a fila de oportunidades
passa a ser só ciência, e ferramenta do próprio fluxo, norma, processo e texto vão para a fila
de zeladoria.

O achado **não** foi descartado — está em [[research/zeladoria/Z-005-retrospectiva-js-main-emite-a-projecao-sem-checar-o-gatilho-.md]], com o que está errado e o menor conserto já
escritos, e sai de lá por `resolver` ou `promover`. O mérito desta oportunidade não foi
julgado aqui: o que mudou foi a fila que a atende.

O corte aplicado é "ferramenta do próprio fluxo", não "é código": `m2_ec_fast.c`,
`hecke_ap.js` e os scripts de Kummer são instrumento científico e continuam na fila de
oportunidades. Medido: por extensão migrariam 53 das 238 abertas, e a leitura mostrou que a
maioria era ciência.
