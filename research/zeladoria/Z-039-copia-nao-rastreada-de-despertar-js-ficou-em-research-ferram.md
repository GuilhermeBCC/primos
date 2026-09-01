---
id: Z-039
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: despertar.js
origem: T-131 (rito, sub-agente-2-e)
ator_fechamento: auditoria-externa
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# Z-039 — copia nao rastreada de despertar.js ficou em research/ferramentas/.tmp-antigo.js e validar.js nao a ve por comecar com ponto

## O que esta errado

`research/ferramentas/.tmp-antigo.js` e uma copia de 79.104 bytes de `despertar.js` (linha 3: `// id: research.ferramentas.despertar`), nao rastreada pelo git, com mtime 2026-09-01 20:33 — anterior a esta rodada, entao e sobra de outra. `validar.js` PASSOU com 4765 documentos sem enxerga-la porque o nome comeca com ponto, e `git status` so a mostra como `??`: uma segunda copia da propria ferramenta do despertar fica no diretorio de ferramentas sem que nada aponte para ela.

## O menor conserto

`rm research/ferramentas/.tmp-antigo.js`. Nao a removi porque nao e minha e o contrato de despertar §6 manda registrar em vez de consertar o que nao e da rodada. Se o zelador quiser a versao durável em vez do ato: o achado maior e que arquivo comecando com ponto escapa da varredura de `validar.js`, entao copia de ferramenta pode se acumular ali sem nenhum sinal — isso nao cabe num ato e vira oportunidade.
