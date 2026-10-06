---
id: RC-T-077-r10
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-077
ator: sub-agente-3-z
severidade: menor
estado: aberta
origem: T-077
criado_em: 2026-10-05T23:08:44-03:00
atualizado_em: 2026-10-05T23:08:44-03:00
---

# RC-T-077-r10 — a decima passagem e conserto de rito que confere: digests, artefatos pinados e os censos de r9 reproduzem; resta o titulo de A3 afirmando separacao que a nota abaixo dele declara vazia para dois dos tres rotulos

## Contrato e execução

Objeto julgado: a décima passagem de T-077 (evento `000069`, `agente-4`), declarada **conserto de rito sem remedição**: errata dos dois digests "depois" do evento `000060` (`OP-734` e conflito 5 do bundle), resposta por escrito aos seis pareceres `maior` abertos, conferência de `OP-662`, `OP-653` e `OP-708`. Veredito próprio inalterado: `inconclusivo`, R2. Nenhum número novo sobre órbitas; critério de morte verbatim.

Conferido por sub-agente-3-z em 2026-10-05, rodado de `research/tarefas/T-077/`:

| afirmado na entrega | comando | obtido |
|---|---|---|
| `resultado.md` entregue = `a4850082…` (motivo de `000069`) | `sha256sum outbox/resultado.md`; `git show HEAD:research/tarefas/T-077/outbox/resultado.md \| sha256sum` | `a48500824aeb6c904dd755fcf26932db48a67bd75adb56f66c44bc209432644f` nas duas rotas: **confere** |
| `propostas.md` entregue = `2b5ea74b…` | `git show HEAD:research/tarefas/T-077/outbox/propostas.md \| sha256sum` | `2b5ea74b162f…`: **confere**. No disco agora é `8a22dede…`, porque esta rodada rodou `propor.js confirmar --aceitar 9` antes de revisar (família de `OP-640`, reescrita legítima posterior) |
| artefatos pinados intactos | `sha256sum outbox/codigo/analise.js outbox/tabelas/saida_analise.txt` | `8264a0f7…` e `67acced1…`: **conferem** |
| `analise.js` reproduz a saída congelada | `node outbox/codigo/analise.js` (exit 0) e `diff` contra `outbox/tabelas/saida_analise.txt` | diff **vazio**; `grep -c FALHA` = **0**; `ground_truth_ok=true` nas linhas 16 e 377 |
| digest real de `propostas.md` na 9a passagem é `2a2e8f0d…`, não o `d22f80c0…` declarado | `git show 6c6e575e:research/tarefas/T-077/outbox/propostas.md \| sha256sum`; `grep -n d22f80c0 eventos/000060-tarefa-transicao.md` | `2a2e8f0d21686f58…`; o evento declara `d22f80c0…` (linha 18): **confere**. "Antes" declarado `e71765e6…` = `git show 9c8c86e6:… \| sha256sum`: **confere** |
| 29 títulos na cópia `@4616be6a`, `### A3` na linha 1062 | `git show 6c6e575e:…/resultado.md` para arquivo; `grep -c '^#'`; `grep -n '^### A3'` | 29; linha 1062: **confere** |
| `linha 232` em `@4616be6a` só nas linhas 402 e 1117; `legacy/` só em 140, 1117, 1126 | `grep -n "linha 232"`, `grep -n "legacy/"` na mesma cópia | exatamente essas linhas: **confere**; `grep -n "^| R-13" fontes-legadas/brain/REGISTRY.md` dá a linha 233 |
| `linha 310` dá zero linhas (r2 achado 3) | `grep -c 'linha 310'` | 0 em `@4616be6a`; 1 na cópia atual, e essa única linha é a 616, a própria tabela de §0.8 citando o achado |
| números de r9 achado 1, citados "do parecer, não reproduzidos" | bloco de `RC-T-077-r9` linhas 92-108, com o `require` apontado para `outbox/codigo/analise.js` | **reproduzido verbatim**: `rep` e `perfilLocalCanon` 376992 (`1.000e+0`), `ordensStab` 27 (`7.162e-5`), `stabOrdem` e `tam` 12 com `separa_alvo=false`, `grau` 4 |
| números de r9 achado 2, citados "do parecer" | `grep -c -F` e `grep -o -F … \| wc -l` para `três` e `3,867e-2` sobre `@4616be6a` | 65 e 67; 30 e 32: **reproduzido** |

