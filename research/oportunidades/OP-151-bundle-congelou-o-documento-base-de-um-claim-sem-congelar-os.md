---
id: OP-151
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: encerrada
origem: T-056
papel_alvo: montador-contexto
criado_em: 2026-08-18
medido_em:
  - research/tarefas/T-056/bundle/instrucoes.md@24072c8bbfa8
atualizado_em: 2026-08-31
---

# OP-151 — bundle congelou o documento base de um claim sem congelar os quatro arquivos que esse documento nomeia como produtores dos numeros

## Oportunidade

Quando um bundle congela o **documento base** de um claim, a secao desse documento que lista
os artefatos produtores e um input obrigatorio da propria montagem; nao segui-la deixa a
evidencia estruturalmente incompleta de um jeito que so o executor descobre, ja dentro da
tarefa e sem autoridade para buscar o que falta.

## Por que vale

Medido em `T-056`: o bundle congelou
`obsidian/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md`,
cuja secao `## Arquivos Tecnicos` (linhas 64-68) nomeia **quatro** produtores —
`m2_ec_fast.cpp`, `m2_ec_psiE.cpp`, `m2_ec_detrended.cpp` e `hecke_ap.js` — e trouxe
**dois**. A varredura de precedencia do montador (`instrucoes.md` §2) buscou termos em
`RETRACTIONS.md` e `REGISTRY.md`, dois ledgers, mas nao seguiu a lista de arquivos do proprio
documento base que estava congelando.

O que se perde ao nao fazer: o executor mede o tipo aritmetico dos programas que recebeu,
conclui corretamente sobre eles, e nao pode fechar a identificacao. A saida de `T-056` §6.1
ficou "certeza alta, nao fechada", e uma tarefa de seguimento (`T-061`) nasceu so para buscar
o que ja estava nomeado numa lista de cinco linhas do arquivo que ja estava no bundle. Os dois
ausentes existem no repositorio (`obsidian/brain/codigo/pesquisas/primos_curva_eliptica/`),
entao nao foi indisponibilidade: foi passo que nenhuma norma pedia.

Isto **nao** e critica ao montador de `T-056`, que declarou o que congelou e por que, arquivo
por arquivo (`instrucoes.md` §4).

## Custo estimado

Baixo. E ler a secao que lista artefatos tecnicos do documento que ja se decidiu congelar, e
resolver cada nome contra o repositorio antes do build — a mesma resolucao de fonte que
`montar-contexto.js` ja faz para os termos de ledger.

## Criterio de morte

Congelar, num bundle de teste cujo documento base seja
`resultados_m2_ec_2026-05-16.md`, e conferir se os quatro nomes de `## Arquivos Tecnicos`
aparecem em `bundle/arquivos/`. Morre se os quatro ja aparecerem sem mudanca nenhuma na
ferramenta (o defeito seria entao de `T-056` e nao do procedimento), ou se a resolucao por
lista de nomes em sintaxe wiki-link (colchete duplo em volta do nome do arquivo, como o
documento base usa) for ambigua a ponto de casar mais de um caminho
real para a maioria dos nomes testados — nesse caso a regra nao e automatizavel como escrita
e a oportunidade morre por inexequibilidade.

## Busca de duplicata

Buscado por `bundle`, `congel`, `montad` e `produtor` nos titulos das 150 oportunidades
existentes. Encontrados vizinhos, nenhum igual: `OP-027` (bundle de `T-032` omitiu pareceres
ja existentes) e sobre ledger de pareceres, nao sobre lista interna do documento base;
`OP-128` (valores de `E(X)` sem programa que os gere no bundle) e o mesmo **sintoma** medido
noutra tarefa, mas nao nomeia a causa nem o input que a evita; `OP-133` (artefato de uma das
causas de `R-06` ausente do bundle) idem. `OP-141` e sobre `research/ferramentas/`, superficie
distinta. Esta oportunidade nomeia o input concreto — a secao de artefatos tecnicos do
documento base — que as outras tres nao nomeiam.

## Decisão

**Encerrada em 2026-08-31.** Instancia concreta ja resolvida por T-061 (seu manifesto ja cita OP-151 e conscientemente reune os 4 produtores no mesmo bundle). Confirmado hoje um problema mais profundo: apos a migracao de 2026-08-26, os 4 arquivos (m2_ec_fast.cpp, m2_ec_psiE.cpp, m2_ec_detrended.cpp, hecke_ap.js) tinham sumido de qualquer caminho live -- so sobreviviam congelados em bundles antigos, pois nunca foram declarados em propriedade.md. Restaurados para fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/ (sha256 verificado identico entre 9+ bundles historicos), voltando a ser resolviveis por montar-contexto.js. NAO implementada checagem automatica generica de fechamento de 'Arquivos Tecnicos' na ferramenta (884 linhas, zero cobertura de teste para essa area, alto raio de impacto); registrado como trabalho nao feito, nao fingido.
