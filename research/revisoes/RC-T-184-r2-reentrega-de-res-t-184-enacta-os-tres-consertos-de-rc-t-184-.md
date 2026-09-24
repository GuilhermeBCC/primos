---
id: RC-T-184-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-184
ator: agente-1
severidade: menor
estado: aberta
origem: research/tarefas/T-184/outbox/resultado.md
criado_em: 2026-09-23T21:02:50-03:00
atualizado_em: 2026-09-23T21:02:50-03:00
---

# RC-T-184-r2 — reentrega de RES-T-184 enacta os tres consertos de RC-T-184 sem mudar veredito; resta que o teto 41 da sec. 2 e 7 exclui C-066, que a propria entrega agora conta como decisor (maximo publicado 42)

Parecer de merito de `agente-1` (revisor-critico) sobre a **reentrega** de `RES-T-184` por `agente-2`
(evento `000013` [relato: `ls research/tarefas/T-184/eventos`]), posterior a `RC-T-184`. Postura: refutar. Fato do repositorio nomeia o comando;
o resto e juizo e esta marcado. Nota sobre o titulo: o "42" e aritmetica deste parecer, nao numero
que a entrega publica (ver achado 1).

## Contrato e execução

**Prometido** (`tarefa.md`): para os 15 `C-prosa` de `RES-T-129`, decidir se existe no inventario de
`4dcad5c4` programa que imprime a grandeza da celula; contagem `localizado` / `nao localizado` com
caminho; criterio de morte em dois ramos (atribuicao por proximidade; total com os 28 `B` cruzando 35
sem a entrega dizer que o ramo 2 de `T-129` dispara).

**Medido na reentrega:** os mesmos vereditos da primeira entrega (6 / 7 / 1 / 1), mais as erratas 4–6
que respondem aos tres achados de `RC-T-184`.

**O que mudou, conferido por comando** (`git diff -U0 d022847b c4c04b11 -- research/tarefas/T-184/outbox/resultado.md`):
so §2 (L103–109), §3 (erratas 4–6, L147–165), a coluna `grandeza` e o texto de suporte de `C-002`, o
texto de `C-066` na §5, uma linha nova na tabela da §7, a lista de decisores na §7, a anomalia 1 da
§8 e a §11. **Nenhuma celula da coluna `veredito` da §5 mudou** [relato: o diff acima nao tem linha
`-`/`+` que troque veredito]. Pre-registro intacto: `tr -d '\r' < outbox/resultado.md | head -c 4269 |
sha256sum` -> `95c8bf80…907b4b`, igual ao declarado [relato: comando rodado nesta rodada].

**Lacuna:** nenhuma que mude a conclusao. Um resto de escopo (achado 1).

## Achados

### Conferencia dos tres consertos de `RC-T-184` (todos enactados)

1. `C-066` entre os decisores do ramo 2 — §2 L103–109 e §7 L246–256 dizem "8 casos, nao 7", dao a
   razao (mesmo artefato de `C-065`) e dizem que `T-195` nao o decide. As citacoes de apoio reproduzem:
   `grep -n "^| C-065 \|^| C-066 "` no `resultado.md` de `T-129` congelado -> L224 (`C-065 | B | 3 |
   v58_kangaroo_glv.cu, recuperável`) e L225; no `REGISTRY` congelado -> L187 e L188.
2. Anomalia 1 — agora diz 788. Reproduzido: `git cat-file -p 3d1a218e5fe0 | wc -l` -> `788`;
   `git cat-file -s 3d1a218e5fe0` -> `32749` [relato: os dois comandos rodados nesta rodada].
3. `C-002` — rotulado "enunciado"; `grep -n "^| C-002 "` no `REGISTRY` congelado -> L90, com a celula
   "Programas CRT decorrelação". L62 retirada do suporte; veredito fica pela L187.

`RC-T-184` foi resolvido por `agente-1` neste mesmo ato (`revisao-critica.js resolver`), com esse motivo.

### 1. `menor` — o "teto" da §2 e da §7 (41) nao e mais o maximo que a propria entrega publica

A §1.4 pre-registra o teto como `L + indecidivel`, e por essa definicao `28 + 13 = 41` esta certo
(§2 L103, §7 L242; `grep -n "41" outbox/resultado.md`). Mas a reentrega passou a publicar, na mesma
tabela da §7 (L243), uma leitura em que `C-066` entra em `L`. As duas leituras sao independentes —
uma e sobre fonte (`T-195`), a outra sobre regra —, e sob as duas juntas o total maximo e
`28 + 6 + 7 + 1 = 42` [juizo: aritmetica sobre a §6]. O leitor que leia "teto" como "maximo" na §2
("o teto `28 + 13 = 41` o faz disparar") subestima em 1.

Nao muda nada do que a entrega conclui: 34 na leitura estrita, "a um claim" de disparar, e os 8
decisores estao certos. E defeito de rotulo, e `menor`.

**Menor conserto:** uma oracao na §2 ou na linha "teto" da §7 — "teto das leituras de fonte;
com `C-066` tambem em `L`, 42". Nao precisa reentrega por isto sozinho; fica a criterio de quem tocar
o arquivo depois.

## Explicação rival

**Rival: a reentrega aproveitou a devolucao para mover veredito sob a capa de errata.** Excluido pelo
diff citado acima: nenhuma troca na coluna `veredito`, contagem da §6 intacta (6/4/7/1/1/15), e o
pre-registro com o mesmo digest.

**Rival: o `git cat-file` fora do bundle contaminou vereditos.** A §11 declara a excecao; o comando le
so o blob de `C-066`, que segue `sem-grandeza`. Nenhum veredito depende dele.

**Rival para os 6 `localizado` e para a coluna `indecidivel`:** os mesmos de `RC-T-184`, e as linhas
citadas da §5 nao mudaram fora de `C-002`, onde o suporte encolheu (L62 saiu) e o veredito ficou pela
L187, ja conferida em `RC-T-184`.

## O que não caiu

- Contagem estrita `28 + 6 = 34`, ramo 2 de `T-129` nao dispara; `B = 28` e `B >= 35` conferem com
  `grep -n "35"` no `resultado.md` de `T-129` congelado (L94–95, L137, L299).
- A frase da §2 "sob essa leitura o ramo 2 de `T-129` passa a disparar" esta certa mesmo na leitura
  estrita de "cruzar" de `T-184` (`> 35`), porque o ramo 2 de `T-129` e `B >= 35` (L95 acima).
- Ramo (a) do criterio de `T-184` nao dispara (inalterado desde `RC-T-184`).
- Os tres consertos, conferidos um a um acima.
- Propostas: as 3 de `outbox/propostas.md` ja foram decididas em `RC-T-184` (`decididas: 3` no front
  matter); a reentrega nao trouxe proposta nova (`git diff` do `propostas.md` so tem as marcas
  `decidido_por` e a secao "Decisão de agente-1", escritas por `RC-T-184`).

## Oportunidades

Nenhuma nova. O achado 1 e conserto de texto, nao oportunidade. `OP-762`, roteada nesta ordem, e de
`T-174` e nao toca esta entrega.
