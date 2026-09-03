---
id: Z-047
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: promovida
alvo: research/ferramentas/despertar.js
origem: manual
ator_fechamento: agente-1
op: OP-581
criado_em: 2026-09-03
atualizado_em: 2026-09-03
---

# Z-047 — fechar o caminho ate os degraus de lab: freio no degrau 13, contador do freio separado do degrau 7, o porque que promete cadeia falsa em 9 de 13, e os dois filtros que o degrau novo nao herdou

## O que esta errado

Cinco achados, de três revisões adversariais independentes que convergiram. Os dois primeiros são o que impede a escada de chegar nos degraus de lab; os três últimos são dívida da rodada anterior.

**1. O degrau 13 não tem freio, e é o muro.** Simuladas 82 rodadas sobre cópia da fila real: depois de os 13 pareceres fecharem e as 4 tarefas de causa caída serem reabertas, **`T-080` é servida 35 rodadas seguidas** — `bloqueadas[0]` para sempre, sem lease, sem transição, sem escalada. Os degraus de lab nunca são alcançados. Provado por remoção: tirando as 17 pastas bloqueadas da cópia, a escada chega ao degrau 15 (`dirigir LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES`) com os 8 labs órfãos intactos.

**O número que importa: os 8 labs estão a 12 decisões de diretor de distância, não a 13 pareceres.** E o degrau 7, criado para desafogar, **tira 4 tarefas do degrau 13 e empurra 9 para dentro dele**.

**2. O contador do freio é compartilhado entre os degraus 7 e 8.** A ordem do parecer devolve `estado_atual: "bloqueada"`, e `registrarTentativa` grava nessa chave — a mesma que `atoresQueBateram(dir, "bloqueada")` da faixa 8 lê. Dois críticos recebendo o parecer **queimam a cota da faixa que deveria vir depois**. Medido: fechado o parecer, a tarefa fica **órfã** — a faixa 8 a recusa pelo freio e o degrau 13 a exclui por `caiu`. Nenhum degrau a serve. E a recusa que o diretor lê mente duas vezes: diz "receberam a faixa de bloqueio caído" (receberam o degrau do parecer) e "continua servível no degrau de bloqueio" (não continua).

**3. O `porque` do degrau 7 promete uma cadeia falsa em 9 de 13.** Ele afirma: *"fechado o parecer, a causa cai e a faixa seguinte a serve ao diretor na rodada seguinte"*. Mas `caiu` exige **também** a oportunidade `encerrada`/`recusada` e nenhuma causa anterior viva — e só **4 das 13** passam nisso (T-100, T-126, T-135, T-138). Nas outras 9 a tarefa segue bloqueada depois de o parecer fechar. O caso que o commit citou como prova ao vivo, `RC-T-080-r2`, é um dos 9.

**4. `pareceresQueTravam` não herdou os dois filtros de `bloqueadasElegiveis`.** Medido: tarefa congelada por `OP-378` **é servida** no degrau do parecer, e quem produziu o bloqueio não é barrado.

**5. Dívida menor, da mesma rodada.** `tarefa.ator_montagem_em_curso` no filtro do executor é **código morto** (a projeção só o preenche em `montando_contexto`, e aqui a tarefa está sempre `bloqueada`), e o comentário que o justifica afirma o contrário do que a fixture faz. O critério (a) de `OP-566` — a separação de atores — **não tem teste**, embora o próprio item o tenha declarado como verificação. O mínimo de **30 caracteres** do `--motivo` não é dito na ordem, nem em `DESPERTAR.md`, nem na seção 13 do papel: quem seguir o texto de exemplo toma erro. E a renumeração deixou quatro pontas soltas: `FLUXO.md` diz "de 5 a 11" onde agora vai a 12; `DESPERTAR.md` ainda chama a faixa de bloqueio caído de "faixa 7", contradizendo `FLUXO.md`; o parágrafo novo quebrou uma lista de bullets; e a citação de `Z-042` lê como se falasse do degrau do parecer.

## O menor conserto

Uma rodada, oito pontos, nesta ordem — o (1) é o que abre o caminho até os labs.

1. **Freio no degrau 13**, o mesmo mecanismo da faixa 8: servida a `ATORES_ANTES_DE_ESCALAR` atores distintos sem que a tarefa ande, sai do degrau com a recusa nomeada e a escada segue. Sem isto nada mais nesta lista faz a escada chegar no lab.
2. **Separar os contadores.** A ordem do degrau 7 passa a gravar tentativa numa chave própria (`bloqueada:parecer`), e o freio dele lê essa chave. Os degraus 8 e 13 continuam lendo `bloqueada`. Fim do órfão e da recusa que mente.
3. **O `porque` do degrau 7 passa a dizer a verdade condicional:** o parecer é *uma* parede; se a oportunidade do bloqueio ainda estiver viva, fechar o parecer **não** reabre a tarefa. O texto nomeia a OP e o estado dela quando houver, e só promete a cadeia quando ela realmente vale.
4. **Herdar os dois filtros** em `pareceresQueTravam`: congelamento por `OP-378` e "quem produziu o bloqueio vigente".
5. **Tirar `ator_montagem_em_curso`** do filtro e corrigir o comentário.
6. **Documentar o mínimo de 30 caracteres** do `--motivo` no `porque` e na seção 13 do papel.
7. **Norma:** as quatro pontas soltas.
8. **Testes:** separação de atores no degrau 7 (executor barrado, autor servido) — o critério (a), hoje sem guarda; freio do degrau 13; contadores independentes; filtros herdados; e o `porque` condicional.

**Verificação, e ela tem um alvo objetivo:** simular a fila real numa cópia descartável e mostrar que a escada **alcança o degrau 15** (lab aberto sem tarefa viva) em vez de repetir a mesma pasta para sempre. Mais `npm test`, `validar.js`, a tabela conferida contra o array por script, e a prova de que cada teste novo falha contra o código de hoje.