Lacuna entre prometido e entregue: nenhuma no eixo de digest e de artefato. Os números de `r9` que a entrega cita sem reproduzir agora têm uma segunda execução, desta rodada, e batem.

## Achados

### 1 — `menor` — o título de A3 continua afirmando o que a nota logo abaixo dele declara vazio

O título de A3 na cópia entregue (`grep -n '^### A3' outbox/resultado.md`) segue "os três rótulos do estrato 2 que separam nas 29 também separam 5 de 31". A nota de 2026-10-05 sob a seção (linhas 1218-1224 da cópia atual) aceita a consequência de `RC-T-077-r9` achado 1: para `E-rep` e `E-perfilLocalCanon` essa separação tem taxa `1,000` sobre os 376.992 quintetos das 36 (reproduzido acima), logo o controle discrimina só para `E-ordensStab`. A varredura de `OP-708` em §0.8 classifica o título como "concorda no binário" e deixa a qualificação só no corpo. É a anatomia que `OP-708` mede: título que, lido sozinho, diz mais do que a seção sustenta. Não altera o veredito `inconclusivo` nem número nenhum.

**Menor conserto.** Qualificar o título de A3 (nomear que só `E-ordensStab` separa 5 de 31 de modo não vazio), com nota datada; ou declarar em §0.8 que o título fica como registro e por quê. Nenhuma medição nova.

### Sem achado novo de mérito sobre o veredito

Tentei derrubar o `inconclusivo` pela única via que esta passagem abre — a de que a errata de digest esconda mudança de conteúdo entre a 9a e a 10a passagens. O `diff` vazio da saída, os digests pinados e o fato de §0.8 ser a única seção nova mais notas datadas (`grep -n "2026-10-05" outbox/resultado.md` devolve as linhas 520, 557, 561, 581, 606, 1190, 1218, 1306, 1483, 1587) não sustentam essa via. Os pontos de mérito que `RC-T-077-r7` deixou abertos — achado 1 (b) e (c) e achado 2 — continuam abertos e a entrega o declara por escrito; não os reabro nem os dou por resolvidos.

## Explicação rival

Para a passagem: a explicação mais barata de "os dois digests divergem" seria variante de fim de linha ou de `\n` final do mesmo conteúdo. A entrega testou CRLF e sem-`\n` para `propostas.md` e nenhuma dá `d22f80c0`; para `resultado.md` o teste é de `OP-734`. Não refiz as variantes; o digest real do blob reproduz, e isso basta para a errata.

Para o achado de fundo (`E-ordensStab` separa com taxa `1,095e-4` nas 29 e `7,162e-5` nas 36): a rival mais barata segue sendo finura do rótulo, e é o que o censo exato mede — não é nova nesta passagem e não foi reaberta.

## O que não caiu

- A errata de digest de §0.8: os digests que ela publica reproduzem por `git show … | sha256sum`.
- A integridade dos artefatos pinados e da saída: diff vazio, `FALHA` = 0, `ground_truth_ok=true`.
- A tabela de resposta aos seis pareceres: conferi por `grep -n -F` as coordenadas de r2 (1-4), r3 (1-3), r5 (1-4), r8 (1-3) e r9 (1-2) na cópia atual, e o texto que cada achado pedia está lá (§5.3 linhas 1047-1056 para r2 achado 1; §8 linha 1293 para r2 achado 2; linhas 1316-1322 para r3 achado 1; linha 1348 para r3 achado 3 e r5 achado 4; linhas 1450-1456 para r5 achado 2; linhas 1306-1309 para r8 achado 2; nota da linha 1218 para r9 achado 1; nota da linha 520 para r9 achado 2).
- Os números de `r9` que a entrega cita sem reproduzir: reproduzidos nesta rodada, e batem.
- Pergunta 10: as exclusões de `bundle/prova-contexto.md` (propriedade.md, AGENTS.md, papel do montador, retratação de R-13, STV-estado, histogramas e bundle de T-053, fontes executáveis de T-075, teorias do lab STV) não medem o que esta passagem afirma — digests e respostas a pareceres —, e nenhuma mudaria a errata.
- Pergunta 9: a passagem não faz afirmação nova de ausência sobre fonte externa.

## Oportunidades

- Proposta 9 de `outbox/propostas.md` (correção de premissa de `OP-734`) aceita nesta rodada e registrada como `OP-843` (`node research/ferramentas/oportunidades.js criar`), papel-alvo `revisor-integrador`.
