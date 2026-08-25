---
id: OP-147
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-054
papel_alvo: montador-contexto
criado_em: 2026-08-17
medido_em:
  - research/tarefas/T-054/outbox/propostas.md@ba6c1c4c9862
atualizado_em: 2026-08-17
---

# OP-147 — varredura por lista de grafias perdeu 2 de 5 ocorrencias de 3/2 dentro do proprio arquivo alvo (manifesto de T-054 reporta 3, sao 5: linhas 18,30,64,65,73) e as contagens de Teorema demonstrado (19 e 11) divergem das medidas (21 e 21)

## Oportunidade

A varredura por lista de grafias do manifesto de `T-054` reporta 3 ocorrencias de `3/2` na Rota 22 e ha 5, e duas das tres contagens de rotulo de rigor do mesmo manifesto divergem das medidas.

## Por que vale

Medido pelo executor (`resultado.md` secoes 11.2 e 11.3) e **reproduzido integralmente** por `agente-3` no parecer `RC-T-054`, com `grep` proprio sobre a copia congelada. As ocorrencias sao as linhas **18, 30, 64, 65, 73**; o manifesto reporta 18, 30, 64. As duas perdidas escapam porque `($3/2$)` nao casa o padrao `= 3/2` e `teorico de $1.5---
id: OP-147
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-054
papel_alvo: montador-contexto
criado_em: 2026-08-17
atualizado_em: 2026-08-17
---

# OP-147 — varredura por lista de grafias perdeu 2 de 5 ocorrencias de 3/2 dentro do proprio arquivo alvo (manifesto de T-054 reporta 3, sao 5: linhas 18,30,64,65,73) e as contagens de Teorema demonstrado (19 e 11) divergem das medidas (21 e 21)

## Oportunidade

A varredura por lista de grafias do manifesto de `T-054` reporta 3 ocorrencias de `3/2` na Rota 22 e ha 5, e duas das tres contagens de rotulo de rigor do mesmo manifesto divergem das medidas.

 nao casa `teorico de 1,5`. E as contagens de `Teorema demonstrado` do manifesto (19 no `.tex`, 11 no `24_Rota`) sao na verdade **21 e 21** — iguais por `grep -c` e por `grep -o`, logo nao e diferenca de ocorrencia contra linha; a do `24_Rota` quase dobra.

**Taxa medida: 40% de perda dentro do unico arquivo que o padrao cobria.** O que se perde ao nao fazer: negativos de varredura continuam sendo lidos como cobertura. O manifesto usa esse negativo para afirmar que nenhuma outra fonte do projeto afirma `3/2`, sobre 8.621 arquivos — afirmacao que, com 40% de perda medida no arquivo alvo, e **provavel e nao estabelecida**.

## Custo estimado

Baixo para medir. O conserto estrutural e maior e e o de sempre: normalizar antes de buscar, ou declarar toda varredura por lista de grafias como cota inferior, nunca como cobertura.

## Critério de morte

A tarefa derivada falha se um `grep` normalizado sobre a mesma copia congelada devolver 3 ocorrencias e nao 5, ou se as contagens de `Teorema demonstrado` devolverem 19 e 11 — isto e, se o manifesto estiver certo e as duas remedicoes independentes erradas.

## Busca de duplicata

Busquei `grafia` e `lista de grafias` na fila. Alcanca `OP-074` e `OP-093` (*"varredura de retratacao cobre o simbolo em unicode e ASCII mas nao em LaTeX"*) — **mesma familia, e esta e a terceira instancia**. Nao e duplicata porque as duas anteriores mediram a perda **entre** arquivos e esta a mede **dentro** do unico arquivo alvo, com taxa. Se a familia reaparece pela terceira vez apos dois consertos nominais, o defeito e do metodo e nao da lista. `papel_alvo: montador-contexto`. Origem: proposta 6 de `research/tarefas/T-054/outbox/propostas.md`, aceita por `agente-3`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
