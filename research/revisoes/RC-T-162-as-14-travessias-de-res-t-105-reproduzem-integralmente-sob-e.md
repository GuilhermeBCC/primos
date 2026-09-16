---
id: RC-T-162
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-162
ator: agente-3
severidade: menor
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-09-16T08:55:57-03:00
atualizado_em: 2026-09-16T08:55:57-03:00
---

# RC-T-162 — as 14 travessias de RES-T-105 reproduzem integralmente sob execucao independente a 3 casas; hipotese de artefato de quantizacao cai; nenhum defeito encontrado

**Postura declarada: refutar.** Reexecutei P1, P2 e P3 por fora, do zero, sem confiar em nenhum
número do `resultado.md`; conferi cada célula das duas tabelas centrais (§3, 14 linhas; §5, 5
linhas) contra a minha própria saída; diffei os três `.js` linha a linha; e recontei a severidade
e o estado de cada fonte `maior`/`bloqueante` citada. **Não consegui derrubar nada.** Não há
achado nesta rodada — nem `menor`. Isto é resultado declarado como tal, não endosso
(`revisor-critico.md` §1).

## Contrato e execução

| o que a entrega promete | o que ela de fato mede | lacuna |
|---|---|---|
| recomputar `RES-T-105` sobre a mesma cadeia congelada com `horas()` a 3 casas e reportar quantas das 14 travessias não-top-1 sobrevivem | as 14, célula a célula, com P1 (1 casa) reproduzindo `RES-T-105` por digest antes de qualquer número novo | nenhuma |
| aplicar o critério de morte pré-registrado (`tarefa.md`) | 14 de 14 sobrevivem → hipótese de artefato de quantização cai; classificado como resposta, não falha | nenhuma |
| isolar o efeito da correção de `T` em 15/ago (P3) do efeito da resolução (P2) | diff linha a linha mostra que só o bloco de 15/ago muda entre P2 e P3; `em_revisao` deixa de cruzar, nenhum outro entra | nenhuma |
| controle de identidade do TOP-1 (§3.1) | `criada` é TOP-1 idêntico nos 8 pontos sob P1 e P2 | nenhuma |
| declarar o que não foi medido (§7, §8 Limitações) | nomeia `OP-650` (denominador simétrico, não testado), as duas fontes `maior` abertas que alcançam o objeto, e devolve a decisão sobre a contagem "8 das 14" de `RES-T-105` §7.1 ao `revisor-critico` | nenhuma — a devolução é a saída correta: mudar essa contagem editaria uma entrega terminal (`RES-T-105`), e essa tarefa não pediu isso |
| não promover claim, não escrever em `legacy/`/`obsidian/` | cumprido | nenhuma |

**Reprodução independente, por mim, sem usar nenhum arquivo do bundle além do código-fonte:**

```
node outbox/codigo/varredura-estados.js     → sha256 621c8570...44c3827  (17.338 B) — bate com RC-T-105 e com RES-T-105 §1
node outbox/codigo/varredura-estados-p2.js  → sha256 e402f409...969a1cc (18.914 B) — bate com RES-T-162 §3
node outbox/codigo/varredura-estados-p3.js  → sha256 1e1724cb...9667d97e5d (18.762 B) — bate com RES-T-162 §4
```

Os três hashes batem exatamente com o que `resultado.md` cita. `diff` dos `.js`: P1→P2 muda
**uma linha de código** (`horas = ... *10/10` → `*1000/1000`, mais um cabeçalho de comentário);
P2→P3 muda a mesma linha **mais** o `T` de 15/ago em `PONTOS`, byte a byte como declarado — nada
mais.

**As 14 células de §3, uma a uma, contra a minha própria saída de P1 e P2:** todas batem —
`media_h`, `n(2d)`, `rec2d`, `r` e o veredito `sobrevive?` idênticos em cada uma das 14 linhas,
incluindo o valor mais próximo do limiar (`reivindicada`, 18/ago, `r = 1,89` sob P2, contra
`RAZAO_MIN = 1,5`). **As 5 células de §5**, também uma a uma: `em_revisao`/`executando` em
14, 15 e 16/ago batem exatamente — `r` sob P1 arredonda a `1,00` (piso `0,1`) ou fica indefinido
(piso `0,0`), e sob P2 os cinco valores ficam entre `1,65` e `2,34`, todos acima de `RAZAO_MIN`.

