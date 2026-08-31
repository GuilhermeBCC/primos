---
id: OP-474
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-053 evento 000016 (proposta 8, medida por sub-agente-1-f; conferida por mim em RC-T-053-r2)
papel_alvo: revisor-integrador
criado_em: 2026-08-26
atualizado_em: 2026-08-30
---

# OP-474 — devolucao formal que dita o TEXTO do conserto em vez de nomear o DEFEITO mandou trocar um denominador certo (20) por um errado (7): o executor so pode obedecer publicando erro, ou desobedecer a letra

## Oportunidade

Quando a devolucao formal **dita o texto** do conserto em vez de **nomear o defeito**, um erro
de medicao do revisor entra na entrega com autoridade de rito: o executor que obedecer a letra
publica o numero errado, e o que desobedecer produz um ledger que nao distingue "reentrega que
corrigiu o revisor" de "reentrega que ignorou a devolucao".

## Por que vale

**Reencaminhamento com conferencia propria.** O achado foi medido por `sub-agente-1-f`
(proposta 8 de `research/tarefas/T-053/outbox/propostas.md`) e **recusado por defeito de
forma** — `tipo: defeito` sem `- classe:` — na minha decisao de `2026-08-26` como
`revisor-critico` de `T-053`. A recusa foi de forma, nao de merito. Diferente de `Z-011`,
**eu reconferi o nucleo deste achado por medicao propria** antes de reencaminha-lo, e ele
procede.

O evento `000016` de `T-053` devolveu por defeito formal e ditou: *"Corrigir a linha para o
denominador **7** com fonte `gate_orbitas_s1_311.js`, e declarar em linha separada que os 20
sao conferidos por `throw` silencioso em `modelo_p_u_blind.js`, ou seja fora do output"*.

Metade estava certa: a linha 101 de `outbox/resultado.md` atribuia a conferencia de `|D4|` nos
20 primos a `gate_orbitas_s1_311.js` pela cadeia de `idem`, e aquele script imprime `|D4|=` em
apenas **7** primos. A atribuicao era mesmo errada.

**A premissa do conserto ditado, porem, era falsa**, e medi isso eu mesmo em `RC-T-053-r2`:

- `outbox/codigo/enumera_padroes_sinais.cpp` imprime `d4_count`, `expected_d4` e `d4_ok` no
  bloco `[GROUND_TRUTH]` — **dentro** do output, nao em `throw` silencioso;
- ha exatamente **20** `hist_sinais_p*.csv` na outbox (`13, 17, 29, 37, 41, 53, 61, 73, 89,
  97, 101, 109, 113, 137, 149, 157, 173, 181, 193, 197`);
- **regenerei `p=13`** com o `.exe` congelado da outbox: `d4_count=7920`, `expected_d4=7920`,
  `d4_ok=True`, e o CSV saiu com `sha256 d55c354c…5e2643`, **identico** ao congelado.

Executar a letra da devolucao teria trocado um denominador **certo** (20) por um **errado**
(7) e acrescentado ao documento a afirmacao falsa de que a conferencia fica fora do output,
quebrando o preambulo verdadeiro da secao 3 (*"Todas saem no output dos proprios programas"*).

E a mesma anatomia de `OP-082`, so que pela porta da **devolucao** em vez da porta do criterio
de aceitacao.

**Ao nao fazer:** a devolucao formal segue sendo um canal por onde afirmacao nao medida entra
na entrega com autoridade de rito. O proximo executor que obedecer literalmente publica o
numero errado; o que desobedecer — como `sub-agente-1-f` fez, e estava certo — deixa no ledger
uma reentrega que nao cumpre a letra da devolucao, e nada no registro a distingue de
desobediencia.

## Custo estimado

Baixo, e e norma e nao codigo: uma clausula no papel do `revisor-integrador` separando os dois
atos da devolucao. Uma porta em codigo seria mais cara e provavelmente pior, porque nao da
para verificar automaticamente se uma frase "nomeia o defeito" ou "dita o texto".

Forma candidata, **nao escolhida aqui**: a devolucao formal nomeia o defeito, a linha e a
medicao que o revela, e — quando quiser sugerir redacao — marca o texto como **sugestao
explicitamente nao vinculante**, ficando a cargo do executor medir antes de aplicar.

## Critério de morte

Falha se, varrendo os eventos de devolucao ja registrados em `research/tarefas/*/eventos/`,
**nenhuma** outra devolucao alem do evento `000016` de `T-053` tiver ditado texto com premissa
que a reentrega mediu falsa — porque ai isto e ocorrencia unica e nao padrao, e vira registro,
nao norma. Falha tambem se a clausula proposta, aplicada retroativamente as devolucoes
existentes, tornar ambigua alguma devolucao que hoje e clara, porque entao o conserto piora o
canal que pretende consertar.

## Busca de duplicata

Busquei em `research/oportunidades/` por `denominador certo (20)`, `premissa medida errada`,
`dita o TEXTO do conserto` e pelas cadeias do titulo: **nenhum resultado** — o achado nao
estava na fila, apesar de medido e escrito em `2026-08-26`, porque morreu na recusa de forma.
`OP-082` e citada por quem mediu como a **mesma anatomia por outra porta** (criterio de
aceitacao, nao devolucao) e por isso nao e duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
