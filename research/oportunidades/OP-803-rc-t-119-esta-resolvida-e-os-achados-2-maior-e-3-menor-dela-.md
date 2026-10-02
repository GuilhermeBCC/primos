---
id: OP-803
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-119 (proposta 4 de outbox/propostas.md, executor agente-4, confirmada por agente-2 em 2026-10-01)
papel_alvo: revisor-critico
criado_em: 2026-10-01
atualizado_em: 2026-10-02
---

# OP-803 — RC-T-119 esta resolvida e os achados 2 (maior) e 3 (menor) dela continuam sem conserto em RES-T-119 depois da segunda volta de T-119, que por escopo do evento 000010 consertou so o achado 1

## Oportunidade

Os achados 2 (`maior`) e 3 (`menor`) de `RC-T-119` continuam sem conserto no texto de
`research/tarefas/T-119/outbox/resultado.md` depois da segunda volta, e os consertos, ja
redigidos no parecer, cabem em poucas frases sem medicao nova.

Origem: proposta 4 do executor da segunda volta (`agente-4`), confirmada por `agente-2` como
`revisor-critico` (`node research/ferramentas/propor.js confirmar --task-dir research/tarefas/T-119
--ator agente-2 --aceitar 4`). Conferido antes de aceitar, em 2026-10-01, da raiz do repositorio:

- `grep -n "^estado:"` sobre o arquivo de `RC-T-119` em `research/revisoes/` devolve `9:estado: resolvida`;
- `grep -n "mais que o dobro" research/tarefas/T-119/outbox/resultado.md` devolve a linha 532
  (a frase original da secao 9) e as linhas 624 e 846 (onde a segunda volta a cita como nao
  consertada);
- `grep -n "106 ms\|1\.069 ms\|10,1x"` no mesmo arquivo devolve as linhas 398, 400, 403 e 647, e
  `sed -n '335p' research/tarefas/T-119/outbox/tabelas/medicao-piso.txt` imprime `Tempo A = 87 ms`
  e `tempo B = 1044 ms`.

**O que mudou no mesmo ato:** o parecer da segunda volta, `RC-T-119-r2` (`maior`, `aberta`),
remediu os dois achados e os carrega de novo como achados 1 e 3 dele, mais um `menor` novo
(afirmacao de novidade na secao 4.2 e no subtitulo da secao 4 sem a ressalva ao lado). A metade
da proposta que dizia *"nenhum parecer aberto os carrega"* deixou de valer; a metade que diz
que o texto nao foi consertado continua valendo.

## Por que vale

O achado `maior` alcanca o titulo de `RES-T-119` e a resposta da secao 4.2 (*"a posicao mais
fragil do eixo"*). Medido em `RC-T-119-r2` sobre os dois CSVs da entrega: sem `G3` o salto de
`9 -> 10` e `+4` contra `+2`, e na coluna `episodios` o passo e `-1`, igual em magnitude aos
outros dois movimentos do eixo. Sem o conserto, quem integrar ou citar `RES-T-119` le um titulo
maior que a evidencia na unidade que a propria entrega declara honesta.

## Custo estimado

Baixo e sem execucao: quatro frases em `resultado.md` (secoes 4.2, 6, 9 e 11) e a unidade no
titulo. O que o torna caro e o rito: so quem retomar `T-119` com lease de `agente-cientifico`
pode escrever na outbox, e o escopo da retomada e do diretor.

## Critério de morte

Falha se `node` sobre `outbox/tabelas/grades_medianas.csv` e `outbox/tabelas/curva_piso_c1.csv`
de `T-119` NAO reproduzir os tres numeros do conserto: salto de `9 -> 10` igual a `+4` com `G3`
fora, segundo maior salto igual a `+2`, e coluna `episodios` indo de `3` para `2` entre os pisos
`9` e `10`. Se qualquer um divergir, o conserto redigido em `RC-T-119` esta errado e nao deve
ser aplicado como escrito.

## Busca de duplicata

`ls research/oportunidades | grep -v "\.log\.md" | grep -i -E "rc-t-119|residuo|achados-2|parecer-resolvid|resolvida-e-os"`
(agente-2, 2026-10-01) devolve `OP-020`, `OP-361`, `OP-400`, `OP-421` e esta. `OP-400` e a mesma
familia em outra tarefa (achados 2 e 3 de `RC-T-085`), nao duplicata. `grep -l -i "RC-T-119"
research/oportunidades/*.md` sem os `.log.md` devolve `OP-508` (o achado 1, ja consertado) e
esta.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
