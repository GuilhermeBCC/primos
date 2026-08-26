---
id: OP-431
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-089 (agente-3, agente-cientifico), medido na etapa 0 ao montar o bundle
papel_alvo: diretor
criado_em: 2026-08-26
medido_em:
  - research/tarefas/T-089/tarefa.md@d303f1248291
  - research/tarefas/T-090/tarefa.md@f3671baa9784
  - research/tarefas/T-087/outbox/propostas.md@4e2755ca2eca
  - research/ferramentas/propor.js@be424bfd496b
atualizado_em: 2026-08-26
---

# OP-431 — o conserto de OP-138 ficou so no leitor de propor.js: T-089 e T-090, criadas em 2026-08-21 e 4 dias antes do conserto, conservam objetivo cortado no primeiro newline (76 de 241 B) e criterio de morte sem nenhum comparando ('igual aos'), e nada re-derivou as tarefas nascidas na janela

## Oportunidade

`propor.js` foi consertado para ler campo de proposta que quebra em varias linhas fisicas, mas
o conserto so vale para quem confirmar **depois** dele: as tarefas criadas enquanto o leitor
estava quebrado continuam na fila com o texto cortado, e nenhuma ferramenta compara a
`tarefa.md` com a proposta congelada que a originou.

## Por que vale

Medido em `T-089`, ao montar o bundle dela.

**A janela e datada e fechada.** `OP-138` — *"propor.js le campo de proposta com regex de uma
linha e trunca no primeiro newline: T-058 nasceu com objetivo cortado no meio da frase e sem
nenhuma condicao de falseamento no criterio de morte"* — foi registrada em 2026-08-16 e esta
`encerrada`. O conserto entrou em `research/ferramentas/propor.js` no commit `88c1e76`
(`autocommit: 2026-08-25 18:48:41`), e hoje o arquivo trata continuacao fisica citando a
propria `OP-138` (`propor.js:65-71`). `T-089` e `T-090` foram criadas em
`2026-08-21T03:11:30Z` — **9 dias depois do registro, 4 dias antes do conserto**.

**O que se perdeu, em bytes.** A proposta que `agente-1` confirmou esta congelada em
`research/tarefas/T-087/outbox/propostas.md`. Comparada com a `tarefa.md` que ela gerou:

| campo | proposta (origem) | `T-089/tarefa.md` | perdido |
|---|--:|--:|--:|
| objetivo | 241 B | 76 B | **165 B (68%)** |

O corte cai antes de **todo** o conteudo operativo. O que sobrou e
*"rodar `m2_ec_fast.cpp` e `m2_ec_logdetrend.cpp` a 10⁹ com a busca em alpha"*; o que caiu e
*"alargada para `[-0.3, +1.5]` (unica alteracao, alem de `MAX_P` se houver ground truth) e
medir se o `theta` RAW para num minimo interior ou continua colando na borda"* — isto e, a
grade a usar, a restricao de alteracao unica, e a grandeza a medir. A `tarefa.md` nao diz o
que fazer nem o que observar.

**O criterio de morte ficou sem comparando.** O front matter de `T-089` traz
`criterio_de_morte: morre se os dois programas, com a grade alargada, devolverem theta RAW
igual aos` — a frase termina em `aos` e nunca nomeia a que. A proposta continua por mais 180 B:
*"valores historicos (`1.100` e `1.200`) ate a terceira casa — porque entao os minimos ja eram
interiores, a coincidencia com o teto da grade e casual, e nao ha artefato a corrigir"*. Os dois
valores, a tolerancia e a razao estao os tres do lado cortado. **Como esta escrito, o criterio
nao pode disparar**: e a mesma anatomia que `OP-138` mediu em `T-058`, reproduzida.

