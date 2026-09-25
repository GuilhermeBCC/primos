---
id: OP-774
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: sem_desfecho
origem: revisao de T-186 por agente-3 (rodada que colidiu com codex-ator-d): grep -n writeFileSync research/ferramentas/recertificar.js research/ferramentas/preparar-linhagem.js
criado_em: 2026-09-24
atualizado_em: 2026-09-25
---

# OP-774 — T-199: RES-T-186 secao 5 e a exclusao do bundle dizem que so migrar.js escreve em propriedade.md, mas preparar-linhagem.js:353 e recertificar.js:132 tambem escrevem; por leitura ambos gravam as duas colunas, mas a instalacao nao conferiu

## Oportunidade

Antes de instalar o gate de T-186 (`T-199`), conferir que todo escritor de `research/migracao/propriedade.md` grava `origem_legada` e `hash_legado` preenchidos; a afirmacao falha se algum caminho de `preparar-linhagem.js` ou `recertificar.js` puder gravar linha com uma das colunas vazia.

## Por que vale

`RES-T-186` secao 5 lista os escritores do ledger lendo so `migrar.js` ("ha tres escritas em `propriedade.md`"), e `bundle/prova-contexto.md` de T-186 exclui os demais consumidores dizendo "Nenhum grava linha nova no ledger (o escritor e `migrar.js`)". Medido por `grep -nE "writeFileSync|atomicWrite" research/ferramentas/recertificar.js research/ferramentas/preparar-linhagem.js`: `preparar-linhagem.js:353` (`registrarPropriedade`, splice de linhas novas) e `recertificar.js:132` (regrava `hash_legado` por celula) tambem escrevem. Lendo o codigo, parece que ambos preenchem as duas colunas (`linhaPropriedade` em `preparar-linhagem.js`:340-341 grava `r.origemRel` e `r.digest`; `recertificar.js`:128 troca um hash por outro), entao a conclusao de T-186 provavelmente sobrevive — mas isso e leitura, nao medicao. Os demais consumidores (`evidencia`, `indexar-corpus`, `tarefas`, `projetar`, `projetar-espinha`, `montar-contexto`, `validar`) deram 0 escritas em `grep -cE "(writeFileSync|atomicWrite|appendFileSync)[(](OWNERSHIP|ownershipPath|manifesto)"` por arquivo. Perde-se, ao nao olhar: com o gate endurecido, um escritor que grave coluna vazia faz `migrar.js prepare-*` recusar sobre o ledger inteiro (RES-T-186 secao 5).

## Custo estimado

Minutos: ler dois caminhos de escrita, ou um teste de fixture por escritor na copia isolada da instalacao.

## Critério de morte

Falha (a oportunidade cai) se, numa copia isolada, rodar `preparar-linhagem.js` e `recertificar.js` sobre fixture e o ledger resultante passar no gate corrigido de T-186 em todos os casos; sobrevive se algum caminho produzir linha com coluna vazia.

## Busca de duplicata

`grep -n -iE "preparar-linhagem|recertificar|escritor"` no parecer `RC-T-186-regra-escrita-do-ledger-conflita-com-obrigatoriedade-propost.md`: nenhuma ocorrencia. `ls research/oportunidades | grep OP-77`: OP-770..773, nenhuma sobre escritores do ledger. OP-772 trata do conflito com a regra escrita em `propriedade.md`, outro objeto. Achado de `agente-3` em rodada de `revisor-critico` que colidiu: o parecer de merito de T-186 ja tinha sido emitido por `codex-ator-d`, entao o achado vem como oportunidade, nao como parecer.

## Decisão

**Aceita pelo planejador em 2026-09-24 por `planejador-g1`.** Encaminhada para `T-205`.

Agrupada com `OP-772`. Premissa reconferida: `grep -nE "writeFileSync|atomicWrite" research/ferramentas/recertificar.js research/ferramentas/preparar-linhagem.js` → `recertificar.js:132` e `preparar-linhagem.js:353` escrevem em `OWNERSHIP` (2026-09-24). A OP diz, por leitura, que ambos preenchem as duas colunas; a tarefa mede.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
