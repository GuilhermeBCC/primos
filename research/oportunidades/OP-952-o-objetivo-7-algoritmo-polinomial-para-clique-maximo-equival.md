---
id: OP-952
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: T-276 proposta 3 (RC-T-276, achado 4)
papel_alvo: revisor-integrador
criado_em: 2026-10-27
atualizado_em: 2026-10-27
---

# OP-952 — O Objetivo 7 (algoritmo polinomial para clique maximo) equivale logicamente a P = NP, embora o texto do dono diga que nao e diretamente P vs NP

## Oportunidade

Registrar, para o dono e para quem ler o Objetivo 7, que um algoritmo polinomial correto para o problema do clique máximo seria uma resolução de P vs NP (P = NP), e que a recíproca também vale; `research/objetivos/OBJETIVOS.md` não é alterado por esta oportunidade.

## Por que vale

Argumento lógico (juízo, não experimento). Se existe algoritmo polinomial para o clique máximo, o problema de decisão CLIQUE (há clique de tamanho ≥ t?) está em P, e CLIQUE é NP-completo; logo P = NP. Reciprocamente, P = NP põe CLIQUE em P e a busca binária em t dá o tamanho do clique máximo em tempo polinomial. Fonte secundária: página Wikipedia *Clique problem*, lida por ferramenta em 2026-10-27 `[LIDO — página, via WebFetch]`: a decisão é NP-completa (um dos 21 de Karp) e achar o clique máximo é NP-difícil. Karp 1972 não lido. O texto do dono (`OBJETIVOS.md`, Objetivo 7: "objetivo não é diretamente P vs NP mas um algoritmo polinomial para o problema do clique maximo") é compatível com isso no sentido de "foco de método"; a ressalva é de barra de evidência: nenhum resultado entra na superfície canônica sem as quatro condições de `AGENTS.md` §2.5, e este objetivo, se atingido, valeria como resolução de P vs NP. Perda ao não registrar: tratar o Objetivo 7 como mais barato do que é. Origem: `research/tarefas/T-276/outbox/resultado.md` §3 e `RC-T-276` achado 4; T-276 não encontrou na 378 nenhum algoritmo para clique, e a 378 diz que não transfere subexponencial a NP geral.

## Custo estimado

Baixo: uma nota datada, se o integrador decidir que cabe. `OBJETIVOS.md` é texto do dono; a nota seria nota datada (como as Notas 1 e seguintes), nunca reescrita do texto do dono.

## Critério de morte

Esta oportunidade falha se se mostrar que "algoritmo polinomial para clique máximo" no Objetivo 7 significa outro problema que não o de otimização/decisão padrão (por exemplo, restrito a uma família de grafos, como os de Paley), caso em que a equivalência com P = NP não se aplica à família restrita. O texto atual do dono diz "o problema do clique maximo", sem restrição.

## Busca de duplicata

`grep -l -E "Objetivo 7" research/oportunidades/OP-*.md` e `grep -l -E "P = NP|P vs NP|P×NP" research/oportunidades/OP-*.md`, GNU grep 3.0, sem `-i`/`-F`, filtrando `.log.md`: dentro de `research/oportunidades/` as duas só devolveram esta OP-952. Denominador não medido (conta de OPs não feita); controle positivo: `grep -c -E "Objetivo 7"` sobre este arquivo devolve 1. Duplicata não encontrada.

## Decisão

**aceita** — planejador-OP952-s1, 2026-10-27. Critério: tipo registro (classe 5, legítima), duplicata não achada (busca da própria OP), critério de morte presente e vivo (o texto do dono diz "o problema do clique maximo", sem restrição de família), menor conserto nomeado (uma nota datada, sem tocar o texto do dono). Motivo: o conserto já existe — a Nota 2 em `research/objetivos/OBJETIVOS.md` (## Notas datadas, entre as marcas `inicio-nota T-276 / OP-952`), escrita ao fechar T-276 (entrada 5 de `OBJETIVOS.log.md`). Não crio tarefa. Fica aceita para o revisor-integrador conferir a Nota 2 contra o critério desta OP e fazer aceita → encerrada (protocolo §5); não encerro.