**Nao e caso unico.** `T-090`, criada no mesmo ato (`2026-08-21T03:11:30.855Z`), tem o objetivo
cortado em *"...com a configuracao de amostragem e de grade de"*. Uma varredura por objetivo que
termina em preposicao, artigo, virgula ou parentese aberto acha mais quatro na fila: `T-088`
(*"sob que teto de"*), `T-105` (*"que e o estado de"*), `T-106` (*"de ver a varredura,"*) e
`T-108` (*"algum mutante cuja"*). O numero real e maior que 6, porque o corte de `T-089` cai
sobre uma **palavra** (`alpha`) e nenhuma heuristica de pontuacao o pega — so a comparacao com a
proposta pega.

O ganho: as tarefas da janela voltam a ter objetivo e criterio de morte completos, e o texto
para isso ja existe congelado na `outbox/propostas.md` de cada tarefa de origem — nao ha nada a
reconstruir por interpretacao. O que se perde ao nao fazer: cada uma dessas tarefas chega ao
executor sem condicao de falseamento, e o executor acaba autor do proprio criterio de morte, que
e exatamente o vicio que o pre-registro existe para impedir.

## Custo estimado

Baixo, e separavel em duas partes:

1. **re-derivar as tarefas da janela** — para cada `T-NNN` criada entre 2026-08-16 e
   `88c1e76`, ler o bloco `### tarefa:` correspondente na `outbox/propostas.md` da tarefa de
   origem e restaurar `objetivo` e `criterio_de_morte`. Mecanico; a origem esta congelada e
   `propor.js` ja sabe ler o formato;
2. **fechar o eixo** — um conferidor que compare `tarefa.md` com a proposta que a originou, para
   que divergencia entre as duas deixe de depender de alguem tropecar nela ao montar um bundle.

O que a torna cara e so o item 2, e ele e opcional para desbloquear as tarefas.

## Criterio de morte

Morre se, para `T-089` e `T-090`, o texto do bloco `### tarefa:` em
`research/tarefas/T-087/outbox/propostas.md` for **identico** ao `## Objetivo` e ao
`criterio_de_morte` das respectivas `tarefa.md` — porque entao nao houve truncamento, os 165 B
medidos sao erro desta medicao, e nao ha residuo a consertar.

## Busca de duplicata

- `OP-138` (`encerrada`, 2026-08-16) — **mesmo defeito, outro objeto**. Ela mede o *leitor* de
  `propor.js` e foi encerrada com o conserto do leitor. Esta mede as *tarefas ja criadas*, que o
  conserto do leitor nao alcanca. Nao reabrir `OP-138`: o que ela pedia foi feito;
- `OP-429` (*"o conserto de OP-291 esta so no gerador"*) — **mesmo eixo, outro conserto**.
  Registrada de forma independente e citada aqui porque as duas dizem a mesma coisa sobre o
  fluxo: conserto que entra na ferramenta nao re-deriva o artefato que a ferramenta ja produziu;
- varredura por `trunc` em `research/oportunidades/*.md` — 20 acertos, nenhum sobre tarefa
  nascida na janela entre o registro e o conserto de `OP-138`;
- `OP-043`, `OP-046`, `OP-075`, `OP-094` — truncamento em **outras** ferramentas
  (`montar-contexto.js`, `preparar-linhagem.js`), nao em `propor.js`.

## Decisão

**Encerrada em 2026-08-26 por absorção em `OP-452`.** As duas oportunidades têm a mesma
causa-raiz — tarefas materializadas pelo leitor antigo de `propor.js` conservaram objetivo
e critério de morte truncados depois que apenas o gerador foi corrigido. `OP-452` mede o
passivo vivo de forma mais ampla e inclui `T-089`, o caso vivo desta oportunidade.

`T-090`, o segundo caso daqui, já está `concluida`; ele permanece como registro histórico e
não amplia o conjunto operacional que precisa de reparo. O defeito não é declarado
resolvido por este encerramento: o item executável e sua regressão ficam concentrados em
`OP-452`, evitando duas correções concorrentes sobre a mesma causa.

Verificação do estado: `Select-String research/tarefas/T-089/tarefa.md,
research/tarefas/T-090/tarefa.md -Pattern '^estado_operacional:'` retornou respectivamente
`bloqueada` e `concluida`; a leitura de `OP-452` mostra `T-089` na tabela do passivo vivo.