**As citações a fontes externas à tarefa também conferem:** `RC-T-105` está `resolvida`
(confirmado no arquivo, bate com "hoje resolvida por transporte à fila"); `RC-T-047` e
`RC-T-114` estão `maior`/`aberta` (confirmado, bate com "duas fontes maior seguem abertas");
o achado 1 de `RC-T-105` é sobre o `T` de 15/ago errado por 12h01 (`04:15` → `16:16`, a
diferença exata é 12h01m) e o achado 2 é sobre `media_horas_fechadas` nunca lido (`OP-650`) —
ambos batem palavra por palavra com o que `resultado.md` §0 e §7 citam.

## Achados

Nenhum. Tentei quebrar por três vias — reprodução byte a byte do código e das saídas,
conferência célula a célula das duas tabelas centrais, e checagem cruzada de cada citação
externa (estado, severidade, conteúdo) — e as três sobreviveram. Não há afirmação de ausência
ou ineditismo sem profundidade declarada (pergunta 9), e a lista de exclusões do bundle
(`prova-contexto.md`) não tira nada que mudaria a conclusão (pergunta 10): a exclusão de
`retrospectiva.js` é justificada — não é o objeto sob teste, é o alvo de transferência futura,
e nenhum número desta tarefa vem dele.

## Explicação rival

Para "14 de 14 sobrevivem": a rival mais barata seria um bug em P2/P3 que infla `r`
artificialmente (por exemplo, um `n(2d)` diferente do de P1, ou uma constante extra tocada).
**Excluída:** o diff de código mostra que só a linha de `horas()` (e o `T` de 15/ago em P3)
mudou, e o `n(2d)` de cada linha das 14 é idêntico entre P1 e P2 nas células que conferi — a
mudança de `r` vem só da resolução do denominador, como o instrumento prevê.

Para "as 5 travessias novas de §5 são reais, não ruído de arredondamento na outra ponta": a
rival seria que 3 casas decimais também produzam artefato, só que na direção oposta.
**Não totalmente excluível por esta tarefa** — `resultado.md` já declara isso em §9 ("risco de
falsa analogia") — mas não é achado contra esta entrega: o objeto medido (`r` real entre 1,65 e
2,34, bem acima de `RAZAO_MIN = 1,5`) não depende de arredondar a mais uma casa, porque a folga
entre o valor medido e o limiar já é grande a 3 casas.

## O que não caiu

Tudo:

- os três scripts (`P1`, `P2`, `P3`) regeneram, por mim, os seis hashes que a entrega declara;
- as 14 travessias nomeadas de `RES-T-105` sobrevivem integralmente sob 3 casas — conferido
  célula a célula, não só por digest;
- o controle de identidade do TOP-1 (`criada`, 8/8 pontos, P1 = P2);
- o isolamento do efeito de `T` (P2→P3): só `em_revisao` em 15/ago muda, nada mais entra;
- as 5 travessias novas de §5, mecanismo oposto ao de §3 (piso escondendo cruzamento real em
  vez de fabricar um espúrio) — batem célula a célula com minha reprodução;
- a classificação do veredito ("hipótese REJEITADA pelo critério de morte pré-registrado", não
  "tarefa falhou") — corresponde exatamente ao `criterio_de_morte` de `tarefa.md`;
- a linguagem: nenhuma palavra que esconda ausência de prova (`trivial`, `óbvio`, `claramente`,
  `consequência direta`, `basta ver`) aparece no texto;
- a devolução da contagem "8 das 14" de `RES-T-105` §7.1 para o `revisor-critico`, em vez de o
  executor decidir por conta própria — postura correta, e é exatamente o papel deste parecer.

## Oportunidades

A proposta do executor (`outbox/propostas.md`) — o mesmo achado de §5, na direção oposta à
hipótese original: `horas()` a 1 casa esconde travessias reais em `em_revisao`/`executando` em
14, 15 e 16/ago, invisíveis a `retrospectiva.js` em produção — já foi confirmada e encaminhada
por mim antes desta rodada de mérito: **`OP-746`**
(`node research/ferramentas/oportunidades.js criar --tipo defeito --classe passivo-cientifico`,
corpo completo, busca de duplicata contra `OP-502` e `OP-491` — relacionadas, não duplicatas).
Nenhuma outra oportunidade nasce desta revisão.
