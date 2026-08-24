---
id: OP-248
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-075 (medido ao emitir RC-T-075)
papel_alvo: revisor-critico
criado_em: 2026-08-20
atualizado_em: 2026-08-24
---

# OP-248 — revisor-critico.md secao 9 manda escrever o parecer na outbox/ da tarefa, revisao-critica.js grava em research/revisoes/ e a allowlist da outbox do bundle so admite resultado.md e propostas.md: os tres destinos discordam

## Oportunidade

O papel `revisor-critico` diz onde o parecer vai, a ferramenta grava em outro lugar, e a
allowlist da outbox proibe o lugar que o papel manda — tres destinos para um artefato, e o
papel se declara autossuficiente.

## Por que vale

Medido em T-075, ao emitir `RC-T-075`:

- **`research/governanca/papeis/revisor-critico.md` secao 9** (o arquivo que `DESPERTAR.md`
  secao 3 declara ser a **unica norma** do papel, e que proibe procurar norma fora dele):
  *"`avaliacao.revisao_critica` na `outbox/`"*;
- **`research/ferramentas/revisao-critica.js criar`** grava em
  `research/revisoes/RC-<alvo>-<slug>.md` e imprime esse caminho — nunca toca a `outbox/` da
  tarefa;
- **`research/tarefas/T-075/bundle/outbox/MANIFESTO.md`**, a allowlist congelada desta tarefa,
  lista exatamente duas entradas: `resultado.md` e `propostas.md (opcional)`. O artefato que o
  papel manda escrever **nao esta na allowlist do proprio bundle**.

O critico que seguir o papel a letra escreve num caminho que a allowlist recusa; o que seguir a
ferramenta contradiz a unica norma que lhe foi dada. Nesta rodada segui a ferramenta, porque e
`research/revisoes/` que a porta `PARECER_AUSENTE` de `tarefas.js` le — mas isso e conhecimento
de fora do papel, que e exatamente o que o contrato de despertar proibe usar.

Composta com `OP-179` (`tarefas.js` le a allowlist em `bundle/outbox/MANIFESTO.md` e resolve a
entrega em `outbox/`), a superficie de destino de artefato ja tem duas divergencias medidas.

## Custo estimado

Baixo. O conserto e uma linha: ou a secao 9 passa a dizer `research/revisoes/`, ou
`revisao-critica.js` passa a aceitar `--task-dir` e a montagem passa a incluir o parecer na
allowlist. A escolha e de quem detem o papel, nao deste parecer.

## Critério de morte

Falha se a secao 9 do papel, lida verbatim, ja nomear `research/revisoes/` — porque entao a
divergencia e de leitura e nao de texto. Falha tambem se a allowlist de algum bundle ja emitido
admitir um `avaliacao.revisao_critica` na outbox, porque entao os destinos nao sao
incompativeis e o defeito e so de redacao.

## Busca de duplicata

Buscado na fila: `OP-068` mede o vocabulario de severidade do mesmo papel (valor que a
ferramenta nao aceita), `OP-125` mede a secao 10 contra `DESPERTAR.md` secao 1, `OP-195` mede a
secao 8 contra a maquina de estados. As tres medem o mesmo papel contra outras superficies;
nenhuma mede a **secao 9** nem o destino do artefato. `OP-035` cita
`avaliacao.revisao_critica`, mas pela ausencia do parecer em T-033, nao pelo caminho.

## Decisão

**Encerrada em 2026-08-24 por `T-102`.** O artefato `PATCH-T-102`, em
`research/tarefas/T-102/outbox/proposta-patch.md`, propôs a substituição localizada que foi
integrada em `research/governanca/papeis/revisor-critico.md`: o parecer crítico agora é
instruído a sair em `research/revisoes/`, destino usado pelo criador e consumido pela porta.

O parecer `RC-T-102` confirmou que a alteração é mínima e sustentada; seu único achado é
menor e não bloqueante. Nenhuma ferramenta, outro papel ou arquivo legado foi alterado.
